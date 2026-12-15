mod events;
mod inbox;
mod jira;

use base64::Engine;
use serde::{Deserialize, Serialize};
use serde_json::{Value, json};
use squadron_extension_api::{Account, Agent, Extension, Request, host, squadron_extension};
use std::collections::{BTreeMap, BTreeSet};
use std::time::{SystemTime, UNIX_EPOCH};

struct Jira;

#[derive(Serialize, Deserialize, Clone, Debug, PartialEq)]
struct Source {
    account: String,
    key: String,
    #[serde(default)]
    name: String,
}

fn field(account: &Account, name: &str) -> String {
    account
        .fields
        .iter()
        .find(|(k, _)| k == name)
        .map(|(_, v)| v.clone())
        .unwrap_or_default()
}

fn account(id: &str) -> Result<Account, String> {
    host::accounts()
        .into_iter()
        .find(|a| a.id == id)
        .ok_or_else(|| "This Jira site is no longer in Settings › Extensions.".into())
}

fn request(account: &Account, method: &str, path: &str, body: Option<Value>) -> Request {
    Request {
        method: method.into(),
        url: format!("https://{}{path}", field(account, "site")),
        headers: vec![
            (
                "Authorization".into(),
                format!("Basic {{{{base64:{0}.email:{0}.token}}}}", account.id),
            ),
            ("Accept".into(), "application/json".into()),
            ("Content-Type".into(), "application/json".into()),
        ],
        body: body.map(|b| b.to_string()),
    }
}

fn call(account: &Account, method: &str, path: &str, body: Option<Value>) -> Result<Value, String> {
    let answer = host::fetch(&request(account, method, path, body))?;
    if !(200..300).contains(&answer.status) {
        return Err(jira::jira_error(answer.status, &answer.body));
    }
    if answer.body.trim().is_empty() {
        return Ok(Value::Null);
    }
    serde_json::from_str(&answer.body).map_err(|e| e.to_string())
}

fn sources(project: &str) -> Vec<Source> {
    host::state_get(&format!("sources:{project}"))
        .and_then(|s| serde_json::from_str(&s).ok())
        .unwrap_or_default()
}

fn me(account: &Account) -> String {
    let key = format!("me:{}", account.id);
    if let Some(found) = host::state_get(&key) {
        return found;
    }
    let found = call(account, "GET", "/rest/api/3/myself", None)
        .map(|m| jira::text(&m["accountId"]))
        .unwrap_or_default();
    if !found.is_empty() {
        host::state_set(&key, Some(&found));
    }
    found
}

fn board_of(account: &Account, key: &str) -> Vec<(String, Vec<String>)> {
    let cache = format!("board:{}:{key}", account.id);
    let id = host::state_get(&cache).or_else(|| {
        let found = call(
            account,
            "GET",
            &format!("/rest/agile/1.0/board?projectKeyOrId={key}&maxResults=50"),
            None,
        )
        .ok()?;
        let boards = found["values"].as_array()?;
        let board = boards
            .iter()
            .find(|b| b["type"] == "scrum")
            .or(boards.first())?;
        let id = board["id"].as_u64()?.to_string();
        host::state_set(&cache, Some(&id));
        Some(id)
    });
    id.and_then(|id| {
        call(
            account,
            "GET",
            &format!("/rest/agile/1.0/board/{id}/configuration"),
            None,
        )
        .ok()
    })
    .map(|config| jira::board_columns(&config))
    .unwrap_or_default()
}

fn sprint_of(
    account: &Account,
    keys: &[String],
) -> Result<(Vec<jira::Summary>, Vec<String>), String> {
    let field = call(account, "GET", "/rest/api/3/field", None)
        .ok()
        .and_then(|f| jira::sprint_field(&f));
    let me = me(account);
    let mut fields = vec![
        "summary",
        "status",
        "assignee",
        "issuetype",
        "priority",
        "parent",
    ];
    if let Some(field) = &field {
        fields.push(field);
    }
    let jql = format!(
        "project in ({}) AND sprint in openSprints() ORDER BY project ASC, rank ASC",
        keys.iter().map(|k| format!("\"{k}\"")).collect::<Vec<_>>().join(", ")
    );
    let mut sprints = Vec::new();
    let (issues, _) = issues(account, &jql, &fields, usize::MAX)?;
    let tickets = issues
        .iter()
        .map(|issue| jira::summary(issue, &account.id, &me, field.as_deref(), &mut sprints))
        .collect();
    Ok((tickets, sprints))
}

fn issues(
    account: &Account,
    jql: &str,
    fields: &[&str],
    cap: usize,
) -> Result<(Vec<Value>, bool), String> {
    let (mut found, mut token) = (Vec::new(), None::<String>);
    loop {
        let mut body = json!({ "jql": jql, "fields": fields, "maxResults": 100 });
        if let Some(token) = &token {
            body["nextPageToken"] = json!(token);
        }
        let mut page = call(account, "POST", "/rest/api/3/search/jql", Some(body))?;
        if let Value::Array(list) = page["issues"].take() {
            found.extend(list);
        }
        let next = page["nextPageToken"].as_str().map(str::to_string);
        if next.is_none() || next == token {
            return Ok((found, false));
        }
        if found.len() >= cap {
            return Ok((found, true));
        }
        token = next;
    }
}

#[derive(Serialize)]
struct Sprint {
    tickets: Vec<jira::Summary>,
    sprints: Vec<String>,
    columns: Vec<String>,
    errors: Vec<String>,
    denied: Vec<String>,
}

fn can_browse(account: &Account, key: &str) -> bool {
    call(
        account,
        "GET",
        &format!("/rest/api/3/mypermissions?projectKey={key}&permissions=BROWSE_PROJECTS"),
        None,
    )
    .is_ok_and(|p| p["permissions"]["BROWSE_PROJECTS"]["havePermission"].as_bool() != Some(false))
}

