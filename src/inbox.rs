use crate::events::{self, Event, Overrides};
use crate::{account, field, issues, me, now, request, sources};
use serde_json::{Value, json};
use squadron_extension_api::{Account, host};

pub const PAGE: &str = "inbox";
const FIRST_MS: u64 = events::KEEP_MS;
const FRESH_MS: u64 = 86_400_000;
pub const SET: [&str; 6] = [
    "assigned", "comments", "mentions", "status", "overview", "notify",
];
const PLACES: [&str; 2] = ["overview", "notify"];

fn shown_in(opts: &Value, ov: &Overrides, folder: Option<&str>, option: &str) -> bool {
    let general = if PLACES.contains(&option) { &Value::Null } else { opts };
    events::resolve(general, ov, folder, option)
}

fn load<T: serde::de::DeserializeOwned + Default>(key: &str) -> T {
    host::state_get(key)
        .and_then(|s| serde_json::from_str(&s).ok())
        .unwrap_or_default()
}

fn store<T: serde::Serialize>(key: &str, value: &T, keep: bool) {
    let saved = serde_json::to_string(value).unwrap_or_default();
    host::state_set(key, keep.then_some(saved.as_str()));
}

pub fn saved() -> Vec<Event> {
    load("events")
}

fn keep(list: &[Event]) {
    store("events", &list, !list.is_empty());
}

pub fn linked() -> Vec<String> {
    load("linked")
}

pub fn link(folder: &str, on: bool) {
    let mut list = linked();
    list.retain(|f| f != folder);
    if on {
        list.push(folder.to_string());
    }
    store("linked", &list, !list.is_empty());
}

pub fn overrides() -> Overrides {
    load("overrides")
}

pub fn set_override(folder: &str, option: &str, value: Option<bool>) {
    if !SET.contains(&option) {
        return;
    }
    let mut all = overrides();
    let one = all.entry(folder.to_string()).or_default();
    match value {
        Some(v) => one.insert(option.to_string(), v),
        None => one.remove(option),
    };
    all.retain(|_, o| !o.is_empty());
    store("overrides", &all, !all.is_empty());
}

fn off() -> Vec<String> {
    load("sites-off")
}

pub fn watch(id: &str, on: bool) {
    let mut list = off();
    list.retain(|a| a != id);
    if !on {
        list.push(id.to_string());
    }
    store("sites-off", &list, !list.is_empty());
}

pub fn options() -> Value {
    serde_json::from_str(&host::options()).unwrap_or_default()
}

pub fn folder_of(account: &str, key: &str) -> Option<String> {
    let prefix = key.split('-').next().unwrap_or_default();
    linked().into_iter().find(|f| {
        sources(f)
            .iter()
            .any(|s| s.account == account && s.key == prefix)
    })
}

fn allowed(opts: &Value, ov: &Overrides, e: &Event) -> bool {
    events::resolve(
        opts,
        ov,
        folder_of(&e.account, &e.key).as_deref(),
        events::option_of(&e.kind),
    )
}

