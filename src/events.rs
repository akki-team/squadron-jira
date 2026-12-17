use crate::jira::{adf, text};
use serde::{Deserialize, Serialize};
use serde_json::Value;
use std::collections::{BTreeMap, BTreeSet};

pub const KEEP_MS: u64 = 14 * 86_400_000;
const CAP: usize = 400;
const ROW_MS: u64 = 600_000;

#[derive(Serialize, Deserialize, Clone, Debug, PartialEq)]
pub struct Event {
    pub id: String,
    pub account: String,
    pub kind: String,
    pub key: String,
    pub title: String,
    pub who: String,
    #[serde(default)]
    pub text: String,
    pub at: u64,
    pub unread: bool,
    #[serde(default)]
    pub avatar: String,
    #[serde(default)]
    pub mentions: Vec<String>,
}

pub fn option_of(kind: &str) -> &'static str {
    match kind {
        "assigned" => "assigned",
        "comment" => "comments",
        "mention" => "mentions",
        _ => "status",
    }
}

pub fn millis(stamp: &str) -> Option<u64> {
    let b = stamp.as_bytes();
    if b.len() < 19 {
        return None;
    }
    let num = |r: std::ops::Range<usize>| stamp.get(r)?.parse::<i64>().ok();
    let (y, m, d) = (num(0..4)?, num(5..7)?, num(8..10)?);
    let (hh, mm, ss) = (num(11..13)?, num(14..16)?, num(17..19)?);
    let mut rest = &stamp[19..];
    let mut ms = 0;
    if let Some(frac) = rest.strip_prefix('.') {
        let digits: String = frac.chars().take_while(char::is_ascii_digit).collect();
        ms = format!("{digits:0<3}")[..3].parse::<i64>().ok()?;
        rest = &frac[digits.len()..];
    }
    let offset = match rest {
        "" | "Z" => 0,
        _ => {
            let sign = if rest.starts_with('-') { -1 } else { 1 };
            let r = rest[1..].replace(':', "");
            sign * (r.get(0..2)?.parse::<i64>().ok()? * 60 + r.get(2..4)?.parse::<i64>().ok()?)
        }
    };
    let (yy, mo) = if m <= 2 { (y - 1, m + 9) } else { (y, m - 3) };
    let era = yy.div_euclid(400);
    let yoe = yy - era * 400;
    let doy = (153 * mo + 2) / 5 + d - 1;
    let doe = yoe * 365 + yoe / 4 - yoe / 100 + doy;
    let days = era * 146_097 + doe - 719_468;
    let secs = days * 86_400 + hh * 3600 + mm * 60 + ss - offset * 60;
    u64::try_from(secs * 1000 + ms).ok()
}

fn mentions(node: &Value, me: &str) -> bool {
    if node["type"] == "mention" && node["attrs"]["id"] == me {
        return true;
    }
    node["content"]
        .as_array()
        .into_iter()
        .flatten()
        .any(|c| mentions(c, me))
}

fn quote(body: &str) -> String {
    let plain = body.replace("**", "").replace("~~", "").replace('`', "");
    let flat = plain.split_whitespace().collect::<Vec<_>>().join(" ");
    if flat.chars().count() > 200 {
        format!("{}…", flat.chars().take(199).collect::<String>())
    } else {
        flat
    }
}