fn sprint(project: &str) -> Sprint {
    let mut by: BTreeMap<String, Vec<String>> = BTreeMap::new();
    for source in sources(project)
        .into_iter()
        .filter(|s| jira::project_key(&s.key))
    {
        by.entry(source.account).or_default().push(source.key);
    }
    let (mut tickets, mut sprints, mut columns, mut errors, mut denied) =
        (Vec::new(), Vec::<String>::new(), Vec::new(), Vec::new(), Vec::new());
    for (id, keys) in by {
        let found = account(&id).and_then(|a| {
            let (mut found, names) = sprint_of(&a, &keys)?;
            for key in &keys {
                let board = board_of(&a, key);
                let prefix = format!("{key}-");
                let mut mine: Vec<jira::Summary> = Vec::new();
                let mut rest = Vec::new();
                for t in found.drain(..) {
                    if t.key.starts_with(&prefix) {
                        mine.push(t);
                    } else {
                        rest.push(t);
                    }
                }
                if mine.is_empty() && !can_browse(&a, key) {
                    denied.push(format!("{}:{key}", a.id));
                }
                jira::place(&mut mine, &board, &mut columns);
                found = rest;
                found.extend(mine);
            }
            Ok((found, names))
        });
        match found {
            Ok((found, names)) => {
                tickets.extend(found);
                for name in names {
                    if !sprints.contains(&name) {
                        sprints.push(name);
                    }
                }
            }
            Err(e) => errors.push(e),
        }
    }
    Sprint {
        tickets,
        sprints,
        columns,
        errors,
        denied,
    }
}

fn search(project: &str, jql: &str) -> Result<String, String> {
    let mut ids: BTreeSet<String> = sources(project).into_iter().map(|s| s.account).collect();
    if ids.is_empty() {
        ids = host::accounts().into_iter().map(|a| a.id).collect();
    }
    let (mut found, mut notes, mut more) = (Vec::new(), Vec::new(), false);
    for id in ids {
        let account = match account(&id) {
            Ok(account) => account,
            Err(error) => {
                notes.push(error);
                continue;
            }
        };
        let fields = [
            "summary",
            "status",
            "assignee",
            "issuetype",
            "priority",
            "parent",
        ];
        let (issues, cut) = issues(&account, jql, &fields, 200)?;
        found.extend(
            issues
                .iter()
                .map(|issue| jira::summary(issue, &account.id, "", None, &mut Vec::new())),
        );
        more |= cut;
    }
    if more {
        notes.push("More tickets match: narrow the JQL.".to_string());
    }
    if found.is_empty() && !notes.is_empty() {
        return Err(notes.join("\n"));
    }
    Ok([lines(&found)]
        .into_iter()
        .chain(notes)
        .collect::<Vec<_>>()
        .join("\n"))
}

fn transitions(account: &Account, key: &str) -> Result<Value, String> {
    if !jira::ticket_key(key) {
        return Err(format!("{key} is not a Jira key."));
    }
    let found = call(account, "GET", &format!("/rest/api/3/issue/{key}/transitions"), None)?;
    Ok(json!({ "type": "transitions", "account": account.id, "key": key, "transitions": jira::transitions(&found) }))
}

fn transition(account: &Account, key: &str, id: &str) -> Result<(), String> {
    if !jira::ticket_key(key) || id.is_empty() || !id.bytes().all(|b| b.is_ascii_digit()) {
        return Err(format!("Jira cannot move {key} this way."));
    }
    call(account, "POST", &format!("/rest/api/3/issue/{key}/transitions"), Some(json!({ "transition": { "id": id } })))?;
    Ok(())
}

fn ticket(account: &Account, key: &str) -> Result<jira::Ticket, String> {
    if !jira::ticket_key(key) {
        return Err(format!("{key} is not a Jira key."));
    }
    let issue = call(
        account,
        "GET",
        &format!("/rest/api/3/issue/{key}?expand=names"),
        None,
    )?;
    let mut comments = Vec::new();
    loop {
        let page = call(
            account,
            "GET",
            &format!(
                "/rest/api/3/issue/{key}/comment?startAt={}&maxResults=100&orderBy=created",
                comments.len()
            ),
            None,
        )?;
        let list = jira::comments(&page);
        let total = page["total"].as_u64().unwrap_or(0) as usize;
        let empty = list.is_empty();
        comments.extend(list);
        if empty || comments.len() >= total || comments.len() >= 1000 {
            break;
        }
    }
    Ok(jira::ticket(
        &issue,
        comments,
        &account.id,
        &field(account, "site"),
    ))
}

fn people(account: &Account, key: &str) -> Result<Value, String> {
    let project = key.split('-').next().unwrap_or_default();
    let list = call(account, "GET", &format!("/rest/api/3/user/assignable/search?project={project}&maxResults=1000"), None)?;
    Ok(json!({ "type": "people", "project": project, "people": jira::people(&list) }))
}

fn reply(account: &Account, key: &str, parent: &str, body: &Value) -> Result<(), String> {
    if !jira::ticket_key(key) {
        return Err(format!("{key} is not a Jira key."));
    }
    if body["type"] != "doc" || body["content"].as_array().is_none_or(Vec::is_empty) {
        return Err("The reply is empty.".into());
    }
    let mut payload = json!({ "body": body });
    if !parent.is_empty() {
        payload["parentId"] = json!(parent);
    }
    call(account, "POST", &format!("/rest/api/3/issue/{key}/comment"), Some(payload))?;
    Ok(())
}

fn describe(account: &Account, key: &str, body: &Value) -> Result<(), String> {
    if !jira::ticket_key(key) {
        return Err(format!("{key} is not a Jira key."));
    }
    if body["type"] != "doc" || body["content"].as_array().is_none() {
        return Err("The description is not a document.".into());
    }
    let description = if body["content"].as_array().is_some_and(Vec::is_empty) { Value::Null } else { body.clone() };
    call(account, "PUT", &format!("/rest/api/3/issue/{key}"), Some(json!({ "fields": { "description": description } })))?;
    Ok(())
}

const MAX_UPLOAD: usize = 20 * 1024 * 1024;

