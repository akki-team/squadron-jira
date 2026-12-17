# Changelog

## 0.27.1 · 2026-12-17

- The unread counts match the rows you see: several events by the same person on a ticket within minutes make one row and count once

## 0.27.0 · 2026-12-15

- Write a new comment on a ticket, and edit its description, in the same editor as replies
- Paste, drop or pick images and files in a comment, a reply or the description: images show inline, other files as a chip, as in Jira
- Files in comments and descriptions show as a chip that opens them
- Needs Squadron 0.94.0

## 0.26.0 · 2026-12-14

- An Open in Jira button on a ticket opens it in the browser

## 0.25.0 · 2026-12-14

- The status of a ticket changes from its detail: click it to pick one of the statuses Jira allows from there

## 0.24.1 · 2026-12-08

- Save in the Jira projects list of a project works again with every project turned off, which removes its Jira button

## 0.24.0 · 2026-12-08

- The Jira button shows only in the projects linked to a Jira project, new projects included, with nothing to hide by hand
- The Hide Jira buttons left the panel and the settings page: remove a project's last Jira project to take its button away

## 0.23.0 · 2026-12-08

- Show in the Overview and System notification left the general options: Squadron now decides them in Settings › Extensions › Jira › Where it shows. A general "off" you had set is not carried over: turn the place off again there
- Each project can still turn Show in the Overview or System notification off for itself alone
- The Jira button of a project counts the unread events of its Jira projects
- Fix: the Projects and sites part of the settings page stayed empty
- Needs Squadron 0.84

## 0.22.0 · 2026-12-08

