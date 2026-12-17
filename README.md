# Jira

A [Squadron](https://github.com/akki-team/squadron) extension that shows the open sprint of your Jira projects next to your agents, tells you what happens to you in Jira, and gives your agents Jira tools.

## Use

1. In Settings › Extensions › Jira, add a Jira site: its address (`company.atlassian.net`), your email and an [API token](https://id.atlassian.com/manage-profile/security/api-tokens). **Test the connection** checks the site, the email and the token before you save them, and the list shows whether each site works. Add as many sites as you need.

   Choose **Create API token**, not **Create API token with scopes**: a scoped token only works through `api.atlassian.com`, and the extension calls your site. The token has the rights of your account: you need the Browse projects permission on the Jira projects you want, and Add comments, Edit issues and Create attachments to write from the panel.
2. Next to an agent, click **Jira** in its tools. The first time, choose the Jira projects of this Squadron project: keys found in its commits and branches come first.

The panel lists the tickets of the open sprints, grouped by status, with a search and a **Mine** filter. **Board** shows them in the columns of your Jira board, in its order, with filters by project, assignee, column, type, priority and epic that fold away: open the panel in full screen for it. Drag a column header to move it; **Jira order** puts them back. A ticket shows its fields, description, subtasks, linked tickets, attachments and comments, which you can search and reply to with the ↩ button, in a rich text editor. **Add a comment…** above the thread starts a new one, and the pencil next to Description edits it. Paste, drop or pick with the paperclip images and files: they go to the ticket's attachments, images show inline and other files as a chip, as in Jira. Parts of a description the editor cannot change, such as tables, stay as they are. From there, or from its card on the board:

- **Send to this agent** adds the whole ticket to the message you are writing to the agent. Its **▾** lists **New agent**, then the other open agents of the project, with a search: the agent you pick comes on screen with the ticket in its message;
- **New agent** opens Squadron's New agent window, named after the ticket: Haiku writes the first message and Done when from the fields you keep checked, and the ticket goes with the first message. Regenerate asks Haiku again. On the board, a card's **Launch agent** does the same; once a ticket has agents, it becomes **Agent ▾**, which launches a new agent or brings back one launched from the ticket;
- **Turn into an instruction** asks Haiku for the instruction and how to check it is done, and adds them to your message with the ticket;
- the status lists the statuses Jira allows from there: pick one to move the ticket;
- an attachment opens in your app for it.

### What happens to you

Squadron checks your Jira sites every 2 minutes for what concerns you: a ticket assigned to you, a mention in a comment or a description, a comment or a status change on a ticket you are assigned to, reported or watch. The first check reads the last 14 days; only the last day comes unread.

- **Jira** in the header's Extensions menu opens a page with the unread events of every project, grouped by Squadron project, then the Jira projects no Squadron project links. **Last 14 days** shows them all;
- the **For you** tab of the panel shows those of the agent's project;
- opening an event shows its ticket and marks the events of that ticket read: they stay in the list until you leave the page or close the panel;
- on the page, **New agent** starts an agent on the ticket in its Squadron project, and ▾ sends it to one of that project's open agents; a ticket whose Jira project no Squadron project follows cannot be sent from there;
- events by the same person on the same ticket, less than 10 minutes apart, make one row, and every unread count counts rows;
- the unread count gets a row at the top of the Overview and counts on its tab, and on the project's tab when they all belong to one project; a project that hides **Show in the Overview** leaves them to the Extensions menu;
- the Jira button of a project counts the unread rows of its Jira projects;
- a system notification tells you about mentions and assignments, one by one or grouped from three.

Where these show is chosen in Settings › Extensions › Jira › **Where it shows**, for every project at once.

The Jira button shows only in the projects linked to a Jira project: link one in Settings › Extensions › Jira, and remove its last Jira project to take the button away.

In Settings › Extensions › Jira, the options choose what to follow and how often to check. Under them, **Projects with Jira** lists each linked Squadron project with its Jira projects: add one with **Add a Jira project…**, remove it with ×, and override any option under **Same as general**, including **Show in the Overview** and **System notification** to turn them off in that project only. Only these projects show the Jira button. The search at the top finds a Jira project by key or name and shows it in the Squadron projects you pick, a whole folder with **Add all**. **Without Jira** lists the other projects, which have no Jira button. Each Jira site can be left out.

Agents get four tools:

- `jira_ticket`: a ticket as markdown, from its key, with the id of each attachment;
- `jira_attachment`: downloads an attachment and gives its path; screenshots and PDFs come attached, so the agent sees them without asking you to read a file;
- `jira_sprint`: the open sprint of the Jira projects linked to the project;
- `jira_search`: the tickets matching a JQL query.

## What it asks Squadron for

- `claude`, with any arguments: **Turn into an instruction** runs Claude Code on Haiku, with no tools;
- `git`, with any arguments: reads the last commits and the branches to suggest Jira projects;
- HTTPS requests to `secure.gravatar.com` and `avatar-management--avatars.us-west-2.prod.public.atl-paas.net`, where Jira keeps people's photos, shown next to comments, the assignee and the reporter;
- `agents: read` and `agents: activity`: the open agents of the project for **Send to this agent ▾**, and the state, the branch and the archive of the agents launched from a ticket, for the **Agent ▾** menu, and names the projects that show the Jira button;
- `agents: show`: brings the agent you pick in those menus on screen.

The Jira sites you add need no permission. The API token stays in the system keyring. Squadron adds it to the requests to its own site, and the extension never reads it.

Needs Squadron 0.94.0 or later.

## Build

```sh
rustup target add wasm32-wasip2
cargo build --release --target wasm32-wasip2
cargo test
```

Then add this folder in Settings › Extensions › Add an extension › A folder on this computer.