fn upload(account: &Account, key: &str, name: &str, mime: &str, data: &str) -> Result<Value, String> {
    if !jira::ticket_key(key) {
        return Err(format!("{key} is not a Jira key."));
    }
    let bytes = base64::engine::general_purpose::STANDARD.decode(data).map_err(|_| "The file could not be read.".to_string())?;
    if bytes.is_empty() || bytes.len() > MAX_UPLOAD {
        return Err("The file is empty or larger than 20 MB.".into());
    }
    let name = jira::file_name(name);
    let mime = if mime.is_empty() || !mime.chars().all(|c| c.is_ascii_graphic()) { "application/octet-stream" } else { mime };
    let (boundary, body) = jira::multipart(&name, mime, &bytes);
    let mut req = request(account, "POST", &format!("/rest/api/3/issue/{key}/attachments"), None);
    req.headers.retain(|(k, _)| k != "Content-Type");
    req.headers.push(("Content-Type".into(), format!("multipart/form-data; boundary={boundary}")));
    req.headers.push(("X-Atlassian-Token".into(), "no-check".into()));
    let answer = host::upload(&req, &body)?;
    if !(200..300).contains(&answer.status) {
        return Err(jira::jira_error(answer.status, &answer.body));
    }
    let list: Value = serde_json::from_str(&answer.body).map_err(|e| e.to_string())?;
    let id = jira::custom_value(&list[0]["id"]);
    if id.is_empty() {
        return Err("Jira did not return the attachment.".into());
    }
    let found = host::fetch(&request(account, "GET", &format!("/rest/api/3/attachment/content/{id}"), None))?;
    let media = found
        .headers
        .iter()
        .find(|(k, _)| k.eq_ignore_ascii_case("location"))
        .and_then(|(_, v)| jira::media_id(v))
        .ok_or("Jira did not give the media id of the attachment.")?;
    Ok(json!({
        "id": id,
        "name": jira::text(&list[0]["filename"]),
        "mime": jira::text(&list[0]["mimeType"]),
        "size": list[0]["size"].as_u64().unwrap_or(bytes.len() as u64),
        "media": media,
    }))
}

fn account_for(project: &str, key: &str) -> Result<Account, String> {
    let prefix = key.split('-').next().unwrap_or_default();
    let all = host::accounts();
    let id = sources(project)
        .into_iter()
        .find(|s| s.key == prefix)
        .map(|s| s.account)
        .or_else(|| all.first().map(|a| a.id.clone()))
        .ok_or("Add a Jira site in Settings › Extensions › Jira.")?;
    all.into_iter()
        .find(|a| a.id == id)
        .ok_or_else(|| "This Jira site is no longer in Settings › Extensions.".into())
}

fn projects(account: &Account) -> Result<Vec<Value>, String> {
    let mut found = Vec::new();
    loop {
        let page = call(
            account,
            "GET",
            &format!(
                "/rest/api/3/project/search?startAt={}&maxResults=100&orderBy=key",
                found.len()
            ),
            None,
        )?;
        let values = page["values"].as_array().cloned().unwrap_or_default();
        found.extend(
            values
                .iter()
                .map(|p| json!({ "key": jira::text(&p["key"]), "name": jira::text(&p["name"]) })),
        );
        if values.is_empty() || page["isLast"].as_bool().unwrap_or(true) || found.len() >= 2000 {
            return Ok(found);
        }
    }
}

fn mentions(dir: &str) -> BTreeMap<String, u32> {
    let run = |args: &[&str]| {
        let args: Vec<String> = args.iter().map(|a| a.to_string()).collect();
        host::exec("git", &args, Some(dir))
            .ok()
            .filter(|o| o.code == 0)
            .map(|o| o.stdout)
            .unwrap_or_default()
    };
    let mut found = BTreeMap::new();
    for line in run(&["log", "-200", "--format=%s %b%x00"]).split('\0') {
        for key in jira::projects_in(line) {
            *found.entry(key).or_default() += 1;
        }
    }
    for line in run(&["branch", "-a", "--format=%(refname:short)"]).lines() {
        for key in jira::projects_in(&line.to_uppercase()) {
            *found.entry(key).or_default() += 1;
        }
    }
    found
}

fn thumb(account: &Account, id: &str) -> Result<String, String> {
    if !id.chars().all(|c| c.is_ascii_digit()) {
        return Err("Invalid attachment.".into());
    }
    let answer = host::fetch_bytes(&request(
        account,
        "GET",
        &format!("/rest/api/3/attachment/thumbnail/{id}?redirect=false"),
        None,
    ))?;
    if answer.status != 200 {
        return Err(format!("Jira answered {}.", answer.status));
    }
    Ok(data_url(&answer))
}

fn image(account: &Account, id: &str) -> Result<String, String> {
    if !id.chars().all(|c| c.is_ascii_digit()) || id.is_empty() {
        return Err("Invalid attachment.".into());
    }
    let answer = host::fetch_bytes(&request(account, "GET", &format!("/rest/api/3/attachment/content/{id}?redirect=false"), None))?;
    if answer.status != 200 {
        return Err(format!("Jira answered {}.", answer.status));
    }
    Ok(data_url(&answer))
}

const AVATAR_HOSTS: [&str; 2] = ["secure.gravatar.com", "avatar-management--avatars.us-west-2.prod.public.atl-paas.net"];

fn avatar(url: &str) -> Result<String, String> {
    let host = url.strip_prefix("https://").and_then(|r| r.split(['/', '?']).next()).unwrap_or_default();
    if !AVATAR_HOSTS.contains(&host) {
        return Err("Unknown avatar host.".into());
    }
    let answer = host::fetch_bytes(&Request { method: "GET".into(), url: url.into(), headers: vec![], body: None })?;
    if answer.status != 200 {
        return Err(format!("Avatar answered {}.", answer.status));
    }
    Ok(data_url(&answer))
}