fn check(account: &Account, opts: &Value, ov: &Overrides) -> Result<(Vec<Event>, bool), String> {
    let me = me(account);
    if me.is_empty() {
        return Err(format!(
            "{}: cannot read your Jira account.",
            field(account, "site")
        ));
    }
    let last_key = format!("last:{}", account.id);
    let last = host::state_get(&last_key).and_then(|s| s.parse::<u64>().ok());
    let started = now();
    let since = last.map_or(started.saturating_sub(FIRST_MS), |l| {
        l.saturating_sub(60_000)
    });
    let minutes = started.saturating_sub(since) / 60_000 + 2;
    let keys: Vec<String> = linked()
        .iter()
        .flat_map(|f| sources(f))
        .filter(|s| s.account == account.id && crate::jira::project_key(&s.key))
        .map(|s| format!("\"{}\"", s.key))
        .collect();
    let extra = if keys.is_empty() {
        String::new()
    } else {
        format!(" OR project in ({})", keys.join(", "))
    };
    let jql = format!(
        "updated >= -{minutes}m AND (assignee = currentUser() OR reporter = currentUser() OR watcher = currentUser(){extra}) ORDER BY updated DESC"
    );
    let (found, _) = issues(
        account,
        &jql,
        &["summary", "assignee", "reporter", "watches"],
        50,
    )?;
    let found: Vec<Value> = found.into_iter().take(50).collect();
    let key_of = |i: &Value| crate::jira::text(&i["key"]);
    let mut asks = Vec::new();
    for i in &found {
        let key = key_of(i);
        asks.push(request(
            account,
            "GET",
            &format!("/rest/api/3/issue/{key}/comment?orderBy=-created&maxResults=30"),
            None,
        ));
        asks.push(request(
            account,
            "GET",
            &format!("/rest/api/3/issue/{key}/changelog?maxResults=1"),
            None,
        ));
    }
    let answers = host::fetch_many(&asks);
    let json = |r: &Result<squadron_extension_api::Response, String>| {
        r.as_ref()
            .ok()
            .filter(|a| (200..300).contains(&a.status))
            .and_then(|a| serde_json::from_str::<Value>(&a.body).ok())
            .unwrap_or_default()
    };
    let mut pages = Vec::new();
    for (n, i) in found.iter().enumerate() {
        let total = json(&answers[n * 2 + 1])["total"].as_u64().unwrap_or(0);
        pages.push(request(
            account,
            "GET",
            &format!(
                "/rest/api/3/issue/{}/changelog?startAt={}&maxResults=50",
                key_of(i),
                total.saturating_sub(50)
            ),
            None,
        ));
    }
    let logs = host::fetch_many(&pages);
    let mut out = Vec::new();
    for (n, i) in found.iter().enumerate() {
        out.extend(events::detect(
            &account.id,
            i,
            &json(&answers[n * 2]),
            &json(&logs[n]),
            &me,
            since,
        ));
    }
    out.retain(|e| allowed(opts, ov, e));
    if last.is_none() {
        for e in out
            .iter_mut()
            .filter(|e| started.saturating_sub(e.at) > FRESH_MS)
        {
            e.unread = false;
        }
    }
    host::state_set(&last_key, Some(&started.to_string()));
    Ok((out, last.is_none()))
}

pub fn poll() -> Vec<String> {
    let (opts, ov, skip) = (options(), overrides(), off());
    let mut list = saved();
    let mut errors = Vec::new();
    let mut fresh = Vec::new();
    for a in host::accounts()
        .into_iter()
        .filter(|a| !skip.contains(&a.id))
    {
        match check(&a, &opts, &ov) {
            Ok((found, first)) => {
                let new = events::merge(&mut list, found, now());
                if !first {
                    fresh.extend(new);
                }
            }
            Err(e) => errors.push(e),
        }
    }
    keep(&list);
    notify(&fresh, &opts, &ov);
    errors
}

fn notify(fresh: &[Event], opts: &Value, ov: &Overrides) {
    let loud: Vec<&Event> = fresh
        .iter()
        .filter(|e| matches!(e.kind.as_str(), "mention" | "assigned"))
        .filter(|e| shown_in(opts, ov, folder_of(&e.account, &e.key).as_deref(), "notify"))
        .collect();
    if loud.len() >= 3 {
        host::notify(
            "Jira",
            &format!("{} new for you: {}", loud.len(), events::tally(&loud)),
        );
        return;
    }
    for e in loud {
        let body = if e.text.is_empty() {
            e.title.clone()
        } else {
            e.text.clone()
        };
        host::notify(&format!("Jira · {}", events::headline(e)), &body);
    }
}

pub fn name_of(folder: &str) -> String {
    folder
        .trim_end_matches('/')
        .rsplit('/')
        .next()
        .unwrap_or(folder)
        .to_string()
}

pub fn view() -> Value {
    let sites: Vec<(String, String)> = host::accounts()
        .iter()
        .map(|a| (a.id.clone(), field(a, "site")))
        .collect();
    let saved = saved();
    let list: Vec<Value> = saved
        .iter()
        .zip(events::rows(&saved))
        .map(|(e, row)| {
            let folder = folder_of(&e.account, &e.key);
            let site = sites
                .iter()
                .find(|(id, _)| *id == e.account)
                .map(|s| s.1.clone())
                .unwrap_or_default();
            let mut v = serde_json::to_value(e).unwrap_or_default();
            v["row"] = json!(row);
            v["folder"] = json!(folder);
            v["project"] = json!(folder.as_deref().map(name_of));
            v["site"] = json!(site);
            v
        })
        .collect();
    json!(list)
}