pub fn detect(
    account: &str,
    issue: &Value,
    comments: &Value,
    changelog: &Value,
    me: &str,
    since: u64,
) -> Vec<Event> {
    let f = &issue["fields"];
    let key = text(&issue["key"]);
    let title = text(&f["summary"]);
    let mine = f["assignee"]["accountId"] == me
        || f["reporter"]["accountId"] == me
        || f["watches"]["isWatching"] == true;
    let ev = |id: String, kind: &str, who: &Value, text: String, at: u64| Event {
        id: format!("{account}:{key}:{id}"),
        account: account.into(),
        kind: kind.into(),
        key: key.clone(),
        title: title.clone(),
        who: crate::jira::text(&who["displayName"]),
        text,
        at,
        unread: true,
        avatar: crate::jira::avatar(who),
        mentions: Vec::new(),
    };
    let mut out = Vec::new();
    for c in comments["comments"].as_array().into_iter().flatten() {
        let Some(at) = millis(&text(&c["created"])).filter(|at| *at > since) else {
            continue;
        };
        if c["author"]["accountId"] == me {
            continue;
        }
        let kind = if mentions(&c["body"], me) {
            "mention"
        } else if mine {
            "comment"
        } else {
            continue;
        };
        let mut e = ev(
            format!("c{}", text(&c["id"])),
            kind,
            &c["author"],
            quote(&adf(&c["body"])),
            at,
        );
        e.mentions = crate::jira::mentions(&c["body"]);
        out.push(e);
    }
    let tag = format!("accountid:{me}");
    for h in changelog["values"]
        .as_array()
        .or(changelog["histories"].as_array())
        .into_iter()
        .flatten()
    {
        let Some(at) = millis(&text(&h["created"])).filter(|at| *at > since) else {
            continue;
        };
        if h["author"]["accountId"] == me {
            continue;
        }
        let id = text(&h["id"]);
        for item in h["items"].as_array().into_iter().flatten() {
            let (from, to) = (text(&item["fromString"]), text(&item["toString"]));
            match item["field"].as_str().unwrap_or_default() {
                "assignee" if item["to"] == me => out.push(ev(
                    format!("a{id}"),
                    "assigned",
                    &h["author"],
                    String::new(),
                    at,
                )),
                "status" if mine => out.push(ev(
                    format!("s{id}"),
                    "status",
                    &h["author"],
                    format!("{from} → {to}"),
                    at,
                )),
                "description"
                    if to.to_lowercase().contains(&tag) && !from.to_lowercase().contains(&tag) =>
                {
                    out.push(ev(
                        format!("d{id}"),
                        "mention",
                        &h["author"],
                        String::new(),
                        at,
                    ))
                }
                _ => {}
            }
        }
    }
    out
}

pub fn merge(saved: &mut Vec<Event>, found: Vec<Event>, now: u64) -> Vec<Event> {
    let mut fresh = Vec::new();
    for e in found {
        if !saved.iter().any(|s| s.id == e.id) {
            fresh.push(e.clone());
            saved.push(e);
        }
    }
    saved.retain(|e| now.saturating_sub(e.at) < KEEP_MS);
    saved.sort_by_key(|e| std::cmp::Reverse(e.at));
    saved.truncate(CAP);
    fresh.retain(|e| saved.iter().any(|s| s.id == e.id));
    fresh
}

pub type Overrides = BTreeMap<String, BTreeMap<String, bool>>;

pub fn resolve(options: &Value, overrides: &Overrides, folder: Option<&str>, option: &str) -> bool {
    folder
        .and_then(|f| overrides.get(f))
        .and_then(|o| o.get(option).copied())
        .unwrap_or_else(|| options[option].as_bool().unwrap_or(true))
}

pub fn rows(list: &[Event]) -> Vec<usize> {
    let mut row = 0;
    let mut out = Vec::new();
    for (i, e) in list.iter().enumerate() {
        if let Some(p) = i.checked_sub(1).map(|i| &list[i])
            && !(p.who == e.who
                && p.key == e.key
                && p.account == e.account
                && p.at.saturating_sub(e.at) < ROW_MS)
        {
            row += 1;
        }
        out.push(row);
    }
    out
}

pub fn count(rows: impl Iterator<Item = usize>) -> usize {
    rows.collect::<BTreeSet<_>>().len()
}

pub fn tally(list: &[&Event]) -> String {
    let mut parts = Vec::new();
    for (kind, one, many) in [
        ("mention", "mention", "mentions"),
        ("comment", "comment", "comments"),
        ("assigned", "assigned", "assigned"),
        ("status", "status change", "status changes"),
    ] {
        let n = list.iter().filter(|e| e.kind == kind).count();
        if n > 0 {
            parts.push(format!("{n} {}", if n == 1 { one } else { many }));
        }
    }
    let mut out = parts.join(" · ");
    while out.chars().count() > 60 {
        parts.pop();
        out = format!("{}…", parts.join(" · "));
    }
    out
}

pub fn headline(e: &Event) -> String {
    let did = match e.kind.as_str() {
        "mention" => "mentioned you on",
        "comment" => "commented on",
        "assigned" => "assigned you",
        _ => "moved",
    };
    format!("{} {did} {}", e.who, e.key)
}