fn data_url(answer: &host::BytesResponse) -> String {
    let mime = answer
        .headers
        .iter()
        .find(|(k, _)| k.eq_ignore_ascii_case("content-type"))
        .map(|(_, v)| v.split(';').next().unwrap_or_default().trim().to_string())
        .filter(|m| m.starts_with("image/"))
        .unwrap_or_else(|| "image/png".into());
    format!(
        "data:{mime};base64,{}",
        base64::engine::general_purpose::STANDARD.encode(&answer.body)
    )
}

fn open(account: &Account, id: &str, name: &str) -> Result<(), String> {
    host::open_file(&save(account, id, name)?)
}

fn save(account: &Account, id: &str, name: &str) -> Result<String, String> {
    if !id.chars().all(|c| c.is_ascii_digit()) || id.is_empty() {
        return Err("Invalid attachment.".into());
    }
    let saved = host::download(
        &request(
            account,
            "GET",
            &format!("/rest/api/3/attachment/content/{id}?redirect=false"),
            None,
        ),
        &format!("attachments/{}/{id}/{}", account.id, jira::file_name(name)),
    )?;
    if !(200..300).contains(&saved.status) {
        return Err(format!("Jira answered {}.", saved.status));
    }
    Ok(saved.path)
}

fn brief(dir: &str, context: &str) -> Result<(String, String), String> {
    let args: Vec<String> = [
        "-p",
        "--model",
        "haiku",
        "--output-format",
        "json",
        "--tools",
        "",
        "--strict-mcp-config",
        "--no-session-persistence",
        "--append-system-prompt",
        jira::BRIEF,
    ]
    .iter()
    .map(|a| a.to_string())
    .collect();
    let out = host::exec_input("claude", &args, Some(dir), context)?;
    let (prompt, goal) = jira::brief(&out.stdout).ok_or_else(|| {
        let err = out.stderr.trim();
        if err.is_empty() {
            "Haiku did not answer.".to_string()
        } else {
            err.to_string()
        }
    })?;
    let goal = if inbox::options()["goal"].as_bool().unwrap_or(true) { goal } else { String::new() };
    Ok((prompt, goal))
}

#[derive(Serialize, Deserialize)]
struct Draft {
    account: String,
    key: String,
    project: String,
    dir: String,
}

fn draft(id: &str) -> Option<Draft> {
    host::state_get(&format!("draft:{id}")).and_then(|s| serde_json::from_str(&s).ok())
}

fn launches(project: &str) -> BTreeMap<String, Vec<jira::Launch>> {
    jira::launches(
        &host::state_get(&format!("launched:{project}"))
            .and_then(|s| serde_json::from_str(&s).ok())
            .unwrap_or_default(),
    )
}

fn keep_launches(project: &str, list: &BTreeMap<String, Vec<jira::Launch>>) {
    let saved = serde_json::to_string(list).unwrap_or_default();
    host::state_set(&format!("launched:{project}"), (!list.is_empty()).then_some(saved.as_str()));
}

fn launched(project: &str) -> BTreeMap<String, Vec<jira::Launched>> {
    let Ok(all) = host::all_agents() else {
        return BTreeMap::new();
    };
    let live: Vec<jira::Live> = all
        .into_iter()
        .map(|a| jira::Live {
            id: a.id,
            name: a.name,
            status: a.status,
            waiting: a.waiting,
            tool: a.tool,
            error: a.error,
            archived: a.archived,
            since: a.since,
        })
        .collect();
    let branches = host::agents()
        .unwrap_or_default()
        .into_iter()
        .filter_map(|s| Some((s.agent.id, s.branch?)))
        .collect();
    let (kept, shown) = jira::resolve(launches(project), &live, &branches, now());
    keep_launches(project, &kept);
    shown
}

fn now() -> u64 {
    SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map(|d| d.as_millis() as u64)
        .unwrap_or_default()
}

fn words(en: &str, fr: &str) -> Value {
    json!({ "en": en, "fr": fr })
}

fn choices(chosen: &[String]) -> Value {
    json!({
        "label": words("Context given to Haiku and to the agent", "Contexte donné à Haiku et à l’agent"),
        "items": jira::FIELDS.iter().map(|(id, en, fr)| json!({ "id": id, "label": words(en, fr), "on": chosen.iter().any(|c| c == id) })).collect::<Vec<_>>(),
    })
}

fn prepare(id: &str, chosen: &[String]) {
    let Some(d) = draft(id) else { return };
    let update = match account(&d.account).and_then(|a| ticket(&a, &d.key)) {
        Err(e) => json!({ "status": { "state": "error", "text": e } }),
        Ok(found) => {
            let context = jira::context_with(&found, chosen);
            match brief(&d.dir, &context) {
                Ok((text, goal)) => {
                    let mut update = json!({
                        "text": text,
                        "context": context,
                        "status": { "state": "done", "text": words("Instructions prepared by Haiku", "Consigne préparée par Haiku") },
                    });
                    if !goal.is_empty() {
                        update["goal"] = json!(goal);
                    }
                    update
                }
                Err(e) => json!({ "context": context, "status": { "state": "error", "text": e } }),
            }
        }
    };
    host::update_new_agent(id, &update.to_string());
}

fn launch(agent: Option<&str>, project: &str, dir: &str, account: &Account, key: &str, title: &str) -> Result<(), String> {
    if !jira::ticket_key(key) {
        return Err(format!("{key} is not a Jira key."));
    }
    let all: Vec<String> = jira::FIELDS.iter().map(|f| f.0.to_string()).collect();
    let draft = json!({
            "name": format!("{key} {title}").trim(),
            "link": { "key": key, "title": title, "url": format!("https://{}/browse/{key}", field(account, "site")) },
            "choices": choices(&all),
            "status": { "state": "running", "text": words("Haiku is preparing the instructions…", "Haiku prépare la consigne…") },
    })
    .to_string();
    let id = match agent {
        Some(agent) => host::open_new_agent(agent, &draft),
        None => host::open_new_agent_in(project, &draft)?,
    };
    let saved = Draft {
        account: account.id.clone(),
        key: key.to_string(),
        project: project.to_string(),
        dir: dir.to_string(),
    };
    host::state_set(
        &format!("draft:{id}"),
        Some(&serde_json::to_string(&saved).map_err(|e| e.to_string())?),
    );
    prepare(&id, &all);
    Ok(())
}