- Ticket descriptions and comments show their lists, task lists, code blocks, quotes, tables, links and rules as in Jira
- The comment reply field is a rich text editor: bold, italic, strikethrough, inline code, bulleted and numbered lists, quote and code block, with Ctrl+B and Ctrl+I
- A link button (Ctrl+K) in the reply editor adds, changes or removes a link; links you type or paste become links in Jira
- Markdown shortcuts while you type in a reply: `- ` or `* ` starts a bulleted list, `1. ` a numbered list, `> ` a quote, ` ``` ` a code block, and `**bold**`, `*italic*`, `~~strike~~` and `` `code` `` format as you close them

## 0.21.0 · 2026-12-08

- The Jira button shows only in the Squadron projects linked to a Jira project: link or unlink one and it appears or goes away
- Settings: each linked project lists its Jira projects, added with a searchable field and removed with ×
- Settings: a search finds a Jira or Squadron project, and shows a Jira project in several projects at once, a whole folder with Add all
- Settings: Hide the Jira button removes it from every project without Jira in one click

## 0.20.0 · 2026-12-08

- The comment reply field grows with what you type, up to 60% of the panel height

## 0.19.0 · 2026-12-07

- Mention someone in a comment reply: type @ to pick a member of the ticket's Jira project, who gets notified by Jira

## 0.18.1 · 2026-12-07

- Replying to a reply no longer fails with "Jira answered 400": it goes into the comment's thread, and Jira's own message shows when Jira refuses

## 0.18.0 · 2026-12-07

- Reply to a comment from the ticket: the ↩ button on a comment or a reply opens a box at the end of its thread
- A button on a read event in For you marks it as unread again

## 0.17.0 · 2026-12-07

- An option in the settings turns off the Done when that Haiku writes for a new agent and in Turn into an instruction

## 0.16.0 · 2026-12-04

- The For you list reads as a timeline by day: the person's photo, Assigned, Mentioned and Commented badges, the ticket key in Jira blue and the comment in a bubble, with the events of one person on one ticket a few minutes apart shown together

## 0.15.1 · 2026-12-04

- The Jira page opened from Extensions also reopens on the ticket or tab you left

## 0.15.0 · 2026-12-04

- Images pasted in comments and in the description show inline; click one to open it
- Mentions of people show as tags, and Jira's *bold* and _italic_ are rendered
- The Jira panel reopens on the page you left: the ticket you were reading or the For you tab

## 0.14.0 · 2026-12-04

- Comments show as one card per thread with people's photos, long messages folded behind Show more
- Replies read in order, each reply to a reply quoting the message it answers; long threads fold their middle replies
- Searching the comments highlights every match, counts them and jumps between them with Enter and Shift+Enter
- The ticket's side column shows its fields in a two-column grid with photos, readable dates, and custom fields behind a button

## 0.13.0 · 2026-12-03

- On the board, drag a ticket to another column to move it in Jira
- The board shows every column of the Jira board, empty ones included
- Columns keep Jira's order when a project follows several Jira boards whose column names differ only by case or accents
- While the sprint loads, the board, the list and the filters show the shape of their tickets instead of a spinner

## 0.12.0 · 2026-12-02

- Hide Jira for this project, at the bottom of the panel's Jira projects page (⚙) and on the welcome screen of a project not linked to Jira, removes the Jira button from that project only
- Settings › Extensions › Jira lists the projects where Jira is hidden, each with Show
- Needs Squadron 0.75

## 0.11.0 · 2026-12-02

- A Squadron project not linked to Jira opens the Jira panel on a welcome screen that leads to its Jira projects
- The Jira page has a Projects tab: every Squadron project with its Jira projects, linked or changed in place
- Settings › Extensions › Jira lists every Squadron project too, with Link and Edit
- Jira projects are picked with switches
- A spinner and what is loading replace “Loading…”
- Needs Squadron 0.74

## 0.10.0 · 2026-12-01

- From the Jira page of the Extensions menu, a ticket starts a new agent in its Squadron project, or goes to one of its open agents with ▾
- With nothing to show, For you and the Jira page say so in the middle of the page, with a link from Unread to the last 14 days

## 0.9.0 · 2026-12-01

- What happens to you in Jira: assignments, mentions, comments and status changes on your tickets, checked every 2 minutes. Needs Squadron 0.73
- A Jira page in the header's Extensions menu lists the unread events of every project, grouped by Squadron project
- The panel's For you tab lists those of the agent's project
- An opened event stays in the list until you leave the page or close the panel
- The unread count shows in the Overview and on the project's tab, or only in the Extensions menu if you turn off Show in the Overview
- A system notification for mentions and assignments
- Settings choose what to follow, how often, the Overview and the notification; each project can override any option, and each site can be left out
- Send to this agent puts the ticket in your message; its ▾ sends it to another open agent of the project or opens a new one

## 0.8.0 · 2026-11-26

- `jira_attachment` hands screenshots and PDFs straight to the agent: no more permission to read a file outside the project. Needs Squadron 0.66

## 0.7.0 · 2026-11-26

- Agents can open a ticket's attachments: `jira_ticket` lists each one with its id, and the new `jira_attachment` tool downloads it so the agent reads screenshots and PDFs

## 0.6.1 · 2026-11-26

- When Launch agent fails from a sprint board card, its error now shows above the board instead of nothing

## 0.6.0 · 2026-11-25

- The open sprint shows all its tickets, no longer only the first 500
- A linked project your Jira account cannot see shows a "no access" badge and a notice, with a way to choose other projects
- Agents searching Jira get up to 200 tickets per site, and are told when more match
- The empty board no longer shows "false" under its message

## 0.5.0 · 2026-11-24

- Once a ticket has agents, Launch agent becomes Agent ▾: launch a new agent or bring back one of the ticket's agents, and hover one to see its state, its branch and when it was launched
- Needs Squadron 0.52.0 and asks to see your agents and show them

## 0.4.2 · 2026-11-20

- The current sprint shows the tickets of projects whose key is a JQL reserved word, such as MAX

## 0.4.1 · 2026-11-19

- The filters of the panel stay as you set them when you switch conversation or reopen the panel

## 0.4.0 · 2026-11-16

- Test the connection before saving a Jira site, and see in the list whether each one works: connected as whom and how many projects, or why it fails
- Scrollbars in the panel take their own space instead of covering the filter counts

## 0.3.0 · 2026-11-16

- The board and the list follow the columns of your Jira board, in its order, with the statuses each column holds
- Drag a column header to move it; Jira order puts them back
- The filters on the left of the board fold away and come back with the button next to the search
- Launch agent on a card is an outlined button with a sparkle, no longer an arrow

## 0.2.0 · 2026-11-16

- The Jira logo on the extension and on the Jira button of each agent
- Board: the open sprint in a column per status, with filters by project, assignee, status, type, priority and epic
- Launch agent opens the New agent window filled by Haiku from the ticket, with the fields it reads to check or uncheck
- The ticket shows its fields beside its description when the panel is wide, and its comments can be searched and sorted

## 0.1.1 · 2026-11-16

- The API token field links to the Atlassian page that creates it, and says to pick the token without scopes

## 0.1.0 · 2026-11-13

- The open sprint of the Jira projects of a Squadron project in a panel next to the agent
- A ticket goes into your message, or Haiku turns it into an instruction
- Attachments open in their app
- Agents get jira_ticket, jira_sprint and jira_search