#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::json;

    #[test]
    fn jira_dates_become_utc_millis() {
        assert_eq!(millis("1970-01-01T00:00:00.000+0000"), Some(0));
        assert_eq!(
            millis("2026-12-01T10:00:00.250+0100"),
            Some(1_796_115_600_250)
        );
        assert_eq!(millis("2026-12-01T09:00:00Z"), Some(1_796_115_600_000));
        assert_eq!(
            millis("2024-02-29T23:59:59.999-05:00"),
            Some(1_709_269_199_999)
        );
        assert_eq!(millis("bad"), None);
    }

    fn issue(mine: bool) -> Value {
        json!({ "key": "PAY-412", "fields": {
            "summary": "Partial refunds round to the wrong cent",
            "assignee": { "accountId": if mine { "me" } else { "lea" } },
            "reporter": { "accountId": "lea" },
            "watches": { "isWatching": false }
        }})
    }

    fn comment(id: &str, author: &str, at: &str, body: Value) -> Value {
        json!({ "id": id, "author": { "accountId": author, "displayName": author, "avatarUrls": { "48x48": format!("https://a/{author}") } }, "created": at, "body": body })
    }

    fn para(content: Value) -> Value {
        json!({ "type": "doc", "content": [{ "type": "paragraph", "content": content }] })
    }

    #[test]
    fn comments_mentions_assignments_and_statuses_are_found() {
        let since = millis("2026-12-01T08:00:00.000+0000").unwrap();
        let comments = json!({ "comments": [
            comment("1", "lea", "2026-12-01T09:00:00.000+0000", para(json!([{ "type": "mention", "attrs": { "id": "me", "text": "@Quentin" } }, { "type": "text", "text": " check this" }]))),
            comment("2", "marc", "2026-12-01T09:10:00.000+0000", para(json!([{ "type": "text", "text": "Merged  the\nfix" }]))),
            comment("3", "me", "2026-12-01T09:20:00.000+0000", para(json!([{ "type": "text", "text": "mine" }]))),
            comment("4", "marc", "2026-12-01T07:00:00.000+0000", para(json!([{ "type": "text", "text": "old" }]))),
        ]});
        let changelog = json!({ "values": [
            { "id": "10", "author": { "accountId": "marc", "displayName": "Marc" }, "created": "2026-12-01T09:30:00.000+0000",
              "items": [{ "field": "assignee", "to": "me" }, { "field": "status", "fromString": "To Do", "toString": "In Progress" }] },
            { "id": "11", "author": { "accountId": "sofia", "displayName": "Sofia" }, "created": "2026-12-01T09:40:00.000+0000",
              "items": [{ "field": "description", "fromString": "x", "toString": "ask [~accountid:me]" }] },
            { "id": "12", "author": { "accountId": "me", "displayName": "Me" }, "created": "2026-12-01T09:50:00.000+0000",
              "items": [{ "field": "assignee", "to": "me" }] }
        ]});
        let found = detect("acme", &issue(true), &comments, &changelog, "me", since);
        let got: Vec<(&str, &str)> = found
            .iter()
            .map(|e| (e.kind.as_str(), e.id.as_str()))
            .collect();
        assert_eq!(
            got,
            vec![
                ("mention", "acme:PAY-412:c1"),
                ("comment", "acme:PAY-412:c2"),
                ("assigned", "acme:PAY-412:a10"),
                ("status", "acme:PAY-412:s10"),
                ("mention", "acme:PAY-412:d11"),
            ]
        );
        assert_eq!(found[0].text, "@Quentin check this");
        assert_eq!(found[0].mentions, ["Quentin"]);
        assert_eq!(found[1].text, "Merged the fix");
        assert_eq!(quote("**Bold** and `code`"), "Bold and code");
        assert_eq!(found[3].text, "To Do → In Progress");
        assert_eq!(found[0].who, "lea");
        assert_eq!(found[0].avatar, "https://a/lea");
    }

    #[test]
    fn tickets_not_mine_only_give_mentions_and_assignments() {
        let comments = json!({ "comments": [comment("2", "marc", "2026-12-01T09:10:00.000+0000", para(json!([{ "type": "text", "text": "hi" }])))] });
        let changelog = json!({ "values": [{ "id": "10", "author": { "accountId": "marc" }, "created": "2026-12-01T09:30:00.000+0000",
            "items": [{ "field": "status", "fromString": "A", "toString": "B" }] }] });
        assert!(detect("acme", &issue(false), &comments, &changelog, "me", 0).is_empty());
    }

    fn event(id: &str, at: u64) -> Event {
        Event {
            id: id.into(),
            account: "a".into(),
            kind: "comment".into(),
            key: "K-1".into(),
            title: String::new(),
            who: String::new(),
            text: String::new(),
            at,
            unread: true,
            avatar: String::new(),
            mentions: Vec::new(),
        }
    }

    #[test]
    fn merge_keeps_known_events_and_prunes_old_ones() {
        let now = KEEP_MS + 1000;
        let mut saved = vec![
            {
                let mut e = event("x", now - 10);
                e.unread = false;
                e
            },
            event("old", 500),
        ];
        let fresh = merge(
            &mut saved,
            vec![event("x", now - 10), event("y", now - 5)],
            now,
        );
        assert_eq!(
            fresh.iter().map(|e| e.id.as_str()).collect::<Vec<_>>(),
            vec!["y"]
        );
        assert_eq!(
            saved.iter().map(|e| e.id.as_str()).collect::<Vec<_>>(),
            vec!["y", "x"]
        );
        assert!(!saved[1].unread);
    }

    fn by(who: &str, key: &str, minute: u64, unread: bool) -> Event {
        let mut e = event(&format!("{who}{key}{minute}"), minute * 60_000);
        (e.who, e.key, e.unread) = (who.into(), key.into(), unread);
        e
    }

    fn unread_rows(list: &[Event]) -> usize {
        count(
            rows(list)
                .into_iter()
                .zip(list)
                .filter(|(_, e)| e.unread)
                .map(|(r, _)| r),
        )
    }

    #[test]
    fn several_events_in_one_row_count_once() {
        let mut list = vec![
            by("walim", "SAYW-414", 101, true),
            by("walim", "SAYW-414", 100, true),
            by("matthieu", "SAYW-390", 91, true),
            by("matthieu", "SAYW-390", 90, true),
        ];
        assert_eq!(rows(&list), [0, 0, 1, 1]);
        assert_eq!(unread_rows(&list), 2);
        list.insert(0, by("walim", "SAYW-414", 103, true));
        assert_eq!(unread_rows(&list), 2);
        list.remove(0);
        list[0].unread = false;
        assert_eq!(unread_rows(&list), 2);
        list[1].unread = false;
        assert_eq!(unread_rows(&list), 1);
        list.insert(0, by("walim", "SAYW-414", 102, true));
        assert_eq!(unread_rows(&list), 2);
        list.iter_mut().for_each(|e| e.unread = false);
        assert_eq!(unread_rows(&list), 0);
        assert!(rows(&[]).is_empty());
    }

    #[test]
    fn a_row_holds_one_person_on_one_ticket_less_than_ten_minutes_apart() {
        let list = [
            by("a", "K-1", 100, true),
            by("a", "K-1", 91, false),
            by("a", "K-1", 82, true),
            by("a", "K-1", 72, true),
            by("b", "K-1", 71, true),
            by("a", "K-1", 70, true),
            by("a", "K-2", 69, true),
        ];
        assert_eq!(rows(&list), [0, 0, 0, 1, 2, 3, 4]);
    }

    #[test]
    fn overrides_win_over_general_options() {
        let options = json!({ "assigned": true, "status": false });
        let mut overrides = Overrides::new();
        overrides.insert(
            "/web".into(),
            BTreeMap::from([("assigned".to_string(), false)]),
        );
        assert!(!resolve(&options, &overrides, Some("/web"), "assigned"));
        assert!(resolve(&options, &overrides, Some("/pay"), "assigned"));
        assert!(resolve(&options, &overrides, None, "assigned"));
        assert!(!resolve(&options, &overrides, Some("/web"), "status"));
    }

    #[test]
    fn tally_fits_in_sixty_characters() {
        let list: Vec<Event> = [("mention", 2), ("comment", 3), ("assigned", 1)]
            .iter()
            .flat_map(|(k, n)| {
                (0..*n).map(move |i| {
                    let mut e = event(&format!("{k}{i}"), 0);
                    e.kind = k.to_string();
                    e
                })
            })
            .collect();
        let refs: Vec<&Event> = list.iter().collect();
        assert_eq!(tally(&refs), "2 mentions · 3 comments · 1 assigned");
        let many: Vec<Event> = (0..1200)
            .map(|i| {
                let mut e = event(&i.to_string(), 0);
                e.kind = ["mention", "comment", "assigned", "status"][i % 4].into();
                e
            })
            .collect();
        assert!(tally(&many.iter().collect::<Vec<_>>()).chars().count() <= 60);
    }
}