fn check(account: &Account) -> Result<String, String> {
    let fail = |title: Value, detail: Value, field: Option<&str>| {
        json!({ "title": title, "detail": detail, "field": field }).to_string()
    };
    let answer = host::fetch(&request(account, "GET", "/rest/api/3/myself", None)).map_err(|_| {
        fail(
            words("Could not reach the site", "Impossible de joindre le site"),
            words(
                "The site did not answer. Check your connection and the address, then test again.",
                "Le site n’a pas répondu. Vérifiez votre connexion et l’adresse, puis testez à nouveau.",
            ),
            None,
        )
    })?;
    let name = jira::check_answer(answer.status, &answer.body).map_err(|problem| match problem {
        jira::Check::Refused => fail(
            words("Jira refused this email and token", "Jira refuse cet e-mail et ce jeton"),
            words(
                "The token may be wrong, expired or revoked: create a new one and paste it here.",
                "Le jeton est peut-être faux, expiré ou révoqué\u{a0}: créez-en un nouveau et collez-le ici.",
            ),
            Some("token"),
        ),
        jira::Check::NotJira => fail(
            words("No Jira site at this address", "Aucun site Jira à cette adresse"),
            words(
                "Check the address: it looks like company.atlassian.net.",
                "Vérifiez l’adresse\u{a0}: elle ressemble à entreprise.atlassian.net.",
            ),
            Some("site"),
        ),
    })?;
    let projects = call(
        account,
        "GET",
        "/rest/api/3/project/search?maxResults=1",
        None,
    )
    .ok()
    .and_then(|p| p["total"].as_u64());
    Ok(json!({
        "text": words(&format!("Connected as {name}"), &format!("Connecté en tant que {name}")),
        "detail": projects.map(|n| words(
            &format!("{n} project{}", if n == 1 { "" } else { "s" }),
            &format!("{n} projet{}", if n > 1 { "s" } else { "" }),
        )),
    })
    .to_string())
}

fn place_button() {
    for t in host::project_tabs().unwrap_or_default() {
        let on = !sources(&t.dir).is_empty();
        if on != inbox::linked().contains(&t.dir) {
            inbox::link(&t.dir, on);
        }
    }
    let _ = host::set_item_projects("sprint", &inbox::linked());
}

fn save_sources(folder: &str, list: &Value) -> Result<Vec<Source>, String> {
    let list: Vec<Source> = serde_json::from_value(list.clone()).map_err(|e| e.to_string())?;
    let list: Vec<Source> = list.into_iter().filter(|s| jira::project_key(&s.key)).collect();
    let saved = serde_json::to_string(&list).map_err(|e| e.to_string())?;
    host::state_set(&format!("sources:{folder}"), (!list.is_empty()).then_some(saved.as_str()));
    inbox::link(folder, !list.is_empty());
    if !list.is_empty() {
        let _ = host::set_project_item_hidden("sprint", folder, false);
    }
    place_button();
    inbox::publish();
    post(json!({ "type": "changed", "to": "*" }));
    host::panel_post(inbox::PAGE, &json!({ "type": "changed", "to": "*" }).to_string());
    Ok(list)
}

fn jira_projects(account_id: &str, folder: &str) -> Result<Value, String> {
    let found = projects(&account(account_id)?)?;
    let mentions = if folder.is_empty() { BTreeMap::new() } else { mentions(folder) };
    Ok(json!({ "type": "projects", "account": account_id, "projects": found, "mentions": mentions }))
}

fn links() -> Vec<Value> {
    let mut list: Vec<Value> = host::project_tabs()
        .unwrap_or_default()
        .into_iter()
        .map(|t| json!({ "folder": t.dir, "name": t.name, "color": t.color }))
        .collect();
    for f in inbox::linked() {
        if !list.iter().any(|p| p["folder"] == f.as_str()) {
            list.push(json!({ "folder": f, "name": inbox::name_of(&f), "color": null }));
        }
    }
    for p in &mut list {
        p["sources"] = json!(sources(&jira::text(&p["folder"])));
    }
    list
}

fn post(message: Value) {
    host::panel_post("main", &message.to_string());
}