fn waited(result: Result<(), String>) {
    if let Err(e) = result {
        host::log(&format!("set_waiting: {e}"));
    }
}

pub fn publish() {
    let (opts, ov) = (options(), overrides());
    let list = saved();
    let placed: Vec<(&Event, usize, Option<String>)> = list
        .iter()
        .zip(events::rows(&list))
        .filter(|(e, _)| e.unread)
        .map(|(e, row)| (e, row, folder_of(&e.account, &e.key)))
        .collect();
    let unread = events::count(placed.iter().map(|(_, row, _)| *row));
    for f in linked() {
        let n = events::count(
            placed
                .iter()
                .filter(|(_, _, g)| g.as_deref() == Some(f.as_str()))
                .map(|(_, row, _)| *row),
        );
        host::set_project_badge("sprint", &f, (n > 0).then(|| n.to_string()).as_deref());
    }
    let shown: Vec<(&Event, usize, Option<String>)> = placed
        .into_iter()
        .filter(|(_, _, f)| shown_in(&opts, &ov, f.as_deref(), "overview"))
        .collect();
    if shown.is_empty() {
        waited(host::set_waiting(PAGE, 0, None, None));
        host::set_badge(
            PAGE,
            (unread > 0).then(|| unread.to_string()).as_deref(),
        );
    } else {
        let first = shown[0].2.clone();
        let project = first.filter(|f| shown.iter().all(|(_, _, g)| g.as_deref() == Some(f.as_str())));
        let detail = events::tally(&shown.iter().map(|(e, _, _)| *e).collect::<Vec<_>>());
        host::set_badge(PAGE, None);
        waited(host::set_waiting(
            PAGE,
            events::count(shown.iter().map(|(_, row, _)| *row)) as u32,
            Some(&detail),
            project.as_deref(),
        ));
    }
    let message = json!({ "type": "events", "to": "*", "events": view() }).to_string();
    host::panel_post(PAGE, &message);
    host::panel_post("main", &message);
}

pub fn read(ids: &[String], all: bool, folder: Option<&str>, unread: bool) {
    let mut list = saved();
    for e in list.iter_mut().filter(|e| e.unread != unread) {
        if (all && !unread && folder.is_none_or(|f| folder_of(&e.account, &e.key).as_deref() == Some(f)))
            || ids.contains(&e.id)
        {
            e.unread = unread;
        }
    }
    keep(&list);
    publish();
}

pub fn every() -> u32 {
    options()["every"]
        .as_str()
        .and_then(|s| s.parse::<u32>().ok())
        .unwrap_or(2)
        .clamp(1, 60)
        * 60
}

pub fn ticket_for(account_id: &str, key: &str) -> Result<crate::jira::Ticket, String> {
    crate::ticket(&account(account_id)?, key)
}

pub fn settings() -> Value {
    let ov = overrides();
    let skip = off();
    json!({
        "type": "settings",
        "projects": crate::links().into_iter().map(|mut p| {
            let f = crate::jira::text(&p["folder"]);
            p["overrides"] = json!(ov.get(&f).cloned().unwrap_or_default());
            p
        }).collect::<Vec<_>>(),
        "sites": host::accounts().iter().map(|a| json!({ "id": a.id, "site": field(a, "site"), "on": !skip.contains(&a.id) })).collect::<Vec<_>>(),
        "hidden": host::item_hidden_projects("sprint").unwrap_or_default(),
    })
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::collections::BTreeMap;

    #[test]
    fn places_ignore_an_old_general_off_but_keep_project_overrides() {
        let opts = json!({ "overview": false, "notify": false, "status": false });
        let mut ov = Overrides::new();
        ov.insert("/web".into(), BTreeMap::from([("notify".to_string(), false)]));
        assert!(shown_in(&opts, &ov, None, "overview"));
        assert!(shown_in(&opts, &ov, Some("/pay"), "notify"));
        assert!(!shown_in(&opts, &ov, Some("/web"), "notify"));
        assert!(!shown_in(&opts, &ov, Some("/pay"), "status"));
    }
}