fn page_answer(to: &str, kind: &str, message: &Value) -> Result<Value, String> {
    let text = |k: &str| message[k].as_str().unwrap_or_default().to_string();
    Ok(match kind {
        "ready" => json!({
            "type": "init",
            "page": true,
            "accounts": host::accounts().iter().map(|a| json!({ "id": a.id, "site": field(a, "site") })).collect::<Vec<_>>(),
            "events": inbox::view(),
            "place": host::state_get("place:page").and_then(|s| serde_json::from_str::<Value>(&s).ok()).unwrap_or(json!({})),
        }),
        "place" => {
            let place = &message["place"];
            let saved = place.to_string();
            let keep = place.is_object() && saved.len() < 1_000;
            host::state_set("place:page", keep.then_some(saved.as_str()));
            json!({ "type": "place" })
        }
        "read" => {
            let ids: Vec<String> = message["ids"].as_array().into_iter().flatten().map(jira::text).collect();
            inbox::read(&ids, message["all"] == true, None, message["unread"] == true);
            json!({ "type": "read" })
        }
        "ticket" | "reply" | "describe" | "transition" => {
            if kind == "reply" {
                reply(&account(&text("account"))?, &text("key"), &text("parent"), &message["body"])?;
            }
            if kind == "describe" {
                describe(&account(&text("account"))?, &text("key"), &message["body"])?;
            }
            if kind == "transition" {
                transition(&account(&text("account"))?, &text("key"), &text("id"))?;
            }
            let mut found = serde_json::to_value(inbox::ticket_for(&text("account"), &text("key"))?).map_err(|e| e.to_string())?;
            found["folder"] = json!(inbox::folder_of(&text("account"), &text("key")));
            json!({ "type": match kind { "reply" | "describe" => "replied", "transition" => "transitioned", _ => "ticket" }, "ticket": found })
        }
        "transitions" => transitions(&account(&text("account"))?, &text("key"))?,
        "people" => people(&account(&text("account"))?, &text("key"))?,
        "upload" => {
            let mut found = upload(&account(&text("account"))?, &text("key"), &text("name"), &text("mime"), &text("data"))?;
            found["type"] = json!("uploaded");
            found["ref"] = json!(text("ref"));
            found
        }
        "thumb" => json!({ "type": "thumb", "id": text("id"), "url": thumb(&account(&text("account"))?, &text("id"))? }),
        "avatar" => json!({ "type": "avatar", "src": text("src"), "url": avatar(&text("src"))? }),
        "image" => json!({ "type": "image", "id": text("id"), "url": image(&account(&text("account"))?, &text("id"))? }),
        "open" => {
            open(&account(&text("account"))?, &text("id"), &text("name"))?;
            json!({ "type": "opened", "id": text("id") })
        }
        "peers" => {
            let folder = inbox::folder_of(&text("account"), &text("key")).unwrap_or_default();
            let list = host::agents()?;
            json!({ "type": "peers", "agents": list.iter().filter(|a| a.agent.project == folder).map(|a| json!({ "id": a.agent.id, "name": a.agent.name, "status": a.status, "since": a.since })).collect::<Vec<_>>() })
        }
        "send" => {
            host::show_agent(&text("agent"))?;
            let found = inbox::ticket_for(&text("account"), &text("key"))?;
            host::insert_prompt(&text("agent"), &jira::context(&found));
            json!({ "type": "sent", "key": found.key })
        }
        "links" => json!({ "type": "links", "projects": links() }),
        "projects" => jira_projects(&text("account"), &text("folder"))?,
        "sources" => {
            save_sources(&text("folder"), &message["sources"])?;
            json!({ "type": "links", "projects": links() })
        }
        "launch" => {
            let folder = inbox::folder_of(&text("account"), &text("key")).ok_or("No Squadron project follows this Jira project.")?;
            launch(None, &folder, &folder, &account(&text("account"))?, &text("key"), &text("title"))?;
            json!({ "type": "launch", "key": text("key") })
        }
        _ => return Err(format!("Unknown request {kind}.")),
    })
    .map(|mut v| {
        v["to"] = json!(to);
        v
    })
}

fn settings_answer(message: &Value) -> Value {
    match message["type"].as_str().unwrap_or_default() {
        "projects" => {
            return jira_projects(&jira::text(&message["account"]), &jira::text(&message["folder"]))
                .unwrap_or_else(|e| json!({ "type": "error", "for": "projects", "account": message["account"], "message": e }));
        }
        "sources" => {
            if let Err(e) = save_sources(&jira::text(&message["folder"]), &message["sources"]) {
                return json!({ "type": "error", "for": "sources", "message": e });
            }
        }
        "mentions" => return json!({ "type": "mentions", "folder": message["folder"], "mentions": mentions(&jira::text(&message["folder"])) }),
        "show" => {
            let folders: Vec<String> = message["folders"].as_array().into_iter().flatten().map(jira::text).collect();
            for f in folders {
                if let Err(e) = host::set_project_item_hidden("sprint", &f, false) {
                    return json!({ "type": "error", "for": "visibility", "message": e });
                }
            }
        }
        "override" => inbox::set_override(&jira::text(&message["folder"]), &jira::text(&message["option"]), message["value"].as_bool()),
        "site" => {
            inbox::watch(&jira::text(&message["id"]), message["on"] != false);
            host::set_timer(10);
        }
        _ => {}
    }
    inbox::publish();
    inbox::settings()
}

fn tick() {
    let errors = inbox::poll();
    for e in errors {
        host::log(&e);
    }
    inbox::publish();
    host::set_timer(inbox::every());
}

fn answer(to: &str, kind: &str, agent: &Agent, message: &Value) -> Result<Value, String> {
    let text = |k: &str| message[k].as_str().unwrap_or_default().to_string();
    Ok(match kind {
        "ready" => {
            place_button();
            if let Some(p) = host::state_get("pending").and_then(|s| serde_json::from_str::<Value>(&s).ok()) {
                host::state_set("pending", None);
                if p["agent"] == agent.id.as_str() && now().saturating_sub(p["at"].as_u64().unwrap_or(0)) < 20_000
                    && let Ok(found) = account(&jira::text(&p["account"])).and_then(|a| ticket(&a, &jira::text(&p["key"]))) {
                        host::insert_prompt(&agent.id, &jira::context(&found));
                    }
            }
            json!({
            "type": "init",
            "project": agent.project,
            "agent": agent.id,
            "events": inbox::view(),
            "accounts": host::accounts().iter().map(|a| json!({ "id": a.id, "site": field(a, "site") })).collect::<Vec<_>>(),
            "sources": sources(&agent.project),
            "launched": launched(&agent.project),
            "view": host::state_get("view").unwrap_or_else(|| "list".into()),
            "rail": host::state_get("rail").as_deref() != Some("off"),
            "order": host::state_get(&format!("order:{}", agent.project)).and_then(|s| serde_json::from_str::<Value>(&s).ok()).unwrap_or(json!([])),
            "filters": host::state_get(&format!("filters:{}", agent.project)).and_then(|s| serde_json::from_str::<Value>(&s).ok()).unwrap_or(json!({})),
            "place": host::state_get(&format!("place:{}", agent.project)).and_then(|s| serde_json::from_str::<Value>(&s).ok()).unwrap_or(json!({})),
            })
        }
        "read" => {
            let ids: Vec<String> = message["ids"].as_array().into_iter().flatten().map(jira::text).collect();
            inbox::read(&ids, message["all"] == true, Some(&agent.project), message["unread"] == true);
            json!({ "type": "read" })
        }
        "peers" => {
            let list = host::agents()?;
            json!({ "type": "peers", "agents": list.iter().filter(|a| a.agent.project == agent.project && a.agent.id != agent.id).map(|a| json!({ "id": a.agent.id, "name": a.agent.name, "status": a.status, "since": a.since })).collect::<Vec<_>>() })
        }
        "send" => {
            let to = text("agent");
            host::state_set("pending", Some(&json!({ "agent": to, "account": text("account"), "key": text("key"), "at": now() }).to_string()));
            if let Err(e) = host::show_agent(&to) {
                host::state_set("pending", None);
                return Err(e);
            }
            json!({ "type": "sent", "key": text("key") })
        }
        "filters" => {
            let filters = &message["filters"];
            let saved = filters.to_string();
            let keep = filters.is_object() && saved.len() < 20_000;
            host::state_set(&format!("filters:{}", agent.project), keep.then_some(saved.as_str()));
            json!({ "type": "filters" })
        }
        "place" => {
            let place = &message["place"];
            let saved = place.to_string();
            let keep = place.is_object() && saved.len() < 1_000;
            host::state_set(&format!("place:{}", agent.project), keep.then_some(saved.as_str()));
            json!({ "type": "place" })
        }
        "rail" => {
            let on = message["on"].as_bool().unwrap_or(true);
            host::state_set("rail", (!on).then_some("off"));
            json!({ "type": "rail", "on": on })
        }
        "order" => {
            let order: Vec<String> = message["order"].as_array().into_iter().flatten().map(jira::text).filter(|s| !s.is_empty()).take(100).collect();
            let saved = serde_json::to_string(&order).map_err(|e| e.to_string())?;
            host::state_set(&format!("order:{}", agent.project), (!order.is_empty()).then_some(saved.as_str()));
            json!({ "type": "order", "order": order })
        }
        "view" => {
            let view = if text("view") == "board" { "board" } else { "list" };
            host::state_set("view", Some(view));
            json!({ "type": "view", "view": view })
        }
        "resume" => {
            match host::show_agent(&text("agent")) {
                Err(e) if !e.contains("waits a second") => return Err(e),
                _ => json!({ "type": "resumed" }),
            }
        }
        "agents" => json!({ "type": "agents", "launched": launched(&agent.project) }),
        "launch" => {
            launch(Some(&agent.id), &agent.project, &agent.dir, &account(&text("account"))?, &text("key"), &text("title"))?;
            json!({ "type": "launch", "key": text("key") })
        }
        "sprint" => {
            let mut found = serde_json::to_value(sprint(&agent.project)).map_err(|e| e.to_string())?;
            found["type"] = json!("sprint");
            found
        }
        "ticket" => json!({ "type": "ticket", "ticket": ticket(&account(&text("account"))?, &text("key"))? }),
        "reply" => {
            let a = account(&text("account"))?;
            reply(&a, &text("key"), &text("parent"), &message["body"])?;
            json!({ "type": "replied", "ticket": ticket(&a, &text("key"))? })
        }
        "describe" => {
            let a = account(&text("account"))?;
            describe(&a, &text("key"), &message["body"])?;
            json!({ "type": "replied", "ticket": ticket(&a, &text("key"))? })
        }
        "move" => {
            let (a, key, column) = (account(&text("account"))?, text("key"), text("column"));
            let project = key.rsplit_once('-').map(|(p, _)| p).unwrap_or_default();
            let ids = board_of(&a, project)
                .into_iter()
                .find(|(name, _)| jira::fold(name) == jira::fold(&column))
                .map(|(_, ids)| ids)
                .ok_or(format!("{column} is not a column of the {project} board."))?;
            let found = call(&a, "GET", &format!("/rest/api/3/issue/{key}/transitions"), None)?;
            let (id, status, category) = jira::transition_to(&found, &ids)
                .ok_or(format!("Jira does not let {key} move to {column}."))?;
            call(&a, "POST", &format!("/rest/api/3/issue/{key}/transitions"), Some(json!({ "transition": { "id": id } })))?;
            json!({ "type": "moved", "account": a.id, "key": key, "column": column, "status": status, "category": category })
        }
        "transitions" => transitions(&account(&text("account"))?, &text("key"))?,
        "transition" => {
            let a = account(&text("account"))?;
            transition(&a, &text("key"), &text("id"))?;
            json!({ "type": "transitioned", "ticket": ticket(&a, &text("key"))? })
        }
        "people" => people(&account(&text("account"))?, &text("key"))?,
        "upload" => {
            let mut found = upload(&account(&text("account"))?, &text("key"), &text("name"), &text("mime"), &text("data"))?;
            found["type"] = json!("uploaded");
            found["ref"] = json!(text("ref"));
            found
        }
        "thumb" => json!({ "type": "thumb", "id": text("id"), "url": thumb(&account(&text("account"))?, &text("id"))? }),
        "avatar" => json!({ "type": "avatar", "src": text("src"), "url": avatar(&text("src"))? }),
        "image" => json!({ "type": "image", "id": text("id"), "url": image(&account(&text("account"))?, &text("id"))? }),
        "open" => {
            open(&account(&text("account"))?, &text("id"), &text("name"))?;
            json!({ "type": "opened", "id": text("id") })
        }
        "insert" => {
            let found = ticket(&account(&text("account"))?, &text("key"))?;
            host::insert_prompt(&agent.id, &jira::context(&found));
            json!({ "type": "inserted", "key": found.key })
        }
        "brief" => {
            let found = ticket(&account(&text("account"))?, &text("key"))?;
            let context = jira::context(&found);
            let (prompt, goal) = brief(&agent.dir, &context)?;
            let goal = if goal.is_empty() { String::new() } else { format!("\n\nDone when: {goal}") };
            host::insert_prompt(&agent.id, &format!("{prompt}{goal}\n\n{context}"));
            json!({ "type": "briefed", "key": found.key })
        }
        "projects" => {
            let found = projects(&account(&text("account"))?)?;
            json!({ "type": "projects", "account": text("account"), "projects": found, "mentions": mentions(&agent.dir) })
        }
        "sources" => json!({ "type": "sources", "sources": save_sources(&agent.project, &message["sources"])? }),
        _ => return Err(format!("Unknown request {kind}.")),
    })
    .map(|mut v| {
        v["to"] = json!(to);
        v
    })
}

fn lines(list: &[jira::Summary]) -> String {
    if list.is_empty() {
        return "No ticket.".into();
    }
    list.iter()
        .map(|t| {
            let who = t.assignee.as_deref().unwrap_or("unassigned");
            format!("{} [{}] {} ({}, {who})", t.key, t.status, t.title, t.kind)
        })
        .collect::<Vec<_>>()
        .join("\n")
}

impl Extension for Jira {
    fn on_event(name: String, agent: Option<Agent>, data: String) {
        match name.as_str() {
            "started" => {
                place_button();
                inbox::publish();
                host::set_timer(10);
            }
            "timer" => tick(),
            "options.changed" => {
                inbox::publish();
                host::set_timer(inbox::every());
            }
            "settings.message" => {
                let data: Value = serde_json::from_str(&data).unwrap_or_default();
                host::settings_post(&settings_answer(&data["message"]).to_string());
            }
            "accounts.changed" => {
                post(json!({ "type": "changed", "to": "*" }));
                host::panel_post(inbox::PAGE, &json!({ "type": "changed", "to": "*" }).to_string());
                host::set_timer(10);
            }
            "new-agent.regenerate" => {
                let data: Value = serde_json::from_str(&data).unwrap_or_default();
                let chosen: Vec<String> = data["choices"]
                    .as_array()
                    .into_iter()
                    .flatten()
                    .map(jira::text)
                    .collect();
                prepare(&jira::text(&data["draft"]), &chosen);
            }
            "new-agent.started" => {
                let data: Value = serde_json::from_str(&data).unwrap_or_default();
                let id = jira::text(&data["draft"]);
                let (Some(d), Some(agent)) = (draft(&id), agent) else {
                    return;
                };
                let mut list = launches(&d.project);
                list.entry(d.key.clone()).or_default().push(jira::Launch {
                    id: agent.id.clone(),
                    name: agent.name.clone(),
                    at: now(),
                });
                keep_launches(&d.project, &list);
                host::state_set(&format!("draft:{id}"), None);
                post(json!({
                    "type": "launched",
                    "to": "*",
                    "project": d.project,
                    "key": d.key,
                    "agent": agent.name,
                    "launched": launched(&d.project),
                }));
            }
            "new-agent.closed" => {
                let data: Value = serde_json::from_str(&data).unwrap_or_default();
                host::state_set(&format!("draft:{}", jira::text(&data["draft"])), None);
            }
            "panel.message" => {
                let data: Value = serde_json::from_str(&data).unwrap_or_default();
                let message = &data["message"];
                let (to, kind) = (jira::text(&message["to"]), jira::text(&message["type"]));
                if data["panel"] == inbox::PAGE {
                    let reply = page_answer(&to, &kind, message).unwrap_or_else(|error| {
                        json!({ "type": "error", "to": to, "for": kind, "account": message["account"], "key": message["key"], "id": message["id"], "ref": message["ref"], "message": error })
                    });
                    host::panel_post(inbox::PAGE, &reply.to_string());
                    return;
                }
                let Some(agent) = agent else { return };
                let reply = answer(&to, &kind, &agent, message).unwrap_or_else(|error| {
                    json!({ "type": "error", "to": to, "for": kind, "account": message["account"], "key": message["key"], "id": message["id"], "ref": message["ref"], "message": error })
                });
                post(reply);
            }
            _ => {}
        }
    }

    fn check_account(account: Account) -> Result<String, String> {
        check(&account)
    }

    fn call_tool(name: String, input: String, agent: Option<Agent>) -> Result<String, String> {
        let input: Value = serde_json::from_str(&input).unwrap_or_default();
        let project = agent.map(|a| a.project).unwrap_or_default();
        match name.as_str() {
            "ticket" => {
                let key = jira::text(&input["key"]).trim().to_uppercase();
                let account = account_for(&project, &key)?;
                Ok(jira::context(&ticket(&account, &key)?))
            }
            "attachment" => {
                let key = jira::text(&input["key"]).trim().to_uppercase();
                let id = jira::text(&input["id"]);
                let account = account_for(&project, &key)?;
                let found = ticket(&account, &key)?;
                let file = found
                    .attachments
                    .iter()
                    .find(|a| a.id == id)
                    .ok_or_else(|| format!("{key} has no attachment {id}."))?;
                let path = save(&account, &file.id, &jira::ascii_name(&file.id, &file.name))?;
                let shown = matches!(
                    file.mime.as_str(),
                    "image/png" | "image/jpeg" | "image/gif" | "image/webp" | "application/pdf"
                ) && host::tool_file(&path).is_ok();
                let readable = file.mime.starts_with("image/") || file.mime == "application/pdf";
                Ok(format!(
                    "{} ({}) saved to {path}.{}",
                    file.name,
                    file.mime,
                    if shown {
                        " It is attached below."
                    } else if readable {
                        " Read that file to see it."
                    } else {
                        ""
                    }
                ))
            }
            "sprint" => {
                if sources(&project).is_empty() {
                    return Err("No Jira project is linked to this Squadron project yet: open the Jira panel next to an agent and choose them.".into());
                }
                let found = sprint(&project);
                let mut out = lines(&found.tickets);
                for e in &found.errors {
                    out.push_str(&format!("\nError: {e}"));
                }
                for d in &found.denied {
                    let key = d.split_once(':').map_or(d.as_str(), |(_, k)| k);
                    out.push_str(&format!("\nNo access to {key}: this Jira account cannot browse it."));
                }
                Ok(out)
            }
            "search" => {
                let jql = jira::text(&input["jql"]);
                if jql.trim().is_empty() {
                    return Err("Give a JQL query.".into());
                }
                search(&project, &jql)
            }
            _ => Err(format!("Unknown tool {name}.")),
        }
    }
}

squadron_extension!(Jira);
