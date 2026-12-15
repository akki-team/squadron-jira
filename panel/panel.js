const me = Math.random().toString(36).slice(2)
const PAGE = document.body.dataset.page === 'inbox'
const fr = (navigator.language || '').toLowerCase().startsWith('fr')

const T = fr
  ? {
      loading: 'Chargement…',
      loadingSprint: 'Chargement du sprint…',
      loadingTicket: (k) => `Chargement de ${k}…`,
      notLinked: (n) => `${n} n’est pas lié à Jira`,
      notLinkedHint: 'Choisissez ses projets Jira pour voir leur sprint en cours ici et envoyer des tickets à cet agent.',
      projectsTab: 'Projets',
      projectsHint: 'Liez chaque projet Squadron à ses projets Jira : ses agents voient alors le sprint en cours et peuvent recevoir des tickets.',
      notLinkedShort: 'Non lié',
      link: 'Lier',
      edit: 'Modifier',
      noTabs: 'Aucun projet Squadron.',
      noAccount: 'Ajoutez un site Jira dans Réglages › Extensions › Jira : son adresse, votre e-mail et un jeton d’API.',
      setup: 'Projets Jira de ce projet',
      setupHint: 'Le panneau montre le sprint en cours des projets choisis. Les clés citées dans les commits et les branches viennent en premier.',
      filter: 'Filtrer les projets',
      mentions: (n) => `${n} mention${n > 1 ? 's' : ''}`,
      save: 'Enregistrer',
      cancel: 'Annuler',
      sprint: 'Sprint en cours',
      search: 'Chercher une clé ou un titre',
      mine: 'À moi',
      mineOnly: 'Seulement les miens',
      noSprint: 'Aucun ticket dans un sprint ouvert.',
      noMatch: 'Aucun ticket ne correspond.',
      refresh: 'Recharger',
      settings: 'Choisir les projets Jira',
      back: 'Retour au sprint',
      list: 'Liste',
      board: 'Tableau',
      view: 'Vue',
      insert: 'Mettre dans mon message',
      brief: 'En faire une consigne',
      openJira: 'Ouvrir dans Jira',
      briefHint: 'Haiku écrit la consigne et le critère de fin, puis l’ajoute à votre message avec le ticket.',
      launch: 'Lancer un agent',
      launchHint: 'Ouvre la fenêtre Nouvel agent, que Haiku remplit à partir du ticket.',
      launching: 'Haiku prépare la consigne…',
      launched: (name) => `Agent « ${name} » lancé.`,
      agent: 'Agent',
      agentHint: 'Lancer un nouvel agent ou reprendre un agent de ce ticket',
      launchNew: 'Lancer un nouvel agent',
      resumeHead: 'Reprendre un agent',
      states: { working: 'En cours', waiting: 'Vous attend', done: 'Terminé', interrupted: 'Interrompu', error: 'En erreur' },
      archived: 'Archivé',
      waitingFor: { permission: 'demande une autorisation', question: 'pose une question' },
      running: (tool) => `utilise ${tool}`,
      errors: { crash: 'son processus s’est arrêté', api: 'refusé par l’API de Claude', mcp: 'un serveur MCP a échoué' },
      forTime: (d) => `depuis ${d}`,
      branch: 'Branche',
      launchedAt: 'Lancé',
      showHint: 'Cliquez pour l’afficher',
      archiveHint: 'Cliquez pour l’ouvrir en lecture seule, dans l’archive',
      inserted: 'Ajouté à votre message.',
      forYou: 'Pour vous',
      unread: 'Non lus',
      recent: '14 derniers jours',
      markAll: 'Tout marquer comme lu',
      markRead: 'Marquer comme lu, il reste ici jusqu’à votre départ',
      markUnread: 'Marquer comme non lu',
      nothingNew: 'Rien de nouveau pour vous dans Jira.',
      nothingYet: 'Rien pour vous dans Jira ces 14 derniers jours.',
      caughtUp: 'Vous êtes à jour',
      quiet: 'Deux semaines calmes',
      seeRecent: 'Voir les 14 derniers jours →',
      lz: { assigned: 'Assigné', mention: 'Mentionné', comment: 'Commentaire', status: 'Statut' },
      today: 'Aujourd’hui',
      yesterday: 'Hier',
      earlier: 'Plus tôt',
      sendHere: 'Envoyer à cet agent',
      sendHereHint: 'Le ticket va dans le message que vous écrivez à cet agent',
      chooseAgent: 'Un autre agent du projet, ou un nouveau',
      newAgent: 'Nouvel agent',
      newAgentHint: 'Haiku écrit le premier message à partir du ticket',
      searchAgent: 'Chercher un agent',
      noAgentMatch: 'Aucun agent ne correspond.',
      openOnly: 'Agents ouverts du projet, les archivés n’y sont pas.',
      fromTicket: 'lancé depuis ce ticket',
      pageNoSend: 'Choisissez son projet Jira dans le panneau Jira d’un projet Squadron pour lancer un agent d’ici.',
      briefing: 'Haiku écrit la consigne…',
      description: 'Description',
      subtasks: 'Sous-tâches',
      links: 'Tickets liés',
      files: 'Pièces jointes',
      comments: 'Commentaires',
      searchComments: 'Chercher dans les commentaires',
      newest: 'Récents',
      oldest: 'Anciens',
      hiddenThreads: (n) => `${n} fil${n > 1 ? 's' : ''} sans résultat masqué${n > 1 ? 's' : ''}.`,
      noCommentMatch: 'Aucun commentaire ne correspond.',
      prevMatch: 'Résultat précédent (Maj+Entrée)',
      nextMatch: 'Résultat suivant (Entrée)',
      showMore: 'Afficher plus',
      showLess: 'Afficher moins',
      replies: (n) => `${n} réponse${n > 1 ? 's' : ''}`,
      moreReplies: (n) => `${n} autre${n > 1 ? 's' : ''} réponse${n > 1 ? 's' : ''}`,
      fold: 'Replier',
      reply: 'Répondre',
      apply: 'Appliquer',
      unlink: 'Retirer le lien',
      tools: { attach: 'Ajouter une image ou un fichier', bold: 'Gras', italic: 'Italique', strike: 'Barré', code: 'Code', link: 'Lien (Ctrl+K)', bullets: 'Liste à puces', numbers: 'Liste numérotée', quote: 'Citation', block: 'Bloc de code' },
      replyTo: (n) => `Répondre à ${n}`,
      addComment: 'Ajouter un commentaire…',
      sendComment: 'Commenter',
      save: 'Enregistrer',
      editDescription: 'Modifier la description',
      noDescription: 'Aucune description.',
      kept: 'Conservé tel quel, modifiable dans Jira',
      attachHint: 'Collez ou déposez des images et des fichiers',
      dropHere: 'Déposez pour insérer au curseur',
      remove: 'Retirer',
      tooBig: (n) => `${n} dépasse 20\u00a0Mo.`,
      moreFields: (n) => `${n} autre${n > 1 ? 's' : ''} champ${n > 1 ? 's' : ''}`,
      fewerFields: 'Moins de champs',
      noComment: 'Aucun commentaire.',
      assignee: 'Assigné',
      reporter: 'Rapporteur',
      priority: 'Priorité',
      kind: 'Type',
      status: 'Statut',
      changeStatus: 'Changer le statut',
      moveTo: 'Déplacer vers',
      noTransition: 'Jira ne propose aucun autre statut depuis celui-ci.',
      epic: 'Epic',
      noEpic: 'Sans epic',
      noPriority: 'Sans priorité',
      project: 'Projet',
      allProjects: 'Tous les projets',
      show: 'Afficher',
      parent: 'Parent',
      sprintField: 'Sprint',
      labels: 'Étiquettes',
      components: 'Composants',
      versions: 'Versions',
      updated: 'Mis à jour',
      unassigned: 'Non assigné',
      opening: 'Ouverture…',
      noProjects: 'Aucun projet visible avec ce compte.',
      shown: (shown, total) => `${shown} sur ${total}`,
      count: (n) => `${n} ticket${n > 1 ? 's' : ''}`,
      reset: 'Réinitialiser les filtres',
      noAccess: 'pas d’accès',
      cannotSee: (name) => ['Votre compte Jira ne voit pas ', name, '.'],
      details: 'Détails',
      deniedTitle: (name) => `Pas d’accès à ${name}`,
      deniedText: 'Votre compte Jira ne peut pas parcourir ce projet. Demandez à un administrateur Jira de vous y ajouter, ou liez-le avec un autre compte.',
      filters: 'Filtres',
      columns: 'Colonnes',
      hideFilters: 'Masquer les filtres',
      showFilters: 'Afficher les filtres',
      jiraOrder: 'Ordre de Jira',
      dragColumn: 'Glissez pour déplacer la colonne',
    }
  : {
      loading: 'Loading…',
      loadingSprint: 'Loading the sprint…',
      loadingTicket: (k) => `Loading ${k}…`,
      notLinked: (n) => `${n} isn’t linked to Jira`,
      notLinkedHint: 'Pick its Jira projects to see their open sprint here and send tickets to this agent.',
      projectsTab: 'Projects',
      projectsHint: 'Link each Squadron project to its Jira projects: its agents then see the open sprint and can receive tickets.',
      notLinkedShort: 'Not linked',
      link: 'Link',
      edit: 'Edit',
      noTabs: 'No Squadron project.',
      noAccount: 'Add a Jira site in Settings › Extensions › Jira: its address, your email and an API token.',
      setup: 'Jira projects of this project',
      setupHint: 'The panel shows the open sprint of the projects you choose. Keys found in commits and branches come first.',
      filter: 'Filter projects',
      mentions: (n) => `${n} mention${n > 1 ? 's' : ''}`,
      save: 'Save',
      cancel: 'Cancel',
      sprint: 'Open sprint',
      search: 'Search a key or a title',
      mine: 'Mine',
      mineOnly: 'Mine only',
      noSprint: 'No ticket in an open sprint.',
      noMatch: 'No ticket matches.',
      refresh: 'Reload',
      settings: 'Choose the Jira projects',
      back: 'Back to the sprint',
      list: 'List',
      board: 'Board',
      view: 'View',
      insert: 'Put in my message',
      brief: 'Turn into an instruction',
      openJira: 'Open in Jira',
      briefHint: 'Haiku writes the instruction and how to check it is done, then adds it to your message with the ticket.',
      launch: 'Launch agent',
      launchHint: 'Opens the New agent window, filled by Haiku from the ticket.',
      launching: 'Haiku is preparing the instructions…',
      launched: (name) => `Agent “${name}” started.`,
      agent: 'Agent',
      agentHint: 'Launch a new agent or resume an agent of this ticket',
      launchNew: 'Launch a new agent',
      resumeHead: 'Resume an agent',
      states: { working: 'Working', waiting: 'Waiting for you', done: 'Done', interrupted: 'Interrupted', error: 'Error' },
      archived: 'Archived',
      waitingFor: { permission: 'asks for a permission', question: 'asks a question' },
      running: (tool) => `running ${tool}`,
      errors: { crash: 'its process stopped', api: 'refused by Claude’s API', mcp: 'an MCP server failed' },
      forTime: (d) => `for ${d}`,
      branch: 'Branch',
      launchedAt: 'Launched',
      showHint: 'Click to show it',
      archiveHint: 'Click to open it read only, in the archive',
      inserted: 'Added to your message.',
      forYou: 'For you',
      unread: 'Unread',
      recent: 'Last 14 days',
      markAll: 'Mark all as read',
      markRead: 'Mark as read, it stays here until you leave',
      markUnread: 'Mark as unread',
      nothingNew: 'Nothing new for you in Jira.',
      nothingYet: 'Nothing for you in Jira over the last 14 days.',
      caughtUp: 'All caught up',
      quiet: 'Quiet fortnight',
      seeRecent: 'See the last 14 days →',
      lz: { assigned: 'Assigned', mention: 'Mentioned', comment: 'Commented', status: 'Status' },
      today: 'Today',
      yesterday: 'Yesterday',
      earlier: 'Earlier',
      sendHere: 'Send to this agent',
      sendHereHint: 'The ticket goes into the message you are writing to this agent',
      chooseAgent: 'Another agent of the project, or a new one',
      newAgent: 'New agent',
      newAgentHint: 'Haiku writes the first message from the ticket',
      searchAgent: 'Search an agent',
      noAgentMatch: 'No agent matches.',
      openOnly: 'Open agents of the project, archived ones are not listed.',
      fromTicket: 'from this ticket',
      pageNoSend: 'Choose its Jira project in the Jira panel of a Squadron project to start an agent from here.',
      briefing: 'Haiku is writing the instruction…',
      description: 'Description',
      subtasks: 'Subtasks',
      links: 'Linked tickets',
      files: 'Attachments',
      comments: 'Comments',
      searchComments: 'Search the comments',
      newest: 'Newest',
      oldest: 'Oldest',
      hiddenThreads: (n) => `${n} thread${n > 1 ? 's' : ''} without a match hidden.`,
      noCommentMatch: 'No comment matches.',
      prevMatch: 'Previous match (Shift+Enter)',
      nextMatch: 'Next match (Enter)',
      showMore: 'Show more',
      showLess: 'Show less',
      replies: (n) => `${n} repl${n > 1 ? 'ies' : 'y'}`,
      moreReplies: (n) => `${n} more repl${n > 1 ? 'ies' : 'y'}`,
      fold: 'Fold',
      reply: 'Reply',
      apply: 'Apply',
      unlink: 'Remove link',
      tools: { attach: 'Add an image or a file', bold: 'Bold', italic: 'Italic', strike: 'Strikethrough', code: 'Code', link: 'Link (Ctrl+K)', bullets: 'Bulleted list', numbers: 'Numbered list', quote: 'Quote', block: 'Code block' },
      replyTo: (n) => `Reply to ${n}`,
      addComment: 'Add a comment…',
      sendComment: 'Comment',
      save: 'Save',
      editDescription: 'Edit the description',
      noDescription: 'No description.',
      kept: 'Kept as is, edit it in Jira',
      attachHint: 'Paste or drop images and files',
      dropHere: 'Drop to insert at the cursor',
      remove: 'Remove',
      tooBig: (n) => `${n} is larger than 20 MB.`,
      moreFields: (n) => `${n} more field${n > 1 ? 's' : ''}`,
      fewerFields: 'Fewer fields',
      noComment: 'No comment.',
      assignee: 'Assignee',
      reporter: 'Reporter',
      priority: 'Priority',
      kind: 'Type',
      status: 'Status',
      changeStatus: 'Change the status',
      moveTo: 'Move to',
      noTransition: 'Jira offers no other status from this one.',
      epic: 'Epic',
      noEpic: 'No epic',
      noPriority: 'No priority',
      project: 'Project',
      allProjects: 'All projects',
      show: 'Show',
      parent: 'Parent',
      sprintField: 'Sprint',
      labels: 'Labels',
      components: 'Components',
      versions: 'Versions',
      updated: 'Updated',
      unassigned: 'Unassigned',
      opening: 'Opening…',
      noProjects: 'No project visible with this account.',
      shown: (shown, total) => `${shown} of ${total}`,
      count: (n) => `${n} ticket${n > 1 ? 's' : ''}`,
      reset: 'Reset filters',
      noAccess: 'no access',
      cannotSee: (name) => ['Your Jira account cannot see ', name, '.'],
      details: 'Details',
      deniedTitle: (name) => `No access to ${name}`,
      deniedText: 'Your Jira account cannot browse this project. Ask a Jira admin to add you to it, or link it with another account.',
      filters: 'Filters',
      columns: 'Columns',
      hideFilters: 'Hide the filters',
      showFilters: 'Show the filters',
      jiraOrder: 'Jira order',
      dragColumn: 'Drag to move the column',
    }

const emptyFilters = () => ({ mine: false, people: [], hidden: { status: [], kind: [], priority: [], epic: [] } })

const state = {
  view: 'loading',
  layout: 'list',
  rail: true,
  order: [],
  project: '',
  accounts: [],
  sources: [],
  launched: {},
  menu: '',
  menuFor: null,
  peek: '',
  sprint: null,
  loading: false,
  query: '',
  source: '',
  f: emptyFilters(),
  ticket: null,
  commentQuery: '',
  commentCur: 0,
  openComments: new Set(),
  openReplies: new Set(),
  replyTo: null,
  replyDraft: '',
  replyError: '',
  people: {},
  allFields: false,
  avatars: {},
  images: {},
  newest: true,
  error: '',
  note: '',
  busy: '',
  thumbs: {},
  projects: {},
  mentions: {},
  chosen: [],
  filter: '',
  tab: 'sprint',
  events: [],
  seen: new Set(),
  evFilter: 'unread',
  peers: null,
  agentQuery: '',
  pageTab: 'events',
  links: null,
  editing: null,
}

const send = (type, extra = {}) => squadron.send({ ...extra, type, to: me })

let kept = ''
const snapshot = () => JSON.stringify({ source: state.source, f: state.f })
let placed = ''

function remember() {
  if (!PAGE && !state.project) return
  if (![PAGE ? 'inbox' : 'sprint', 'ticket'].includes(state.view)) return
  const now = JSON.stringify({ tab: PAGE ? state.pageTab : state.tab, filter: state.evFilter, ticket: state.view === 'ticket' && state.ticket ? { account: state.ticket.account, key: state.ticket.key } : null })
  if (now === placed) return
  placed = now
  send('place', { place: JSON.parse(now) })
}

function reopen(p = {}) {
  if (p.filter === 'all') state.evFilter = 'all'
  if (p.ticket?.key && state.accounts.some((a) => a.id === p.ticket.account)) openTicket(p.ticket.account, p.ticket.key)
}

function keep() {
  const now = snapshot()
  if (!state.project || now === kept) return
  kept = now
  send('filters', { filters: JSON.parse(now) })
}

function restore(saved = {}) {
  const empty = emptyFilters()
  const f = saved.f || {}
  const list = (v) => (Array.isArray(v) ? v.filter((x) => typeof x === 'string') : [])
  state.source = state.sources.some((s) => `${s.account}:${s.key}` === saved.source) ? saved.source : ''
  state.f = { mine: f.mine === true, people: list(f.people), hidden: Object.fromEntries(Object.keys(empty.hidden).map((k) => [k, list(f.hidden?.[k])])) }
  kept = snapshot()
}

function h(tag, props = {}, ...children) {
  const el = document.createElement(tag)
  for (const [k, v] of Object.entries(props)) {
    if (v === undefined || v === null || v === false) continue
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v)
    else if (k === 'class') el.className = v
    else if (k === 'style') el.style.cssText = v
    else if (k === 'checked' || k === 'value') el[k] = v
    else el.setAttribute(k, v === true ? '' : v)
  }
  for (const child of children.flat(Infinity)) if (child !== null && child !== undefined && child !== false) el.append(child instanceof Node ? child : String(child))
  return el
}

const initials = (name) =>
  (name || '?')
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

const RANK = { new: 0, indeterminate: 1, done: 2 }
const URGENCY = ['', '▼', '═', '▲']
const FACETS = [
  ['kind', T.kind],
  ['priority', T.priority],
  ['epic', T.epic],
]
const tone = (kind) => (/bug|anomal/i.test(kind) ? 'bug' : /stor|récit|recit/i.test(kind) ? 'story' : /epic|épopée|epopee/i.test(kind) ? 'epic' : 'task')
const toggle = (list, v) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v])
const inSource = (t, s) => t.account === s.account && t.key.startsWith(`${s.key}-`)

function avatar(name, mine) {
  return name ? h('span', { class: `who${mine ? ' mine' : ''}`, title: name }, initials(name)) : h('span', { class: 'who nobody', title: T.unassigned }, '?')
}

const columnOf = (t) => t.column || t.status

function rank(g) {
  const custom = state.order.indexOf(g.status)
  if (custom >= 0) return custom
  const jira = (state.sprint?.columns ?? []).indexOf(g.status)
  if (jira >= 0) return 1000 + jira
  return 2000 + (RANK[g.category] ?? 1)
}

function columnsOf(list, board = false) {
  const groups = board ? (state.sprint?.columns ?? []).map((status) => ({ status, category: '', tickets: [] })) : []
  for (const t of list) {
    const g = groups.find((g) => g.status === columnOf(t))
    if (g) g.tickets.push(t), (g.category ||= t.category)
    else groups.push({ status: columnOf(t), category: t.category, tickets: [t] })
  }
  return groups.sort((a, b) => rank(a) - rank(b))
}

function move(name, before) {
  const names = columnsOf(state.sprint?.tickets ?? [], true).map((g) => g.status)
  const next = names.filter((n) => n !== name)
  const at = before === null ? next.length : next.indexOf(before)
  next.splice(at < 0 ? next.length : at, 0, name)
  if (next.join('\n') === names.join('\n')) return
  state.order = next
  send('order', { order: next })
  render()
}

function drag(event, name) {
  if (event.button !== 0) return
  const box = event.currentTarget.closest('.columns')
  const sections = [...box.querySelectorAll(':scope > section')]
  const from = event.currentTarget.closest('section')
  const start = event.clientX
  let target = undefined
  const mark = (x) => {
    sections.forEach((s) => s.classList.remove('drop-before', 'drop-after'))
    const after = sections.find((s) => {
      const r = s.getBoundingClientRect()
      return x < r.left + r.width / 2
    })
    target = after ? after.getAttribute('aria-label') : null
    if (after) after.classList.add('drop-before')
    else sections.at(-1)?.classList.add('drop-after')
  }
  const moveHandler = (e) => {
    if (Math.abs(e.clientX - start) < 6 && target === undefined) return
    from.classList.add('dragging')
    mark(e.clientX)
  }
  const up = () => {
    removeEventListener('pointermove', moveHandler)
    removeEventListener('pointerup', up)
    from.classList.remove('dragging')
    sections.forEach((s) => s.classList.remove('drop-before', 'drop-after'))
    if (target !== undefined && target !== name) move(name, target)
  }
  addEventListener('pointermove', moveHandler)
  addEventListener('pointerup', up)
}

function dragCard(event, t) {
  if (event.button !== 0 || t.moving) return
  const li = event.currentTarget
  const [x, y] = [event.clientX, event.clientY]
  let ghost = null
  let target = null
  let offset = [0, 0]
  const moveHandler = (e) => {
    if (!ghost) {
      if (Math.hypot(e.clientX - x, e.clientY - y) < 6) return
      const r = li.getBoundingClientRect()
      offset = [x - r.left, y - r.top]
      ghost = li.cloneNode(true)
      ghost.classList.add('ghost')
      ghost.style.width = `${r.width}px`
      document.body.append(ghost)
      li.classList.add('dragging')
    }
    ghost.style.left = `${e.clientX - offset[0]}px`
    ghost.style.top = `${e.clientY - offset[1]}px`
    target?.classList.remove('drop-into')
    target = document.elementFromPoint(e.clientX, e.clientY)?.closest('.columns > section')
    const name = target?.getAttribute('aria-label')
    if (name === columnOf(t) || !(state.sprint?.columns ?? []).includes(name)) target = null
    target?.classList.add('drop-into')
  }
  const up = () => {
    removeEventListener('pointermove', moveHandler)
    removeEventListener('pointerup', up)
    if (!ghost) return
    ghost.remove()
    li.classList.remove('dragging')
    target?.classList.remove('drop-into')
    const eat = (e) => e.stopPropagation()
    addEventListener('click', eat, true)
    setTimeout(() => removeEventListener('click', eat, true))
    if (target) moveTicket(t, target.getAttribute('aria-label'))
  }
  addEventListener('pointermove', moveHandler)
  addEventListener('pointerup', up)
}

function moveTicket(t, column) {
  t.moving = { column: t.column, status: t.status, category: t.category }
  t.column = column
  state.error = ''
  send('move', { account: t.account, key: t.key, column })
  render()
}

const ticketOf = (msg) => state.sprint?.tickets.find((t) => t.account === msg.account && t.key === msg.key)

function loadSprint() {
  state.loading = true
  state.error = ''
  send('sprint')
  render()
}

function openTicket(account, key) {
  state.view = 'ticket'
  state.ticket = { account, key, loading: true }
  state.commentQuery = ''
  state.commentCur = 0
  state.openComments = new Set()
  state.openReplies = new Set()
  state.replyTo = null
  state.replyDraft = ''
  state.replyError = ''
  state.allFields = false
  state.error = ''
  state.note = ''
  state.busy = ''
  send('ticket', { account, key })
  render()
  scrollTo(0, 0)
}

function spinner(label, small) {
  return h('div', { class: small ? 'loading small' : 'loading' }, h('span', { class: 'spinner' }), label && h('span', {}, label))
}

function openSetup() {
  state.view = 'setup'
  state.chosen = state.sources.map((s) => ({ ...s }))
  state.filter = ''
  for (const a of state.accounts) if (!state.projects[a.id]) send('projects', { account: a.id })
  render()
}

function launch(t) {
  state.menu = ''
  state.peek = ''
  state.busy = `launch:${t.key}`
  state.error = ''
  state.note = state.view === 'ticket' ? T.launching : ''
  send('launch', { account: t.account, key: t.key, title: t.title })
  render()
}

squadron.on((msg) => {
  if (!msg || (msg.to !== me && msg.to !== '*')) return
  switch (msg.type) {
    case 'changed':
      return send('ready')
    case 'init':
      state.events = msg.events || []
      loadAvatars(state.events)
      if (msg.page) {
        const first = state.view === 'loading'
        state.accounts = msg.accounts
        state.view = state.view === 'ticket' ? 'ticket' : 'inbox'
        send('links')
        if (first) {
          if (msg.place?.tab === 'projects') state.pageTab = 'projects'
          reopen(msg.place)
        }
        break
      }
      state.project = msg.project
      state.agent = msg.agent || ''
      state.accounts = msg.accounts
      state.sources = msg.sources
      state.launched = msg.launched || {}
      state.layout = msg.view === 'board' ? 'board' : 'list'
      state.rail = msg.rail !== false
      state.order = msg.order || []
      state.projects = {}
      restore(msg.filters)
      if (!msg.accounts.length) state.view = 'noAccount'
      else if (!msg.sources.length) state.view = 'welcome'
      else {
        const p = msg.place || {}
        state.view = 'sprint'
        state.tab = p.tab === 'foryou' ? 'foryou' : 'sprint'
        loadSprint()
        reopen(p)
        return
      }
      break
    case 'sprint':
      state.sprint = msg
      state.loading = false
      break
    case 'moved': {
      const t = ticketOf(msg)
      if (t) Object.assign(t, { column: msg.column, status: msg.status, category: msg.category, moving: null })
      break
    }
    case 'transitions':
      if (state.menu !== `status:${msg.account}:${msg.key}`) return
      state.transitions = msg.transitions || []
      return floating()
    case 'transitioned': {
      state.busy = ''
      const t = ticketOf(msg.ticket)
      if (t) Object.assign(t, { status: msg.ticket.status, category: msg.ticket.category })
      if (state.sprint) send('sprint')
      if (state.view === 'ticket' && state.ticket?.key === msg.ticket.key) state.ticket = { ...msg.ticket, folder: msg.ticket.folder ?? state.ticket.folder }
      break
    }
    case 'replied':
      state.busy = ''
      if (state.view !== 'ticket' || state.ticket?.key !== msg.ticket.key) return render()
      state.replyTo = null
      state.replyDraft = ''
        // falls through
    case 'ticket':
      state.ticket = msg.ticket
      for (const f of msg.ticket.attachments) if (f.mime.startsWith('image/') && !state.thumbs[f.id]) send('thumb', { account: msg.ticket.account, id: f.id })
      for (const text of [msg.ticket.description, ...msg.ticket.comments.map((c) => c.body)])
        for (const line of (text || '').split('\n')) {
          const f = pictureOf(line)
          if (f && !(f.id in state.images)) {
            state.images[f.id] = ''
            send('image', { account: msg.ticket.account, id: f.id })
          }
        }
      for (const src of Object.values(msg.ticket.avatars || {}))
        if (!(src in state.avatars)) {
          state.avatars[src] = ''
          send('avatar', { src })
        }
      break
    case 'uploaded': {
      const el = document.querySelector(`.rte-up[data-ref="${msg.ref}"]`)
      if (!el) return
      const media = { type: 'media', attrs: { type: 'file', id: msg.media, collection: '', alt: msg.name } }
      el.dataset.adf = JSON.stringify(el.tagName === 'DIV' ? { type: 'mediaSingle', attrs: { layout: 'center' }, content: [media] } : { type: 'mediaInline', attrs: media.attrs })
      el.classList.remove('loading')
      el.closest('.rte')?.dispatchEvent(new Event('input'))
      return
    }
    case 'people':
      state.people[msg.project] = msg.people
      loadAvatars(msg.people)
      return
    case 'thumb':
      state.thumbs[msg.id] = msg.url
      break
    case 'avatar':
      state.avatars[msg.src] = msg.url
      break
    case 'image':
      state.images[msg.id] = msg.url
      break
    case 'opened':
    case 'launch':
      state.busy = ''
      if (msg.type === 'launch') state.note = ''
      break
    case 'launched':
      if (msg.project !== state.project) return
      state.launched = msg.launched || state.launched
      if (state.view === 'ticket' && state.ticket?.key === msg.key) state.note = T.launched(msg.agent)
      break
    case 'agents':
      state.launched = msg.launched || {}
      break
    case 'resumed':
    case 'read':
    case 'sent':
      return
    case 'events':
      state.events = msg.events || []
      loadAvatars(state.events)
      break
    case 'peers':
      state.peers = msg.agents || []
      return floating()
    case 'inserted':
    case 'briefed':
      state.busy = ''
      state.note = T.inserted
      break
    case 'projects':
      state.projects[msg.account] = msg.projects
      state.mentions = { ...state.mentions, ...msg.mentions }
      break
    case 'sources':
      return
    case 'links':
      state.links = msg.projects || []
      state.editing = null
      state.error = ''
      break
    case 'error':
      if (msg.for === 'thumb' || msg.for === 'avatar' || msg.for === 'image' || msg.for === 'people') return
      if (msg.for === 'upload') {
        const el = document.querySelector(`.rte-up[data-ref="${msg.ref}"]`)
        const rte = el?.closest('.rte')
        el?.remove()
        if (rte) state.replyDraft = rte.innerHTML
        state.replyError = msg.message
        return refreshThread(state.ticket, true)
      }
      if (msg.for === 'reply' || msg.for === 'describe') {
        state.busy = ''
        state.replyError = msg.message
        return refreshThread(state.ticket, true)
      }
      if (msg.for === 'sprint') {
        state.loading = false
        state.sprint = { tickets: [], sprints: [], errors: [msg.message] }
      } else if (msg.for === 'ticket') state.ticket = { ...state.ticket, loading: false, failed: true }
      if (msg.for === 'projects') state.projects[msg.account || ''] = []
      if (msg.for === 'transitions') closeMenu()
      if (msg.for === 'move') {
        const t = ticketOf(msg)
        if (t?.moving) Object.assign(t, t.moving, { moving: null })
      }
      state.busy = ''
      state.note = ''
      state.error = msg.for === 'sprint' ? '' : msg.message
      break
  }
  render()
})

const KINDS = ['assigned', 'mention', 'comment', 'status']

function loadAvatars(list) {
  for (const e of list) {
    if (!e.avatar || e.avatar in state.avatars) continue
    state.avatars[e.avatar] = ''
    send('avatar', { src: e.avatar })
  }
}

const ownEvents = () => (PAGE ? state.events : state.events.filter((e) => e.folder === state.project))
const unreadCount = () => ownEvents().filter((e) => e.unread).length
const shownEvents = () => ownEvents().filter((e) => state.evFilter !== 'unread' || e.unread || state.seen.has(e.id))

function markRead(list, unread = false) {
  const ids = list.filter((e) => e.unread !== unread).map((e) => e.id)
  if (!ids.length) return
  for (const e of list) {
    e.unread = unread
    state.seen.add(e.id)
  }
  send('read', { ids, unread })
}

function openEvent(e) {
  markRead(state.events.filter((x) => x.unread && x.account === e.account && x.key === e.key))
  openTicket(e.account, e.key)
}

function grouped(list) {
  const out = []
  for (const e of list) {
    const prev = out.at(-1)
    if (prev && prev.who === e.who && prev.key === e.key && prev.account === e.account && prev.last - e.at < 600000) {
      prev.list.push(e)
      prev.unread ||= e.unread
      prev.last = e.at
    } else out.push({ ...e, list: [e], last: e.at })
  }
  return out
}

function dayOf(at) {
  const days = Math.round((new Date().setHours(0, 0, 0, 0) - new Date(at).setHours(0, 0, 0, 0)) / 864e5)
  return days <= 0 ? T.today : days === 1 ? T.yesterday : T.earlier
}

const site = (u) => {
  try {
    return `${new URL(u).hostname}/…`
  } catch {
    return u
  }
}

function chips(said, names) {
  const text = said.replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)?/g, (_, label, url) => (label === url || label.startsWith('http') ? site(url) : label))
  if (!names?.length) return text
  const re = new RegExp(`(@(?:${[...names].sort((a, b) => b.length - a.length).map(escapeRe).join('|')}))`)
  return text.split(re).map((part, i) => (i % 2 ? h('span', { class: 'at' }, part) : part))
}

function eventRow(g) {
  const stop = (fn) => (ev) => (ev.stopPropagation(), fn())
  const kinds = KINDS.filter((k) => g.list.some((e) => e.kind === k))
  const said = g.list.find((e) => e.kind !== 'status' && e.text)
  const status = g.list.find((e) => e.kind === 'status')?.text
  const src = state.avatars[g.avatar]
  return h(
    'div',
    { class: `ev${g.unread ? ' unread' : ''}`, role: 'button', tabindex: '0', onclick: () => openEvent(g), onkeydown: (k) => k.key === 'Enter' && openEvent(g) },
    h('span', { class: 'evdot' }),
    h('span', { class: 'who md', title: g.who }, src ? h('img', { src, alt: '' }) : initials(g.who)),
    h(
      'div',
      { class: 'what' },
      h('div', { class: 'l1' }, h('b', {}, g.who), kinds.map((k) => h('span', { class: `lz ${k}` }, T.lz[k])), status && h('span', { class: 'st' }, status)),
      h('div', { class: 'l2' }, h('span', { class: 'jk' }, g.key), h('span', { class: 'title' }, g.title), PAGE && g.project && h('span', { class: 'pj' }, g.project)),
      said && h('div', { class: 'bubble' }, h('div', { class: 'cl' }, chips(said.text, said.mentions))),
    ),
    h('span', { class: 'when' }, ago(g.at)),
    h(
      'span',
      { class: 'acts' },
      g.unread
        ? h('button', { class: 'icon', title: T.markRead, 'aria-label': T.markRead, onclick: stop(() => (markRead(g.list), render())) }, '✓')
        : h('button', { class: 'icon', title: T.markUnread, 'aria-label': T.markUnread, onclick: stop(() => (markRead(g.list, true), render())) }, '●'),
    ),
  )
}

function timeline() {
  const list = grouped(shownEvents())
  if (!list.length) return eventsEmpty()
  const days = new Map()
  for (const g of list) {
    const d = dayOf(g.at)
    if (!days.has(d)) days.set(d, [])
    days.get(d).push(g)
  }
  return [...days].map(([d, l]) => [h('h3', { class: 'day' }, d), l.map(eventRow)])
}

function eventTools() {
  const n = unreadCount()
  const events = state.pageTab === 'events'
  const seg = (value, ...label) => h('button', { 'aria-pressed': String(events && state.evFilter === value), onclick: () => ((state.evFilter = value), (state.pageTab = 'events'), render()) }, ...label)
  const loose = (state.links || []).filter((p) => !p.sources.length).length
  return h(
    'div',
    { class: 'tools' },
    h('span', { class: 'segments' }, seg('unread', T.unread, n > 0 && h('span', { class: 'ucount' }, n)), seg('all', T.recent)),
    h('span', { class: 'spacer' }),
    events && n > 0 && h('button', { class: 'reset', onclick: () => (markRead(ownEvents()), render()) }, T.markAll),
    PAGE && h('span', { class: 'segments' }, h('button', { 'aria-pressed': String(!events), onclick: () => ((state.pageTab = 'projects'), render()) }, T.projectsTab, loose > 0 && h('span', { class: 'ncount' }, loose))),
  )
}

function eventsEmpty() {
  const unread = state.evFilter === 'unread'
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  svg.setAttribute('width', '20')
  svg.setAttribute('height', '20')
  svg.setAttribute('viewBox', '0 0 24 24')
  svg.setAttribute('aria-hidden', 'true')
  svg.innerHTML = unread ? '<path d="M5 12.5l4.5 4.5L19 7.5"/>' : '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>'
  return h(
    'div',
    { class: 'calm' },
    h('span', { class: unread ? 'mark done' : 'mark' }, svg),
    h('p', { class: 'big' }, unread ? T.caughtUp : T.quiet),
    h('p', { class: 'sub' }, unread ? T.nothingNew : T.nothingYet),
    unread && h('button', { class: 'see', onclick: () => ((state.evFilter = 'all'), render()) }, T.seeRecent),
  )
}

function tabs() {
  const title = state.sprint?.sprints?.length ? state.sprint.sprints.join(' · ') : T.sprint
  const n = unreadCount()
  const tab = (value, ...label) => h('button', { 'aria-pressed': String(state.tab === value), onclick: () => ((state.tab = value), render()) }, ...label)
  return h('span', { class: 'segments tabs' }, tab('sprint', title), tab('foryou', T.forYou, n > 0 && h('span', { class: 'ucount' }, n)))
}

function forYouView() {
  return [h('div', { class: 'bar' }, tabs()), eventTools(), h('div', { class: 'body events' }, timeline())]
}

function inboxView() {
  if (state.pageTab === 'projects') return [eventTools(), linksView()]
  return [eventTools(), h('div', { class: 'body events' }, timeline())]
}

function bar(title, ...buttons) {
  return h('div', { class: 'bar' }, h('h2', {}, title), ...buttons)
}

function logo() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  svg.setAttribute('width', '22')
  svg.setAttribute('height', '22')
  svg.setAttribute('viewBox', '0 0 24 24')
  svg.setAttribute('aria-hidden', 'true')
  svg.setAttribute('class', 'logo')
  svg.innerHTML =
    '<path d="M11.571 11.513H0a5.218 5.218 0 0 0 5.232 5.215h2.13v2.057A5.215 5.215 0 0 0 12.575 24V12.518a1.005 1.005 0 0 0-1.005-1.005zm5.723-5.756H5.736a5.215 5.215 0 0 0 5.215 5.214h2.129v2.058a5.218 5.218 0 0 0 5.215 5.214V6.758a1.001 1.001 0 0 0-1.001-1.001zM23.013 0H11.455a5.215 5.215 0 0 0 5.215 5.215h2.129v2.057A5.215 5.215 0 0 0 24 12.483V1.005A1.001 1.001 0 0 0 23.013 0Z"/>'
  return svg
}

function welcome() {
  const name = state.project.replace(/\/+$/, '').split('/').pop()
  return [
    bar('Jira'),
    h(
      'div',
      { class: 'body' },
      h('div', { class: 'calm' }, h('span', { class: 'mark done' }, logo()), h('p', { class: 'big' }, T.notLinked(name)), h('p', { class: 'sub' }, T.notLinkedHint), h('button', { class: 'primary go', onclick: openSetup }, T.settings), state.error && h('p', { class: 'bad' }, state.error)),
    ),
  ]
}

function editLinks(p) {
  state.editing = p.folder
  state.chosen = p.sources.map((s) => ({ ...s }))
  state.filter = ''
  state.mentions = {}
  state.error = ''
  for (const a of state.accounts) send('projects', { account: a.id, folder: p.folder })
  render()
}

function linkRow(p) {
  const editing = state.editing === p.folder
  const color = /^#[0-9a-f]{6}$/i.test(p.color || '') ? p.color : ''
  const head = h(
    'div',
    { class: 'phead' },
    h('span', { class: 'pdot', style: color && `background:${color}` }),
    h('span', { class: 'pname' }, p.name),
    p.sources.length ? h('span', { class: 'links' }, p.sources.map((s) => h('span', { class: 'jchip' }, h('b', {}, s.key), s.name))) : h('span', { class: 'unlinked' }, T.notLinkedShort),
    !editing && h('button', { class: p.sources.length ? 'ghost' : '', onclick: () => editLinks(p) }, p.sources.length ? T.edit : T.link),
  )
  if (!editing) return h('div', { class: 'prow' }, head)
  return h(
    'div',
    { class: 'prow' },
    head,
    h(
      'div',
      { class: 'inner' },
      h('div', { class: 'tools' }, filterInput('.inner .tools input')),
      pickers(),
      h('div', { class: 'end' }, h('button', { class: 'ghost', onclick: () => ((state.editing = null), render()) }, T.cancel), h('button', { class: 'primary', onclick: () => send('sources', { folder: p.folder, sources: state.chosen }) }, T.save)),
    ),
  )
}

function linksView() {
  if (!state.links) return h('div', { class: 'body' }, spinner())
  const sorted = [...state.links].sort((a, b) => (a.sources.length > 0) - (b.sources.length > 0))
  return h('div', { class: 'body' }, h('p', { class: 'note' }, T.projectsHint), state.error && h('p', { class: 'bad' }, state.error), sorted.length ? h('div', { class: 'plist' }, sorted.map(linkRow)) : h('p', { class: 'empty' }, T.noTabs))
}

function noAccount() {
  return [bar('Jira'), h('div', { class: 'body' }, h('p', { class: 'note' }, T.noAccount))]
}

function scope() {
  const source = state.sources.find((s) => `${s.account}:${s.key}` === state.source)
  const all = state.sprint?.tickets ?? []
  return source ? all.filter((t) => inSource(t, source)) : all
}

const sourceId = (s) => `${s.account}:${s.key}`
const sourceName = (s) => `${s.key} · ${s.name || s.key}`
const isDenied = (s) => (state.sprint?.denied ?? []).includes(sourceId(s))
const blocked = () => state.sources.filter((s) => isDenied(s) && (!state.source || state.source === sourceId(s)))

function notices(pad) {
  if (!scope().length) return []
  return blocked().map((s) =>
    h('div', { class: `notice${pad ? ' pad' : ''}` }, h('span', { class: 'mark', 'aria-hidden': 'true' }), h('span', {}, T.cannotSee(h('b', {}, sourceName(s)))), h('button', { class: 'reset', onclick: () => ((state.source = sourceId(s)), (state.f = emptyFilters()), render()) }, T.details)),
  )
}

function deniedCards() {
  if (scope().length) return []
  return blocked().map((s) => h('div', { class: 'denied' }, h('h4', {}, T.deniedTitle(sourceName(s))), h('p', {}, T.deniedText), h('button', { class: 'primary', onclick: openSetup }, T.settings)))
}

function everyone(list) {
  const names = [...new Set(list.map((t) => t.assignee).filter(Boolean))].sort()
  return [...names, ...(list.some((t) => !t.assignee) ? [''] : [])]
}

function visible() {
  const q = state.query.trim().toLowerCase()
  const f = state.f
  return scope().filter(
    (t) =>
      (!f.mine || t.mine) &&
      (!f.people.length || f.people.includes(t.assignee || '')) &&
      !f.hidden.status.includes(columnOf(t)) &&
      FACETS.every(([k]) => !f.hidden[k].includes(t[k])) &&
      (!q || `${t.key} ${t.title}`.toLowerCase().includes(q)),
  )
}

const filtered = () => {
  const f = state.f
  return f.mine || f.people.length || state.query.trim() || Object.values(f.hidden).some((l) => l.length)
}

function reset() {
  state.f = emptyFilters()
  state.query = ''
  render()
}

function ticketRow(t) {
  return h(
    'button',
    { class: 'row', onclick: () => openTicket(t.account, t.key), title: [t.kind, t.priority, t.epic].filter(Boolean).join(' · ') },
    h('span', { class: `urgency u${t.urgency}` }, URGENCY[t.urgency] || ''),
    h('span', { class: 'key' }, t.key),
    h('span', { class: 'title' }, t.title),
    avatar(t.assignee, t.mine),
  )
}

function list() {
  const box = h('div', { class: 'body', id: 'list' })
  if (state.loading && !state.sprint) return skeleton(box, false), box
  for (const e of state.sprint?.errors ?? []) box.append(h('p', { class: 'bad' }, e))
  if (state.error) box.append(h('p', { class: 'bad' }, state.error))
  const cards = deniedCards()
  if (cards.length) return box.append(...cards), box
  box.append(...notices())
  const shown = visible()
  if (!shown.length) box.append(h('p', { class: 'empty' }, state.sprint?.tickets.length ? T.noMatch : T.noSprint))
  for (const g of columnsOf(shown)) box.append(h('h3', {}, g.status, h('small', {}, g.tickets.length)), ...g.tickets.map(ticketRow))
  return box
}

function spark() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  svg.setAttribute('width', '13')
  svg.setAttribute('height', '13')
  svg.setAttribute('viewBox', '0 0 24 24')
  svg.setAttribute('aria-hidden', 'true')
  svg.innerHTML = '<path d="M12 3l2.4 5.6L20 11l-5.6 2.4L12 19l-2.4-5.6L4 11l5.6-2.4z"/>'
  return svg
}

const lang = fr ? 'fr' : 'en'
const UNITS = [
  ['day', 86400000],
  ['hour', 3600000],
  ['minute', 60000],
]

function span(ms) {
  const [unit, size] = UNITS.find(([, size]) => ms >= size) || UNITS.at(-1)
  return new Intl.NumberFormat(lang, { style: 'unit', unit, unitDisplay: 'short' }).format(Math.max(1, Math.floor(ms / size)))
}

function ago(at) {
  const ms = Date.now() - at
  const [unit, size] = UNITS.find(([, size]) => ms >= size) || ['second', 1000]
  return new Intl.RelativeTimeFormat(lang, { numeric: 'auto' }).format(-Math.floor(ms / size), unit)
}

const agentsOf = (key) => state.launched[key] || []
const stateOf = (a) => (a.archived ? 'archived' : a.status)
const labelOf = (a) => (a.archived ? T.archived : T.states[a.status] || a.status)
const detailOf = (a) => (a.archived ? '' : a.status === 'waiting' ? T.waitingFor[a.waiting] : a.status === 'working' && a.tool ? T.running(a.tool) : a.status === 'error' ? T.errors[a.error] : '') || ''
const dot = (a) => h('span', { class: `adot ${stateOf(a)}` })

function chevron() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  svg.setAttribute('width', '12')
  svg.setAttribute('height', '12')
  svg.setAttribute('viewBox', '0 0 24 24')
  svg.setAttribute('aria-hidden', 'true')
  svg.setAttribute('class', 'chevron')
  svg.innerHTML = '<path d="M6 9l6 6 6-6"/>'
  return svg
}

function external() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  svg.setAttribute('width', '14')
  svg.setAttribute('height', '14')
  svg.setAttribute('viewBox', '0 0 24 24')
  svg.setAttribute('aria-hidden', 'true')
  svg.innerHTML = '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
  return svg
}

function agentButton(t, where) {
  const busy = state.busy === `launch:${t.key}`
  const agents = agentsOf(t.key)
  const primary = where === 'ticket'
  const spin = busy && h('span', { class: 'spin' }, '↻')
  if (!agents.length) return primary ? h('button', { class: 'primary', disabled: !!state.busy, title: T.launchHint, onclick: () => launch(t) }, spin, busy ? ' ' : null, T.launch) : h('button', { class: 'action', disabled: !!state.busy, title: T.launchHint, onclick: () => launch(t) }, spin || spark(), T.launch)
  const id = `${where}:${t.account}:${t.key}`
  const open = (e) => {
    e.stopPropagation()
    state.peek = ''
    state.menu = state.menu === id ? '' : id
    state.menuFor = t
    if (state.menu) send('agents')
    floating()
  }
  return h('button', { class: `agentbtn ${primary ? 'primary' : 'action'}`, 'data-menu': id, 'aria-haspopup': 'menu', 'aria-expanded': String(state.menu === id), disabled: !!state.busy, title: T.agentHint, onclick: open }, spin || dot(agents[0]), T.agent, h('span', { class: 'n' }, agents.length), chevron())
}

function resume(a) {
  state.menu = ''
  state.peek = ''
  state.error = ''
  send('resume', { agent: a.id })
  floating()
}

const layer = document.body.appendChild(h('div', { id: 'layer' }))
const clamp = (v, lo, hi) => Math.max(lo, Math.min(v, hi))

function floating() {
  document.querySelectorAll('[data-menu]').forEach((b) => b.setAttribute('aria-expanded', String(b.dataset.menu === state.menu)))
  const anchor = state.menu && [...document.querySelectorAll('[data-menu]')].find((b) => b.dataset.menu === state.menu)
  const t = state.menuFor
  if (anchor && t && state.menu.startsWith('send:')) return sendMenu(anchor, t)
  if (anchor && t && state.menu.startsWith('status:')) return statusMenu(anchor, t)
  if (!anchor || !t || !agentsOf(t.key).length) {
    state.menu = ''
    state.peek = ''
    return layer.replaceChildren()
  }
  const agents = agentsOf(t.key)
  const menu = h(
    'div',
    { class: 'amenu', role: 'menu' },
    h('button', { class: 'aitem', role: 'menuitem', onclick: () => launch(t) }, spark(), T.launchNew),
    h('div', { class: 'asep' }),
    h('div', { class: 'ahead' }, T.resumeHead),
    agents.map((a) =>
      h(
        'button',
        { class: `aitem${a.archived ? ' old' : ''}`, role: 'menuitem', 'data-id': a.id, onmouseenter: (e) => peek(e.currentTarget, a), onmouseleave: unpeek, onfocus: (e) => peek(e.currentTarget, a), onblur: unpeek, onclick: () => resume(a) },
        dot(a),
        h('span', { class: 'what' }, h('span', { class: 'aname' }, a.name), h('small', {}, [labelOf(a), a.at ? ago(a.at) : ''].filter(Boolean).join(' · '))),
      ),
    ),
  )
  layer.replaceChildren(menu)
  const r = anchor.getBoundingClientRect()
  const m = menu.getBoundingClientRect()
  menu.style.left = `${clamp(r.left, 8, innerWidth - m.width - 8)}px`
  menu.style.top = `${r.bottom + 4 + m.height > innerHeight - 8 && r.top - 4 - m.height >= 8 ? r.top - 4 - m.height : r.bottom + 4}px`
  const hovered = state.peek && menu.querySelector(`[data-id="${CSS.escape(state.peek)}"]`)
  if (hovered) peek(hovered, agents.find((a) => a.id === state.peek))
}

function openSend(e, t) {
  e.stopPropagation()
  const id = `send:${t.account}:${t.key}`
  state.peek = ''
  state.menu = state.menu === id ? '' : id
  state.menuFor = t
  state.peers = null
  state.agentQuery = ''
  if (state.menu) send('peers', { account: t.account, key: t.key })
  floating()
}

function place(menu, anchor) {
  const r = anchor.getBoundingClientRect()
  const m = menu.getBoundingClientRect()
  menu.style.left = `${clamp(r.left, 8, innerWidth - m.width - 8)}px`
  menu.style.top = `${r.bottom + 4 + m.height > innerHeight - 8 && r.top - 4 - m.height >= 8 ? r.top - 4 - m.height : r.bottom + 4}px`
}

function statusButton(t) {
  const id = `status:${t.account}:${t.key}`
  const busy = state.busy === id
  const open = (e) => {
    e.stopPropagation()
    state.menu = state.menu === id ? '' : id
    state.menuFor = t
    state.transitions = null
    if (state.menu) send('transitions', { account: t.account, key: t.key })
    floating()
  }
  return h(
    'button',
    { class: 'stbtn', 'data-menu': id, 'aria-haspopup': 'menu', 'aria-expanded': String(state.menu === id), disabled: !!state.busy, title: T.changeStatus, onclick: open },
    busy && h('span', { class: 'spin' }, '↻'),
    h('span', { class: `status ${t.category}` }, t.status),
    chevron(),
  )
}

function statusMenu(anchor, t) {
  const move = (tr) => {
    state.menu = ''
    floating()
    if (!tr) return
    state.busy = `status:${t.account}:${t.key}`
    state.error = ''
    send('transition', { account: t.account, key: t.key, id: tr.id })
    render()
  }
  const others = (state.transitions || []).filter((tr) => tr.status !== t.status)
  const item = (status, category, current, onclick) =>
    h('button', { class: 'aitem', role: 'menuitem', 'aria-current': String(current), onclick }, h('span', { class: `status ${category}` }, status), current && h('span', { class: 'tick' }, '✓'))
  const menu = h(
    'div',
    { class: 'amenu smenu', role: 'menu' },
    h('div', { class: 'ahead' }, T.moveTo),
    item(t.status, t.category, true, () => move(null)),
    state.transitions === null ? h('p', { class: 'empty' }, h('span', { class: 'spin' }, '↻')) : others.length ? others.map((tr) => item(tr.status, tr.category, false, () => move(tr))) : h('p', { class: 'empty' }, T.noTransition),
  )
  layer.replaceChildren(menu)
  place(menu, anchor)
}

function sendMenu(anchor, t) {
  const had = document.activeElement?.closest?.('#layer') || !layer.querySelector('.amenu.send')
  const launched = new Set(agentsOf(t.key).map((a) => a.id))
  const peers = (state.peers || []).slice().sort((a, b) => launched.has(b.id) - launched.has(a.id) || b.since - a.since)
  const none = h('p', { class: 'empty', hidden: true }, T.noAgentMatch)
  const filter = () => {
    const q = state.agentQuery.trim().toLowerCase()
    let n = 0
    layer.querySelectorAll('.aitem[data-name]').forEach((b) => {
      const ok = !q || b.dataset.name.includes(q)
      b.hidden = !ok
      n += ok
    })
    none.hidden = n > 0
  }
  const go = (a) => {
    state.menu = ''
    state.busy = ''
    send('send', { agent: a.id, account: t.account, key: t.key })
    floating()
  }
  const input = h('input', { type: 'search', placeholder: T.searchAgent, value: state.agentQuery, spellcheck: 'false', oninput: (e) => ((state.agentQuery = e.target.value), filter()) })
  const menu = h(
    'div',
    { class: 'amenu send', role: 'menu' },
    input,
    state.agent && h('button', { class: 'aitem', role: 'menuitem', 'data-name': T.newAgent.toLowerCase(), onclick: () => launch(t) }, spark(), h('span', { class: 'what' }, h('span', { class: 'aname' }, T.newAgent), h('small', {}, T.newAgentHint))),
    state.peers === null
      ? spinner(null, true)
      : peers.map((a) =>
          h(
            'button',
            { class: 'aitem', role: 'menuitem', 'data-name': (a.name || '').toLowerCase(), onclick: () => go(a) },
            dot(a),
            h('span', { class: 'what' }, h('span', { class: 'aname' }, a.name || '…'), h('small', {}, [labelOf(a), launched.has(a.id) && T.fromTicket].filter(Boolean).join(' · '))),
          ),
        ),
    none,
    h('p', { class: 'afoot' }, T.openOnly),
  )
  layer.replaceChildren(menu)
  filter()
  place(menu, anchor)
  if (had) {
    input.focus()
    input.setSelectionRange(input.value.length, input.value.length)
  }
}

function peek(item, a) {
  if (!a) return
  state.peek = a.id
  layer.querySelectorAll('.aitem.hot').forEach((x) => x.classList.remove('hot'))
  item.classList.add('hot')
  const facts = [a.branch && [T.branch, h('span', { class: 'mono' }, a.branch)], a.at && [T.launchedAt, ago(a.at)]].filter(Boolean)
  const box = h(
    'div',
    { class: 'apeek' },
    h('p', { class: 'ptitle' }, a.name),
    h('div', { class: 'pstate' }, dot(a), labelOf(a), h('small', {}, [detailOf(a), a.since && T.forTime(span(Date.now() - a.since))].filter(Boolean).join(' · '))),
    facts.length > 0 && h('dl', { class: 'facts' }, facts.map(([k, v]) => [h('dt', {}, k), h('dd', {}, v)])),
    h('p', { class: 'phint' }, a.archived ? T.archiveHint : T.showHint),
  )
  layer.querySelector('.apeek')?.remove()
  layer.append(box)
  const m = layer.querySelector('.amenu').getBoundingClientRect()
  const r = item.getBoundingClientRect()
  const b = box.getBoundingClientRect()
  let left = m.right + 6
  let top = clamp(r.top - 4, 8, innerHeight - b.height - 8)
  if (left + b.width > innerWidth - 8) left = m.left - 6 - b.width
  if (left < 8) {
    left = clamp(m.left, 8, innerWidth - b.width - 8)
    top = m.bottom + 6 + b.height <= innerHeight - 8 ? m.bottom + 6 : Math.max(8, m.top - 6 - b.height)
  }
  box.style.left = `${left}px`
  box.style.top = `${top}px`
}

function unpeek() {
  state.peek = ''
  layer.querySelectorAll('.aitem.hot').forEach((x) => x.classList.remove('hot'))
  layer.querySelector('.apeek')?.remove()
}

function closeMenu() {
  if (!state.menu) return
  state.menu = ''
  floating()
}

addEventListener('click', (e) => {
  if (!e.target.closest('#layer')) closeMenu()
})
addEventListener('scroll', (e) => e.target.closest?.('#layer') || closeMenu(), true)
addEventListener('resize', closeMenu)

const bone = (width) => h('span', { class: 'bone', style: width ? `width:${width}%` : null })

function skeleton(box, board) {
  box.setAttribute('aria-busy', 'true')
  box.setAttribute('aria-label', T.loadingSprint)
  if (!board) {
    for (const n of [4, 3]) box.append(h('h3', {}, bone(18)), ...Array.from({ length: n }, (_, i) => h('div', { class: 'row' }, bone(10), bone(50 + ((i * 17) % 30)))))
    return
  }
  for (const n of [3, 5, 2, 4])
    box.append(
      h(
        'section',
        { class: 'skeleton' },
        h('h4', {}, bone(35)),
        h('ul', {}, Array.from({ length: n }, (_, i) => h('li', { class: 'card' }, bone(30), bone(90), bone(55 + ((i * 23) % 35))))),
      ),
    )
}

function card(t) {
  return h(
    'li',
    { class: `card${t.moving ? ' moving' : ''}`, 'aria-busy': t.moving ? 'true' : null, onpointerdown: (e) => dragCard(e, t) },
    h(
      'button',
      { class: 'open', title: t.title, onclick: () => openTicket(t.account, t.key) },
      h(
        'span',
        { class: 'meta' },
        h('span', { class: `kind ${tone(t.kind)}`, title: t.kind }, (t.kind[0] || '?').toUpperCase()),
        h('span', { class: 'key' }, t.key),
        t.urgency > 0 && h('span', { class: `urgency u${t.urgency}`, title: t.priority }, URGENCY[t.urgency]),
        t.epic && h('span', { class: 'epic' }, t.epic),
      ),
      h('span', { class: 'name' }, t.title),
    ),
    h(
      'span',
      { class: 'cfoot' },
      agentButton(t, 'card'),
      h('span', { class: 'assignee' }, avatar(t.assignee, t.mine)),
    ),
  )
}

function rail() {
  const all = state.sprint?.tickets ?? []
  const list = scope()
  const tally = (match) => list.filter(match).length
  const f = state.f
  const people = everyone(list)
  const listed = (n) => !f.people.length || f.people.includes(n)
  const check = (checked, onchange, ...label) => h('label', { class: 'opt' }, h('input', { type: 'checkbox', checked, onchange }), ...label)
  const section = (title, ...items) => h('section', {}, h('h3', {}, title), ...items)
  if (state.loading && !state.sprint)
    return h(
      'aside',
      { class: 'rail', 'aria-label': T.filters, 'aria-busy': 'true' },
      [2, 5, 4].map((n) => h('section', {}, h('h3', {}, bone(40)), Array.from({ length: n }, (_, i) => h('div', { class: 'opt' }, bone(0), bone(45 + ((i * 19) % 35)))))),
    )
  return h(
    'aside',
    { class: 'rail', 'aria-label': T.filters },
    state.sources.length > 1 &&
      section(
        T.project,
        h('button', { class: 'opt', 'aria-pressed': String(!state.source), onclick: () => ((state.source = ''), (state.f = emptyFilters()), render()) }, T.allProjects, h('small', {}, all.length)),
        state.sources.map((s) =>
          h(
            'button',
            { class: 'opt', 'aria-pressed': String(state.source === `${s.account}:${s.key}`), onclick: () => ((state.source = `${s.account}:${s.key}`), (state.f = emptyFilters()), render()) },
            h('span', { class: isDenied(s) ? 'label muted' : 'label' }, s.name || s.key),
            h('span', { class: 'tag' }, s.key),
            isDenied(s) ? h('span', { class: 'badge bad-tone' }, T.noAccess) : h('small', {}, all.filter((t) => inSource(t, s)).length),
          ),
        ),
      ),
    section(T.show, check(f.mine, (e) => ((f.mine = e.target.checked), render()), T.mineOnly, h('small', {}, tally((t) => t.mine)))),
    section(
      T.columns,
      columnsOf(list, true).map((c) => check(!f.hidden.status.includes(c.status), () => ((f.hidden.status = toggle(f.hidden.status, c.status)), render()), h('span', { class: `status ${c.category}` }, c.status), h('small', {}, c.tickets.length))),
    ),
    people.length > 0 &&
      section(
        T.assignee,
        people.map((n) =>
          check(
            listed(n),
            () => {
              const next = toggle(f.people.length ? f.people : people, n)
              f.people = next.length === people.length ? [] : next
              render()
            },
            avatar(n),
            h('span', { class: 'label' }, n || T.unassigned),
            h('small', {}, tally((t) => (t.assignee || '') === n)),
          ),
        ),
      ),
    FACETS.map(([k, title]) => {
      const values = [...new Set(list.map((t) => t[k]))]
      if (!values.length) return null
      return section(
        title,
        values.map((v) => {
          const u = list.find((t) => t.priority === v)?.urgency ?? 0
          return check(
            !f.hidden[k].includes(v),
            () => ((f.hidden[k] = toggle(f.hidden[k], v)), render()),
            k === 'kind' && h('span', { class: `kind ${tone(v)}` }, (v[0] || '?').toUpperCase()),
            k === 'priority' && u > 0 && h('span', { class: `urgency u${u}` }, URGENCY[u]),
            k === 'epic' && v ? h('span', { class: 'epic' }, v) : h('span', { class: 'label' }, v || (k === 'epic' ? T.noEpic : k === 'priority' ? T.noPriority : '—')),
            h('small', {}, tally((t) => t[k] === v)),
          )
        }),
      )
    }),
  )
}

function columns() {
  const box = h('div', { class: 'columns', id: 'list' })
  if (state.loading && !state.sprint) return skeleton(box, true), box
  const cards = deniedCards()
  if (cards.length) return (box.className = 'nothing'), box.append(...cards), box
  const shown = visible()
  if (!shown.length) {
    box.className = 'nothing'
    box.append(h('p', { class: 'empty' }, state.sprint?.tickets.length ? T.noMatch : T.noSprint), filtered() ? h('button', { onclick: reset }, T.reset) : '')
    return box
  }
  for (const c of columnsOf(shown, true).filter((c) => !state.f.hidden.status.includes(c.status)))
    box.append(
      h(
        'section',
        { 'aria-label': c.status },
        h('h4', { title: T.dragColumn, onpointerdown: (e) => drag(e, c.status) }, h('span', { class: `status ${c.category}` }, c.status), h('span', { class: 'count' }, c.tickets.length)),
        h('ul', {}, c.tickets.map(card)),
      ),
    )
  return box
}

function sprintView() {
  if (state.tab === 'foryou') return forYouView()
  const board = state.layout === 'board'
  const redraw = () => {
    document.getElementById('list').replaceWith(board ? columns() : list())
    const tally = document.getElementById('tally')
    if (tally) tally.replaceWith(count())
  }
  const search = h('input', {
    placeholder: T.search,
    value: state.query,
    spellcheck: 'false',
    oninput: (e) => {
      state.query = e.target.value
      redraw()
    },
  })
  const chip = (label, pressed, onclick) => h('button', { class: 'chip', 'aria-pressed': String(pressed), onclick }, label)
  const sources = state.sources.length > 1 ? state.sources.map((s) => chip(s.key, state.source === `${s.account}:${s.key}`, () => ((state.source = state.source === `${s.account}:${s.key}` ? '' : `${s.account}:${s.key}`), render()))) : []
  const count = () => {
    const total = scope().length
    if (state.loading && !state.sprint) return h('span', { class: 'tally', id: 'tally' })
    return h('span', { class: 'tally', id: 'tally' }, filtered() ? [`${T.shown(visible().length, total)} `, h('button', { class: 'reset', onclick: reset }, T.reset)] : T.count(total))
  }
  const layout = (value, label) => h('button', { 'aria-pressed': String(state.layout === value), onclick: () => ((state.layout = value), send('view', { view: value }), render()) }, label)
  return [
    h(
      'div',
      { class: 'bar' },
      tabs(),
      h('span', { class: 'segments', role: 'group', 'aria-label': T.view }, layout('list', T.list), layout('board', T.board)),
      h('button', { class: 'icon', title: T.refresh, 'aria-label': T.refresh, onclick: loadSprint }, h('span', { class: state.loading ? 'spin' : '' }, '↻')),
      h('button', { class: 'icon', title: T.settings, 'aria-label': T.settings, onclick: openSetup }, '⚙'),
    ),
    board
      ? h(
          'div',
          { class: 'split' },
          state.rail && rail(),
          h(
            'div',
            { class: 'main' },
            h(
              'div',
              { class: 'tools' },
              h(
                'button',
                { class: 'icon rail-toggle', title: state.rail ? T.hideFilters : T.showFilters, 'aria-label': state.rail ? T.hideFilters : T.showFilters, 'aria-pressed': String(state.rail), onclick: () => ((state.rail = !state.rail), send('rail', { on: state.rail }), render()) },
                h('span', { class: 'panes', 'aria-hidden': 'true' }),
                !state.rail && filtered() && h('span', { class: 'dot', 'aria-hidden': 'true' }),
              ),
              search,
              chip(T.mine, state.f.mine, () => ((state.f.mine = !state.f.mine), render())),
              h('span', { class: 'spacer' }),
              state.order.length > 0 && h('button', { class: 'reset', onclick: () => ((state.order = []), send('order', { order: [] }), render()) }, T.jiraOrder),
              count(),
            ),
            (state.sprint?.errors ?? []).map((e) => h('p', { class: 'bad pad' }, e)),
            state.error && h('p', { class: 'bad pad' }, state.error),
            notices(true),
            columns(),
          ),
        )
      : [h('div', { class: 'tools' }, search, chip(T.mine, state.f.mine, () => ((state.f.mine = !state.f.mine), render())), ...sources), list()],
  ]
}

function linkCard(account, l, relation = '') {
  return h(
    'button',
    { class: 'lcard', title: l.title, onclick: () => openTicket(account, l.key) },
    h('span', { class: 'lcard-top' }, relation && h('span', {}, relation), h('span', { class: 'key' }, l.key), l.status && h('span', { class: 'status' }, l.status)),
    h('span', { class: 'lcard-title' }, l.title),
  )
}

const foldEach = (s) =>
  s
    .split('')
    .map((ch) => ch.normalize('NFD')[0].toLowerCase()[0])
    .join('')
const parseAt = (s) => Date.parse((s || '').replace(/([+-]\d\d)(\d\d)$/, '$1:$2'))
const stamp = (s) => new Date(parseAt(s)).toLocaleString(lang, { dateStyle: 'medium', timeStyle: 'short' })
const when = (s) => (Date.now() - parseAt(s) < 30 * 86400000 ? ago(parseAt(s)) : new Date(parseAt(s)).toLocaleDateString(lang, { day: 'numeric', month: 'short', year: 'numeric' }))
const dateish = (v) => (/^\d{4}-\d\d-\d\dT\d\d:\d\d/.test(v) && !isNaN(parseAt(v)) ? stamp(v) : v)

function face(t, name, small) {
  const src = state.avatars[t.avatars?.[name]]
  return h('span', { class: `who${small ? ' sm' : ''}`, title: name }, src ? h('img', { src, alt: '' }) : initials(name))
}

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
let inlineFor = null
let inlineRe = null

function inlineSyntax() {
  const names = state.ticket?.mentions || []
  if (inlineFor === names) return inlineRe
  const at = [...names].sort((a, b) => b.length - a.length).map(escapeRe)
  inlineFor = names
  inlineRe = new RegExp(`(\\[[^\\]\\n]+\\]\\(https?:\\/\\/[^)\\s]+\\)|https?:\\/\\/[^\\s<>]*[^\\s<>.,;:!?'")\\]]|\\*\\*[^*]+\\*\\*|\`[^\`]+\`|~~[^~]+~~|(?<![\\w*])\\*(?=\\S)[^*\\n]+?\\*(?![\\w*])|(?<!\\w)_(?=\\S)[^_\\n]+?_(?!\\w)${at.length ? `|@(?:${at.join('|')})` : ''})`)
  return inlineRe
}

function inline(line) {
  return line.split(inlineSyntax()).map((part, i) => {
    if (i % 2 === 0) return part
    const link = part.match(/^\[(.+)\]\((https?:\/\/[^)\s]+)\)$/)
    if (link) return h('a', { href: link[2], title: link[2] }, inline(link[1]))
    if (part.startsWith('http')) return h('a', { href: part }, part)
    if (part.startsWith('**')) return h('strong', {}, inline(part.slice(2, -2)))
    if (part.startsWith('`')) return h('code', {}, part.slice(1, -1))
    if (part.startsWith('~~')) return h('s', {}, inline(part.slice(2, -2)))
    if (part.startsWith('*')) return h('strong', {}, inline(part.slice(1, -1).trim()))
    if (part.startsWith('_')) return h('em', {}, inline(part.slice(1, -1)))
    return h('span', { class: 'at' }, part)
  })
}

const pictureOf = (line) => {
  const name = line.trim().match(/^\[(.+)\]$/)?.[1]
  return name && state.ticket?.attachments?.find((f) => f.name === name && f.mime.startsWith('image/'))
}

function picture(f) {
  const src = state.images[f.id]
  const open = () => {
    state.busy = `open:${f.id}`
    send('open', { account: state.ticket.account, id: f.id, name: f.name })
  }
  return src ? h('img', { class: 'picture', src, alt: f.name, title: f.name, onclick: open }) : h('button', { class: 'picture-wait', onclick: open }, f.name)
}

function withFiles(line) {
  return line.split(/(\[[^\]\n]+\])/).map((part) => {
    const f = part.startsWith('[') && state.ticket?.attachments?.find((a) => `[${a.name}]` === part)
    if (!f) return part && inline(part)
    return h(
      'button',
      { class: 'fchip', title: f.name, onclick: () => ((state.busy = `open:${f.id}`), send('open', { account: state.ticket.account, id: f.id, name: f.name })) },
      h('span', { class: 'ext' }, (f.name.split('.').pop() || '').slice(0, 4)),
      h('span', { class: 'nm' }, f.name),
      h('span', { class: 'sz' }, `${Math.max(1, Math.round(f.size / 1024))} KB`),
    )
  })
}

const FENCE = /^\s*```/
const HEADING = /^#{1,6}\s+(.*)$/
const RULE = /^\s*(-{3,}|\*{3,}|_{3,})\s*$/
const QUOTE = /^\s*>/
const ROW = /^\s*\|.*\|\s*$/
const ITEM = /^(\s*)([-*+]|\d+[.)])\s+(.*)$/
const opens = (l) => FENCE.test(l) || HEADING.test(l) || RULE.test(l) || QUOTE.test(l) || ROW.test(l) || ITEM.test(l)

function cells(row) {
  return row
    .trim()
    .slice(1, -1)
    .split(/(?<!\\)\|/)
    .map((c) => inline(c.trim().replace(/\\\|/g, '|')))
}

function table(rows) {
  const head = rows.length > 1 && /^\s*\|(\s*:?-+:?\s*\|)+\s*$/.test(rows[1])
  return h(
    'div',
    { class: 'table' },
    h('table', {}, head && h('thead', {}, h('tr', {}, cells(rows[0]).map((c) => h('th', {}, c)))), h('tbody', {}, rows.slice(head ? 2 : 0).map((r) => h('tr', {}, cells(r).map((c) => h('td', {}, c)))))),
  )
}

function list(lines, i, out) {
  const first = lines[i].match(ITEM)
  const base = first[1].length
  const ordered = /\d/.test(first[2])
  const items = []
  while (i < lines.length) {
    const m = lines[i].match(ITEM)
    if (!m || m[1].length !== base || /\d/.test(m[2]) !== ordered) break
    const width = m[0].length - m[3].length
    const body = [m[3]]
    for (i++; i < lines.length && lines[i].trim() && lines[i].match(/^\s*/)[0].length > base; i++) body.push(lines[i].slice(Math.min(width, lines[i].match(/^\s*/)[0].length)))
    const task = body[0].match(/^\[([ xX])\]\s+(.*)$/)
    if (task) body[0] = task[2]
    items.push(h('li', { class: task ? 'task' : null }, task && h('input', { type: 'checkbox', disabled: true, checked: task[1] !== ' ' }), blocks(body)))
  }
  out.push(h(ordered ? 'ol' : 'ul', { start: ordered && parseInt(first[2], 10) !== 1 ? parseInt(first[2], 10) : null }, items))
  return i
}

function blocks(lines) {
  const out = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    if (!line.trim()) {
      i++
    } else if (FENCE.test(line)) {
      const end = lines.findIndex((l, j) => j > i && /^\s*```\s*$/.test(l))
      const stop = end < 0 ? lines.length : end
      out.push(h('pre', {}, h('code', {}, lines.slice(i + 1, stop).join('\n'))))
      i = stop + 1
    } else if (HEADING.test(line)) {
      out.push(h('p', { class: 'heading' }, inline(line.match(HEADING)[1])))
      i++
    } else if (RULE.test(line)) {
      out.push(h('hr'))
      i++
    } else if (QUOTE.test(line)) {
      const quoted = []
      while (i < lines.length && QUOTE.test(lines[i])) quoted.push(lines[i++].replace(/^\s*> ?/, ''))
      out.push(h('blockquote', {}, blocks(quoted)))
    } else if (ROW.test(line)) {
      const rows = []
      while (i < lines.length && ROW.test(lines[i])) rows.push(lines[i++])
      out.push(table(rows))
    } else if (ITEM.test(line)) {
      i = list(lines, i, out)
    } else {
      const para = [lines[i++]]
      while (i < lines.length && lines[i].trim() && !opens(lines[i])) para.push(lines[i++])
      out.push(
        h(
          'p',
          {},
          para.map((l, j) => {
            const f = pictureOf(l)
            return [j && !f ? h('br') : null, f ? picture(f) : withFiles(l.trimEnd())]
          }),
        ),
      )
    }
  }
  return out
}

function rich(text) {
  return h('div', { class: 'rich' }, blocks(text.split('\n')))
}

function mark(root, q) {
  const fq = foldEach(q)
  if (!fq) return
  for (const zone of root.querySelectorAll('.rich, .by')) {
    const walker = document.createTreeWalker(zone, NodeFilter.SHOW_TEXT)
    const nodes = []
    while (walker.nextNode()) nodes.push(walker.currentNode)
    for (const node of nodes) {
      const text = node.data
      const f = foldEach(text)
      let i = f.indexOf(fq)
      if (i < 0) continue
      const parts = []
      let last = 0
      for (; i >= 0; i = f.indexOf(fq, last)) {
        parts.push(text.slice(last, i), h('mark', {}, text.slice(i, i + fq.length)))
        last = i + fq.length
      }
      node.replaceWith(...parts, text.slice(last))
    }
  }
}

function write(t, to, draft) {
  state.replyTo = to
  state.replyDraft = draft
  state.replyError = ''
  const project = t.key.split('-')[0]
  if (!(project in state.people)) {
    state.people[project] = null
    send('people', { account: t.account, key: t.key })
  }
  refreshThread(t, true)
}

function descSection(t) {
  const editing = state.replyTo === 'description'
  return h(
    'section',
    { id: 'desc' },
    h(
      'h3',
      {},
      T.description,
      !editing &&
        h(
          'button',
          { class: 'icon edit', title: T.editDescription, 'aria-label': T.editDescription, disabled: !!state.busy, onclick: () => write(t, 'description', adfHtml(t.body)) },
          svg('<path d="M10.5 2.5l3 3-8 8h-3v-3z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>'),
        ),
    ),
    editing
      ? editorBox(t, { placeholder: T.description, label: T.save, allowEmpty: true, submit: (body) => send('describe', { account: t.account, key: t.key, body }) })
      : t.description
        ? rich(t.description)
        : h('p', { class: 'faint' }, T.noDescription),
  )
}

function thread(t) {
  const q = foldEach(state.commentQuery.trim())
  const has = (c) => !!q && foldEach(`${c.author}\n${c.body}`).includes(q)
  const below = (c) => t.comments.filter((r) => r.parent === c.id).flatMap((r) => [r, ...below(r)])
  const latest = (c) => [c, ...below(c)].reduce((a, x) => (x.created > a ? x.created : a), '')
  const byId = Object.fromEntries(t.comments.map((c) => [c.id, c]))
  const roots = t.comments.filter((c) => !c.parent)
  const shown = (q ? roots.filter((c) => has(c) || below(c).some(has)) : roots).sort((a, b) => latest(a).localeCompare(latest(b)))
  if (state.newest) shown.reverse()
  const flip = (set, id) => () => {
    set.has(id) ? set.delete(id) : set.add(id)
    refreshThread(t)
  }
  const rootOf = (c) => (c.parent && byId[c.parent] ? rootOf(byId[c.parent]) : c)
  const target = state.replyTo && byId[state.replyTo]
  const aim = (c) => () => write(t, c.id, '')
  const box = (root) => {
    const flat = target.body.replace(/\s+/g, ' ')
    return editorBox(t, {
      placeholder: `${T.replyTo(target.author || '?')}…`,
      quote: target.id !== root.id && h('div', { class: 'cmt-quote', title: flat }, h('b', {}, `↳ ${target.author}`), ' ', flat.slice(0, 160)),
      label: T.reply,
      submit: (body) => send('reply', { account: t.account, key: t.key, parent: rootOf(target).id, body }),
    })
  }
  const head = (c, small) =>
    h(
      'header',
      { class: 'cmt-head' },
      face(t, c.author || '?', small),
      h('strong', { class: 'by' }, c.author || '?'),
      h('span', { class: 'when', title: stamp(c.created) }, when(c.created)),
      h('button', { class: 'icon reply', title: T.replyTo(c.author || '?'), 'aria-label': T.replyTo(c.author || '?'), onclick: aim(c) }, '↩'),
    )
  const text = (c) => {
    const long = c.body.length > 520 || c.body.split('\n').length > 8
    const open = state.openComments.has(c.id) || has(c)
    return [h('div', { class: `cmt-text${long && !open ? ' clamp' : ''}` }, rich(c.body)), long && !has(c) && h('button', { class: 'cmt-more', onclick: flip(state.openComments, c.id) }, open ? T.showLess : T.showMore)]
  }
  const reply = (root, r) => {
    const to = r.parent !== root.id && byId[r.parent]
    const flat = to && to.body.replace(/\s+/g, ' ')
    return h('div', { class: 'cmt-reply' }, head(r, true), to && h('div', { class: 'cmt-quote', title: flat }, h('b', {}, `↳ ${to.author}`), ' ', flat.slice(0, 160)), text(r))
  }
  const card = (c) => {
    const replies = below(c).sort((a, b) => a.created.localeCompare(b.created))
    const middle = replies.slice(1, -2)
    const folded = replies.length > 4 && !state.openReplies.has(c.id) && !middle.some(has)
    const here = target && rootOf(target).id === c.id && box(c)
    return h(
      'article',
      { class: 'cmt' },
      head(c),
      text(c),
      !replies.length && here,
      replies.length > 0 &&
        h(
          'div',
          { class: 'cmt-replies' },
          h('div', { class: 'cmt-count' }, T.replies(replies.length), replies.length > 4 && !folded && !q && h('button', { onclick: flip(state.openReplies, c.id) }, T.fold)),
          folded
            ? [
                reply(c, replies[0]),
                h('button', { class: 'cmt-gap', onclick: flip(state.openReplies, c.id) }, h('span', { class: 'cmt-stack' }, [...new Set(middle.map((r) => r.author || '?'))].map((n) => face(t, n, true))), T.moreReplies(middle.length)),
                replies.slice(-2).map((r) => reply(c, r)),
              ]
            : replies.map((r) => reply(c, r)),
          here,
        ),
    )
  }
  const el = h(
    'div',
    { class: 'thread', id: 'thread' },
    state.replyTo === 'new'
      ? editorBox(t, { placeholder: T.addComment, label: T.sendComment, submit: (body) => send('reply', { account: t.account, key: t.key, parent: '', body }) })
      : h('button', { class: 'cmt-new', disabled: !!state.busy, onclick: () => write(t, 'new', '') }, T.addComment),
    !t.comments.length && h('p', { class: 'faint' }, T.noComment),
    q && !shown.length && h('p', { class: 'faint' }, T.noCommentMatch),
    shown.map(card),
    q && shown.length > 0 && shown.length < roots.length && h('p', { class: 'faint' }, T.hiddenThreads(roots.length - shown.length)),
  )
  mark(el, state.commentQuery.trim())
  return el
}

function focusMatch(scroll) {
  const marks = [...document.querySelectorAll('#thread mark')]
  state.commentCur = Math.min(state.commentCur, Math.max(0, marks.length - 1))
  marks.forEach((m, i) => m.classList.toggle('cur', i === state.commentCur))
  const hits = document.getElementById('hits')
  if (hits) hits.textContent = state.commentQuery.trim() ? `${marks.length ? state.commentCur + 1 : 0} / ${marks.length}` : ''
  for (const b of document.querySelectorAll('.find .icon')) b.disabled = !marks.length
  if (scroll) marks[state.commentCur]?.scrollIntoView({ block: 'center', behavior: 'smooth' })
}

const svg = (d) => {
  const el = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  el.setAttribute('viewBox', '0 0 16 16')
  el.innerHTML = d
  return el
}

const within = (sel) => {
  const n = getSelection().anchorNode
  return (n?.nodeType === 3 ? n.parentElement : n)?.closest?.(`.rte ${sel}`)
}

const blockTool = (tag) => () => document.execCommand('formatBlock', false, within(tag) ? 'p' : tag)

function codeTool() {
  const sel = getSelection()
  const r = sel.getRangeAt(0)
  const code = within('code')
  if (code && !within('pre')) {
    if (!r.collapsed) return code.replaceWith(...code.childNodes)
    const out = document.createTextNode('​')
    code.after(out)
    r.setStart(out, 1)
  } else {
    const el = h('code', {}, r.collapsed ? '​' : r.toString())
    r.deleteContents()
    r.insertNode(el)
    r.setStart(el.firstChild, el.firstChild.length)
  }
  r.collapse(true)
  sel.removeAllRanges()
  sel.addRange(r)
}

const BLOCK_MD = [
  [/^[-*+]\s$/, () => document.execCommand('insertUnorderedList')],
  [/^1[.)]\s$/, () => document.execCommand('insertOrderedList')],
  [/^>\s$/, () => document.execCommand('formatBlock', false, 'blockquote')],
  [/^```\s?$/, () => document.execCommand('formatBlock', false, 'pre')],
]

const INLINE_MD = [
  [/(?<!\*)\*\*([^*\s](?:[^*]*[^*\s])?)\*\*$/, 'b'],
  [/(?<![\w_])__([^_\s](?:[^_]*[^_\s])?)__$/, 'b'],
  [/(?<![\w*])\*([^*\s](?:[^*]*[^*\s])?)\*$/, 'i'],
  [/(?<![\w_])_([^_\s](?:[^_]*[^_\s])?)_$/, 'i'],
  [/(?<!~)~~([^~\s](?:[^~]*[^~\s])?)~~$/, 's'],
  [/(?<!`)`([^`\s](?:[^`]*[^`\s])?)`$/, 'code'],
]

function markdown(typed) {
  const sel = getSelection()
  const node = sel.anchorNode
  if (!typed || !sel.isCollapsed || node?.nodeType !== 3 || within('pre') || within('code')) return false
  const end = sel.anchorOffset
  const before = node.data.slice(0, end)
  const select = (from, to) => {
    const r = document.createRange()
    r.setStart(node, from)
    r.setEnd(node, to)
    sel.removeAllRanges()
    sel.addRange(r)
  }
  if (/\s/.test(typed)) {
    const hit = BLOCK_MD.find(([re]) => re.test(before))
    if (!hit || node.previousSibling || !/^(P|DIV)$/.test(node.parentElement.tagName)) return false
    select(0, end)
    document.execCommand('delete')
    hit[1]()
    return true
  }
  const hit = INLINE_MD.find(([re]) => re.test(before))
  if (!hit) return false
  const m = before.match(hit[0])
  const el = h(hit[1], {}, m[1])
  const out = document.createTextNode('\u200b')
  select(m.index, end)
  sel.getRangeAt(0).deleteContents()
  sel.getRangeAt(0).insertNode(el)
  el.after(out)
  sel.collapse(out, 1)
  return true
}

const TOOLS = [
  { id: 'bold', group: 1, icon: () => h('b', {}, 'B'), run: () => document.execCommand('bold'), on: () => document.queryCommandState('bold') },
  { id: 'italic', group: 1, icon: () => h('i', {}, 'I'), run: () => document.execCommand('italic'), on: () => document.queryCommandState('italic') },
  { id: 'strike', group: 1, icon: () => h('s', {}, 'S'), run: () => document.execCommand('strikeThrough'), on: () => document.queryCommandState('strikeThrough') },
  { id: 'code', group: 1, icon: () => svg('<path d="M6 4 2 8l4 4M10 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>'), run: codeTool, on: () => !!within('code') && !within('pre') },
  { id: 'link', group: 1, icon: () => svg('<path d="M7 9a2.5 2.5 0 0 0 3.5 0l2.5-2.5a2.5 2.5 0 0 0-3.5-3.5L8.8 3.7M9 7a2.5 2.5 0 0 0-3.5 0L3 9.5A2.5 2.5 0 0 0 6.5 13l.7-.7" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>'), run: (box) => box.link(), on: () => !!within('a') },
  { id: 'bullets', group: 2, icon: () => svg('<circle cx="3" cy="4" r="1.2" fill="currentColor"/><circle cx="3" cy="8" r="1.2" fill="currentColor"/><circle cx="3" cy="12" r="1.2" fill="currentColor"/><path d="M6.5 4H14M6.5 8H14M6.5 12H14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>'), run: () => document.execCommand('insertUnorderedList'), on: () => !!within('ul') },
  { id: 'numbers', group: 2, icon: () => svg('<text x="0.5" y="6" font-size="5.5" font-family="sans-serif" fill="currentColor">1</text><text x="0.5" y="13.5" font-size="5.5" font-family="sans-serif" fill="currentColor">2</text><path d="M6.5 4H14M6.5 8H14M6.5 12H14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>'), run: () => document.execCommand('insertOrderedList'), on: () => !!within('ol') },
  { id: 'quote', group: 3, icon: () => svg('<path d="M3 3v10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M7 5h7M7 8h7M7 11h5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>'), run: blockTool('blockquote'), on: () => !!within('blockquote') },
  { id: 'block', group: 3, icon: () => svg('<rect x="1.5" y="2.5" width="13" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M6 6 4.5 8 6 10M10 6l1.5 2L10 10" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>'), run: blockTool('pre'), on: () => !!within('pre') },
  { id: 'attach', group: 4, icon: () => svg('<path d="M13.5 7.5 8 13a3.5 3.5 0 0 1-5-5l5.8-5.8a2.3 2.3 0 0 1 3.3 3.3L6.4 11.2a1.2 1.2 0 0 1-1.7-1.7L10 4.2" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>'), run: (box) => box.choose(), on: () => false },
]

function syncTools() {
  for (const b of document.querySelectorAll('.rte-tool')) b.classList.toggle('on', !!TOOLS.find((t) => t.id === b.dataset.tool).on())
}

document.addEventListener('selectionchange', () => document.querySelector('.rte-tool') && syncTools())

function caretEnd(el) {
  el.focus()
  let n = el
  while (/^(P|UL|OL|LI|BLOCKQUOTE|PRE)$/.test(n.lastElementChild?.tagName)) n = n.lastElementChild
  const r = document.createRange()
  r.selectNodeContents(n)
  r.collapse(false)
  getSelection().removeAllRanges()
  getSelection().addRange(r)
}

const MARKS = { B: 'strong', STRONG: 'strong', I: 'em', EM: 'em', S: 'strike', STRIKE: 'strike', DEL: 'strike', U: 'underline', CODE: 'code' }
const URL_RE = /https?:\/\/[^\s<>]*[^\s<>.,;:!?'")\]]/g

function adfText(text, marks) {
  const node = (t, m) => (m.length ? { type: 'text', text: t, marks: m } : { type: 'text', text: t })
  if (marks.some((m) => m.type === 'link' || m.type === 'code')) return [node(text, marks)]
  const out = []
  let last = 0
  for (const m of text.matchAll(URL_RE)) {
    if (m.index > last) out.push(node(text.slice(last, m.index), marks))
    out.push(node(m[0], [...marks, { type: 'link', attrs: { href: m[0] } }]))
    last = m.index + m[0].length
  }
  if (last < text.length) out.push(node(text.slice(last), marks))
  return out
}

const MARK_TAGS = { strong: 'strong', em: 'em', strike: 's', underline: 'u', code: 'code' }

const adfPlain = (n) => [n.text, n.attrs?.text, n.attrs?.alt, ...(n.content || []).map(adfPlain)].filter(Boolean).join(n.content?.length > 1 ? ' ' : '')

function opaque(n, inline) {
  const media = n.type === 'media' ? n : n.content?.find((c) => c.type === 'media')
  const f = media && pictureOf(`[${media.attrs?.alt}]`)
  const shown = f && state.images[f.id] ? h('img', { src: state.images[f.id], alt: f.name }) : adfPlain(n) || n.type
  return h(inline ? 'span' : 'div', { class: 'rte-keep', contenteditable: 'false', title: T.kept, 'data-adf': JSON.stringify(n) }, shown)
}

function adfHtml(doc) {
  const plainMarks = (marks = []) => marks.every((m) => (m.type === 'link' ? /^https?:\/\//.test(m.attrs?.href || '') : MARK_TAGS[m.type])) && (!marks.some((m) => m.type === 'code') || marks.every((m) => m.type === 'code' || m.type === 'link'))
  const inline = (n) => {
    if (n.type === 'text' && plainMarks(n.marks)) return (n.marks || []).reduceRight((child, m) => (m.type === 'link' ? h('a', { href: m.attrs.href }, child) : h(MARK_TAGS[m.type], {}, child)), n.text)
    if (n.type === 'hardBreak') return h('br')
    if (n.type === 'mention') return h('span', { class: 'at', contenteditable: 'false', 'data-id': n.attrs?.id }, n.attrs?.text?.startsWith('@') ? n.attrs.text : `@${n.attrs?.text || ''}`)
    return opaque(n, true)
  }
  const block = (n) => {
    const content = n.content || []
    if (n.marks?.length) return opaque(n)
    if (n.type === 'paragraph') return h('p', {}, content.length ? content.map(inline) : h('br'))
    if (n.type === 'heading' && n.attrs?.level >= 1 && n.attrs.level <= 6) return h(`h${n.attrs.level}`, {}, content.map(inline))
    if (n.type === 'bulletList' || (n.type === 'orderedList' && (n.attrs?.order ?? 1) === 1))
      return h(n.type === 'bulletList' ? 'ul' : 'ol', {}, content.map((li) => (li.type === 'listItem' ? h('li', {}, (li.content || []).map(block)) : opaque(li))))
    if (n.type === 'blockquote') return h('blockquote', {}, content.map(block))
    if (n.type === 'codeBlock' && !n.attrs?.language) return h('pre', {}, content.map((c) => c.text || '').join(''))
    return opaque(n)
  }
  const out = h('div', {}, (doc?.content || []).map(block))
  return out.childNodes.length ? out.innerHTML : ''
}

function adfInline(n, marks = []) {
  if (n.nodeType === 1 && n.dataset.adf) return [JSON.parse(n.dataset.adf)]
  if (n.nodeType === 3) {
    const text = n.data.replace(/​/g, '').replace(/ /g, ' ')
    return text ? adfText(text, marks) : []
  }
  if (n.nodeType !== 1) return []
  if (n.dataset.id) return [{ type: 'mention', attrs: { id: n.dataset.id, text: n.textContent } }]
  if (n.tagName === 'BR') return [{ type: 'hardBreak' }]
  const mark = MARKS[n.tagName]
  let next = marks
  if (mark === 'code') next = [...marks.filter((m) => m.type === 'link'), { type: 'code' }]
  else if (mark && !marks.some((m) => m.type === mark || m.type === 'code')) next = [...marks, { type: mark }]
  const href = n.tagName === 'A' && n.getAttribute('href')
  if (href && /^https?:\/\//.test(href)) next = [...next.filter((m) => m.type !== 'link'), { type: 'link', attrs: { href } }]
  return [...n.childNodes].flatMap((c) => adfInline(c, next))
}

const plain = (n) => (n.nodeType === 3 ? n.data.replace(/​/g, '') : n.tagName === 'BR' ? '\n' : [...n.childNodes].map(plain).join('') + (/^(P|DIV)$/.test(n.tagName) ? '\n' : ''))

function adfBlocks(parent) {
  const out = []
  let run = []
  const flush = () => {
    while (run.length && run.at(-1).type === 'hardBreak') run.pop()
    while (run.length && run[0].type === 'hardBreak') run.shift()
    if (run.some((n) => n.type !== 'text' || n.text.trim())) out.push({ type: 'paragraph', content: run })
    run = []
  }
  for (const n of parent.childNodes) {
    if (n.nodeType === 1 && n.tagName === 'DIV' && n.dataset.adf) {
      flush()
      out.push(JSON.parse(n.dataset.adf))
      continue
    }
    if (n.nodeType !== 1 || !/^(P|DIV|UL|OL|LI|BLOCKQUOTE|PRE|H[1-6])$/.test(n.tagName)) {
      run.push(...adfInline(n))
      continue
    }
    flush()
    if (n.tagName === 'UL' || n.tagName === 'OL') {
      const items = [...n.children]
        .map((li) => adfBlocks(li))
        .filter((c) => c.length)
        .map((c) => ({ type: 'listItem', content: c[0].type === 'paragraph' || c[0].type === 'codeBlock' ? c : [{ type: 'paragraph', content: [] }, ...c] }))
      if (items.length) out.push({ type: n.tagName === 'UL' ? 'bulletList' : 'orderedList', content: items })
    } else if (n.tagName === 'BLOCKQUOTE') {
      const content = adfBlocks(n)
      if (content.length) out.push({ type: 'blockquote', content })
    } else if (n.tagName === 'PRE') {
      const text = plain(n).replace(/\n+$/, '')
      const prev = out.at(-1)
      if (prev?.type === 'codeBlock') prev.content[0].text += `\n${text}`
      else if (text.trim()) out.push({ type: 'codeBlock', content: [{ type: 'text', text }] })
    } else if (n.tagName === 'P') {
      const content = adfBlocks(n)
      out.push(...(content.length ? content : [{ type: 'paragraph', content: [] }]))
    } else if (/^H[1-6]$/.test(n.tagName)) {
      for (const b of adfBlocks(n)) out.push(b.type === 'paragraph' ? { type: 'heading', attrs: { level: Number(n.tagName[1]) }, content: b.content } : b)
    } else out.push(...adfBlocks(n))
  }
  flush()
  return out
}

function editorBox(t, { placeholder, quote, label, submit, allowEmpty }) {
  const project = t.key.split('-')[0]
  const sending = state.busy === 'reply'
  const editor = h('div', { class: 'rte', contenteditable: sending ? 'false' : 'true', role: 'textbox', 'aria-multiline': 'true', 'data-placeholder': placeholder })
  editor.innerHTML = state.replyDraft || '<p><br></p>'
  const filled = () => !!editor.textContent.replace(/​/g, '').trim() || !!editor.querySelector('[data-id], [data-adf], .rte-up')
  const pending = () => !!editor.querySelector('.rte-up.loading')
  const ready = () => !pending() && (allowEmpty || filled())
  const go = () => {
    const content = adfBlocks(editor)
    const empty = (b) => b?.type === 'paragraph' && !b.content.length
    while (empty(content[0])) content.shift()
    while (empty(content.at(-1))) content.pop()
    const body = { type: 'doc', version: 1, content }
    if ((!body.content.length && !allowEmpty) || state.busy || pending()) return
    state.busy = 'reply'
    state.replyError = ''
    submit(body)
    refreshThread(t)
  }
  const close = () => {
    state.replyTo = null
    state.replyDraft = ''
    state.replyError = ''
    refreshThread(t)
  }
  const changed = () => {
    state.replyDraft = editor.innerHTML
    editor.classList.toggle('blank', !filled())
    button.disabled = !ready()
    syncTools()
  }
  const attach = (files) => {
    const sel = getSelection()
    const r = sel.rangeCount && editor.contains(sel.getRangeAt(0).startContainer) ? sel.getRangeAt(0) : null
    for (const file of files) {
      if (file.size > 20 * 1024 * 1024) {
        state.replyError = T.tooBig(file.name)
        return refreshThread(t, true)
      }
      const ref = `up${Date.now()}${Math.random().toString(36).slice(2, 8)}`
      const x = h('button', { type: 'button', class: 'rte-up-x', title: T.remove, 'aria-label': T.remove }, '×')
      const image = /^image\/(png|jpe?g|gif|webp)$/.test(file.type)
      const el = image
        ? h('div', { class: 'rte-up rte-img loading', contenteditable: 'false', 'data-ref': ref }, h('img', { alt: file.name }), x)
        : h('span', { class: 'rte-up rte-file loading', contenteditable: 'false', 'data-ref': ref }, h('span', { class: 'ext' }, (file.name.split('.').pop() || '').slice(0, 4)), h('span', { class: 'nm' }, file.name), h('span', { class: 'sz' }, `${Math.max(1, Math.round(file.size / 1024))} KB`), x)
      if (image) {
        let b = r ? r.startContainer : editor.lastChild
        while (b && b.parentNode !== editor) b = b.parentNode
        if (b) b.after(el)
        else editor.append(el)
        if (!el.nextSibling) el.after(h('p', {}, h('br')))
      } else if (r) {
        const space = document.createTextNode(' ')
        r.insertNode(space)
        r.insertNode(el)
        r.setStartAfter(space)
        r.collapse(true)
      } else (editor.lastElementChild || editor).append(el, ' ')
      const reader = new FileReader()
      reader.onload = () => {
        const img = document.querySelector(`[data-ref="${ref}"] img`)
        if (img) img.src = reader.result
        changed()
        send('upload', { account: t.account, key: t.key, ref, name: file.name, mime: file.type, data: String(reader.result).split(',')[1] || '' })
      }
      reader.readAsDataURL(file)
    }
    changed()
  }
  const picker = h('input', { type: 'file', multiple: true, hidden: true, onchange: () => (attach([...picker.files]), (picker.value = '')) })
  const choose = () => picker.click()
  const list = h('div', { class: 'mention-list', role: 'listbox', hidden: true })
  let found = []
  let cur = 0
  let at = null
  const suggest = () => {
    const sel = getSelection()
    const r = sel.rangeCount && sel.isCollapsed && sel.getRangeAt(0)
    const node = r && r.startContainer.nodeType === 3 && editor.contains(r.startContainer) && !r.startContainer.parentElement.closest('code, pre') ? r.startContainer : null
    const before = node ? node.data.slice(0, r.startOffset) : ''
    const m = /(?:^|\s)@([^\s@]*(?: [^\s@]*)?)$/.exec(before)
    const q = m ? foldEach(m[1]) : null
    found = q === null ? [] : (state.people[project] || []).filter((p) => foldEach(p.name).split(/\s+/).some((w, i, all) => all.slice(i).join(' ').startsWith(q))).slice(0, 6)
    at = m ? { node, from: before.length - m[1].length - 1, to: r.startOffset } : null
    cur = Math.min(cur, Math.max(found.length - 1, 0))
    const opening = list.hidden && found.length
    list.hidden = !found.length
    list.replaceChildren(
      ...found.map((p, i) =>
        h(
          'button',
          { class: `mention-item${i === cur ? ' on' : ''}`, role: 'option', tabindex: '-1', onmousedown: (e) => (e.preventDefault(), pick(p)) },
          h('span', { class: 'who sm' }, state.avatars[p.avatar] ? h('img', { src: state.avatars[p.avatar], alt: '' }) : initials(p.name)),
          p.name,
        ),
      ),
    )
    if (opening) list.scrollIntoView({ block: 'nearest' })
  }
  const pick = (p) => {
    const r = document.createRange()
    r.setStart(at.node, at.from)
    r.setEnd(at.node, at.to)
    r.deleteContents()
    const space = document.createTextNode(' ')
    r.insertNode(space)
    r.insertNode(h('span', { class: 'at', contenteditable: 'false', 'data-id': p.id }, `@${p.name}`))
    r.setStartAfter(space)
    r.collapse(true)
    getSelection().removeAllRanges()
    getSelection().addRange(r)
    found = []
    list.hidden = true
    changed()
  }
  const run = (tool) => (e) => {
    e.preventDefault()
    if (sending) return
    if (getSelection().rangeCount === 0 || !editor.contains(getSelection().anchorNode)) caretEnd(editor)
    tool.run({ link, choose })
    changed()
  }
  let saved = null
  const url = h('input', {
    type: 'url',
    placeholder: 'https://',
    spellcheck: 'false',
    onblur: () => (linkRow.hidden = true),
    onkeydown: (e) => {
      if (e.key === 'Enter') (e.preventDefault(), setLink(url.value))
      if (e.key === 'Escape') (e.preventDefault(), e.stopPropagation(), restore())
    },
  })
  const unlink = h('button', { type: 'button', class: 'ghost', onmousedown: (e) => (e.preventDefault(), setLink('')) }, T.unlink)
  const linkRow = h('div', { class: 'rte-link', hidden: true }, url, unlink, h('button', { type: 'button', onmousedown: (e) => (e.preventDefault(), setLink(url.value)) }, T.apply))
  const restore = () => {
    editor.focus()
    getSelection().removeAllRanges()
    getSelection().addRange(saved)
  }
  function link() {
    if (sending) return
    if (getSelection().rangeCount === 0 || !editor.contains(getSelection().anchorNode)) caretEnd(editor)
    saved = getSelection().getRangeAt(0).cloneRange()
    const a = within('a')
    url.value = a ? a.getAttribute('href') : ''
    unlink.hidden = !a
    linkRow.hidden = false
    url.focus()
    url.select()
  }
  const setLink = (raw) => {
    raw = raw.trim()
    const href = raw && (/^https?:\/\//i.test(raw) ? raw : `https://${raw}`)
    restore()
    const a = within('a')
    if (a && href) a.setAttribute('href', href)
    else if (a) a.replaceWith(...a.childNodes)
    else if (href && !saved.collapsed) document.execCommand('createLink', false, href)
    else if (href) {
      const el = h('a', { href }, raw)
      const out = document.createTextNode('\u200b')
      saved.insertNode(el)
      el.after(out)
      getSelection().collapse(out, 1)
    }
    changed()
  }
  const tools = h(
    'div',
    { class: 'rte-tools', role: 'toolbar' },
    TOOLS.map((tool, i) => [
      i > 0 && TOOLS[i - 1].group !== tool.group && h('span', { class: 'rte-sep' }),
      h('button', { type: 'button', class: 'rte-tool', 'data-tool': tool.id, title: T.tools[tool.id], 'aria-label': T.tools[tool.id], tabindex: '-1', disabled: sending, onmousedown: run(tool) }, tool.icon()),
    ]),
  )
  Object.assign(editor, {
    oninput: (e) => (e.inputType === 'insertText' && markdown(e.data), changed(), suggest()),
    onfocus: () => document.execCommand('defaultParagraphSeparator', false, 'p'),
    onblur: () => (list.hidden = true),
    onmousedown: (e) => {
      const x = e.target.closest('.rte-up-x')
      if (!x || sending) return
      e.preventDefault()
      x.parentElement.remove()
      changed()
    },
    ondragover: (e) => {
      if (![...e.dataTransfer.types].includes('Files') || sending) return
      e.preventDefault()
      field.classList.add('drop')
    },
    ondragleave: () => field.classList.remove('drop'),
    ondrop: (e) => {
      field.classList.remove('drop')
      if (!e.dataTransfer.files.length || sending) return
      e.preventDefault()
      const r = document.caretRangeFromPoint?.(e.clientX, e.clientY)
      if (r && editor.contains(r.startContainer)) (getSelection().removeAllRanges(), getSelection().addRange(r))
      attach([...e.dataTransfer.files])
    },
    onpaste: (e) => {
      e.preventDefault()
      const stamp = new Date().toISOString().replace(/\D/g, '').replace(/^(\d{8})(\d{6}).*/, '$1-$2')
      const named = (f) => (/^image\/png$/.test(f.type) && /^image\.png$/i.test(f.name) ? new File([f], `image-${stamp}.png`, { type: f.type }) : f)
      if (e.clipboardData.files.length) return attach([...e.clipboardData.files].map(named))
      if (!e.clipboardData.types.length)
        return squadron.clipboard?.().then((img) => img && attach([new File([Uint8Array.from(atob(img.data), (c) => c.charCodeAt(0))], `image-${stamp}.png`, { type: img.mime })]))
      const text = e.clipboardData.getData('text/plain')
      if (/^https?:\/\/\S+$/.test(text.trim()) && !getSelection().isCollapsed) document.execCommand('createLink', false, text.trim())
      else document.execCommand('insertText', false, text)
    },
    onkeydown: (e) => {
      if (found.length && !list.hidden) {
        const step = { ArrowDown: 1, ArrowUp: -1 }[e.key]
        if (step) {
          e.preventDefault()
          cur = (cur + step + found.length) % found.length
          return suggest()
        }
        if ((e.key === 'Enter' && !e.ctrlKey && !e.metaKey) || e.key === 'Tab') {
          e.preventDefault()
          return pick(found[cur])
        }
        if (e.key === 'Escape') {
          e.preventDefault()
          list.hidden = true
          return
        }
      }
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault()
        go()
      }
      if (e.key === 'k' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault()
        link()
      }
      if (e.key === 'Enter' && !e.shiftKey && !e.ctrlKey && !e.metaKey) {
        const quote = within('blockquote')
        const out = quote && !quote.textContent.trim() && document.execCommand('formatBlock', false, 'p')
        if (out || markdown('\n')) {
          e.preventDefault()
          changed()
        }
      }
      if (e.key === 'Escape' && !sending) close()
    },
  })
  const field = h('div', { class: `rte-field${sending ? ' off' : ''}`, 'data-drop': T.dropHere }, tools, linkRow, editor, picker)
  const button = h('button', { class: 'primary', disabled: sending || !ready(), onclick: go }, sending && h('span', { class: 'spin' }, '↻'), label)
  editor.classList.toggle('blank', !filled())
  return h(
    'div',
    { class: 'cmt-box' },
    quote,
    field,
    list,
    state.replyError && h('p', { class: 'bad' }, state.replyError),
    h('div', { class: 'cmt-box-foot' }, h('span', { class: 'hint' }, T.attachHint), h('span', { class: 'faint mono' }, 'Ctrl+↵'), h('button', { class: 'ghost', disabled: sending, onclick: close }, T.cancel), button),
  )
}

function refreshThread(t, focus) {
  document.getElementById('desc')?.replaceWith(descSection(t))
  document.getElementById('thread')?.replaceWith(thread(t))
  focusMatch(false)
  const box = focus && document.querySelector('.cmt-box .rte')
  if (!box) return
  caretEnd(box)
  box.closest('.cmt-box').scrollIntoView({ block: 'nearest', behavior: 'smooth' })
}

function stepMatch(d) {
  const n = document.querySelectorAll('#thread mark').length
  if (!n) return
  state.commentCur = (state.commentCur + d + n) % n
  focusMatch(true)
}

function ticketView() {
  const t = state.ticket
  const back = h('button', { class: 'icon', title: T.back, 'aria-label': T.back, onclick: () => ((state.view = PAGE ? 'inbox' : 'sprint'), (state.error = ''), (state.note = ''), render()) }, '←')
  if (t.loading || t.failed) return [h('div', { class: 'bar' }, back, h('h2', {}, t.key)), h('div', { class: 'body' }, state.error ? h('p', { class: 'bad' }, state.error) : spinner(T.loadingTicket(t.key)))]
  const fact = (k, v, wide) => v && (!Array.isArray(v) || v.length) && h('div', { class: `fact${wide ? ' wide' : ''}` }, h('span', {}, k), h('div', {}, v))
  const who = (name) => [face(t, name, true), h('span', { class: 'ell', title: name }, name)]
  const extra = t.custom.map((f) => fact(f.name, dateish(f.value), true))
  const facts = [
    fact(T.status, statusButton(t), true),
    fact(T.assignee, t.assignee ? who(t.assignee) : T.unassigned),
    fact(T.reporter, t.reporter && who(t.reporter)),
    fact(T.priority, t.priority && [t.urgency > 0 && h('span', { class: `urgency u${t.urgency}` }, URGENCY[t.urgency]), h('span', { class: 'ell' }, t.priority)]),
    fact(T.kind, t.kind),
    fact(T.sprintField, t.sprint && h('span', { class: 'ell', title: t.sprint }, t.sprint)),
    fact(T.updated, t.updated && h('span', { title: stamp(t.updated) }, when(t.updated))),
    fact(T.parent, t.epic && h('span', { class: 'ell', title: t.epic.title }, h('span', { class: 'key' }, t.epic.key), ' ', t.epic.title), true),
    fact(T.labels, t.labels.join(', '), true),
    fact(T.components, t.components.join(', '), true),
    fact(T.versions, t.versions.join(', '), true),
    state.allFields && extra,
  ]
  const act = (kind) => {
    state.busy = kind
    state.note = kind === 'brief' ? T.briefing : ''
    state.error = ''
    send(kind, { account: t.account, key: t.key })
    render()
  }
  const search = h(
    'span',
    { class: 'find' },
    h('input', {
      type: 'search',
      placeholder: T.searchComments,
      value: state.commentQuery,
      oninput: (e) => {
        state.commentQuery = e.target.value
        state.commentCur = 0
        refreshThread(t)
      },
      onkeydown: (e) => {
        if (e.key !== 'Enter') return
        e.preventDefault()
        stepMatch(e.shiftKey ? -1 : 1)
      },
    }),
    h('span', { class: 'find-nav' }, h('span', { id: 'hits' }), h('button', { class: 'icon', title: T.prevMatch, 'aria-label': T.prevMatch, onclick: () => stepMatch(-1) }, '↑'), h('button', { class: 'icon', title: T.nextMatch, 'aria-label': T.nextMatch, onclick: () => stepMatch(1) }, '↓')),
  )
  const sort = (newest, label) => h('button', { 'aria-pressed': String(state.newest === newest), onclick: () => ((state.newest = newest), render()) }, label)
  const main = h(
    'div',
    { class: 'main' },
    descSection(t),
    t.attachments.length > 0 &&
      h(
        'section',
        {},
        h('h3', {}, T.files, h('small', {}, t.attachments.length)),
        h(
          'div',
          { class: 'files' },
          t.attachments.map((f) =>
            h(
              'button',
              {
                class: 'file',
                title: `${f.name} · ${Math.max(1, Math.round(f.size / 1024))} KB`,
                disabled: !!state.busy,
                onclick: () => {
                  state.busy = `open:${f.id}`
                  state.error = ''
                  send('open', { account: t.account, id: f.id, name: f.name })
                  render()
                },
              },
              h('div', { class: 'thumb', style: state.thumbs[f.id] ? `background-image:url("${state.thumbs[f.id]}")` : '' }, state.thumbs[f.id] ? '' : (f.name.split('.').pop() || '').slice(0, 4)),
              h('span', {}, state.busy === `open:${f.id}` ? T.opening : f.name),
            ),
          ),
        ),
      ),
    h(
      'section',
      {},
      h('h3', {}, T.comments, h('small', {}, t.comments.length)),
      t.comments.length > 0 && h('div', { class: 'tools flat' }, search, h('span', { class: 'segments' }, sort(true, T.newest), sort(false, T.oldest))),
      thread(t),
    ),
  )
  const side = h(
    'aside',
    { class: 'side' },
    h('div', { class: 'fact-grid' }, facts),
    extra.length > 0 && h('button', { class: 'more-fields', onclick: () => ((state.allFields = !state.allFields), render()) }, state.allFields ? T.fewerFields : T.moreFields(extra.length)),
    t.subtasks.length > 0 && h('section', {}, h('h3', {}, T.subtasks, h('small', {}, t.subtasks.length)), h('div', { class: 'lcards' }, t.subtasks.map((s) => linkCard(t.account, s)))),
    t.links.length > 0 && h('section', {}, h('h3', {}, T.links, h('small', {}, t.links.length)), h('div', { class: 'lcards' }, t.links.map((l) => linkCard(t.account, l, l.relation)))),
  )
  return [
    h('div', { class: 'bar' }, back, h('h2', { class: 'mono' }, t.key)),
    h(
      'div',
      { class: 'body ticket' },
      h('div', { class: 'meta' }, h('span', { class: `kind ${tone(t.kind)}` }, (t.kind[0] || '?').toUpperCase()), t.kind, t.epic && h('span', { class: 'epic' }, t.epic.title)),
      h('h2', {}, t.title),
      h(
        'div',
        { class: 'actions' },
        !(PAGE && !t.folder) && [
          h(
            'span',
            { class: 'sbtn' },
            state.agent
              ? h('button', { class: 'primary', disabled: !!state.busy, title: T.sendHereHint, onclick: () => act('insert') }, T.sendHere)
              : h('button', { class: 'primary', disabled: !!state.busy, title: T.newAgentHint, onclick: () => launch(t) }, state.busy === `launch:${t.key}` ? h('span', { class: 'spin' }, '↻') : null, T.newAgent),
            h(
              'button',
              { class: 'primary caret', 'data-menu': `send:${t.account}:${t.key}`, 'aria-haspopup': 'menu', 'aria-expanded': 'false', 'aria-label': T.chooseAgent, title: T.chooseAgent, disabled: !!state.busy, onclick: (e) => openSend(e, t) },
              chevron(),
            ),
          ),
          !PAGE && h('button', { disabled: !!state.busy, title: T.briefHint, onclick: () => act('brief') }, state.busy === 'brief' ? h('span', { class: 'spin' }, '↻') : null, state.busy === 'brief' ? ' ' : null, T.brief),
        ],
        h('a', { class: 'open-jira', href: t.url, title: t.url }, external(), T.openJira),
      ),
      PAGE && !t.folder && h('p', { class: 'faint' }, T.pageNoSend),
      state.note && h('p', { class: 'note' }, state.note),
      state.error && h('p', { class: 'bad' }, state.error),
      h('div', { class: 'whole' }, main, side),
    ),
  ]
}

function pickers() {
  const chosen = (account, key) => state.chosen.some((s) => s.account === account && s.key === key)
  const pick = (account, p) => {
    state.chosen = chosen(account, p.key) ? state.chosen.filter((s) => !(s.account === account && s.key === p.key)) : [...state.chosen, { account, key: p.key, name: p.name }]
    render()
  }
  const q = state.filter.trim().toLowerCase()
  const out = []
  for (const a of state.accounts) {
    out.push(h('h3', { class: 'site' }, a.site))
    const found = state.projects[a.id]
    if (!found) {
      out.push(spinner(null, true))
      continue
    }
    if (!found.length) out.push(h('p', { class: 'empty' }, T.noProjects))
    const score = (p) => (chosen(a.id, p.key) ? 1e9 : 0) + (state.mentions[p.key] ?? 0)
    const sorted = found.filter((p) => !q || `${p.key} ${p.name}`.toLowerCase().includes(q)).sort((x, y) => score(y) - score(x) || x.key.localeCompare(y.key))
    if (sorted.length)
      out.push(
        h(
          'div',
          { class: 'pickbox' },
          sorted.slice(0, 200).map((p) =>
            h(
              'label',
              { class: 'pickrow' },
              h('span', { class: 'txt' }, h('span', { class: 'lbl' }, p.name), h('span', { class: 'help' }, h('span', { class: 'k' }, p.key), state.mentions[p.key] ? ` · ${T.mentions(state.mentions[p.key])}` : '')),
              h('input', { type: 'checkbox', class: 'sw', role: 'switch', checked: chosen(a.id, p.key), onchange: () => pick(a.id, p) }),
            ),
          ),
        ),
      )
  }
  return out
}

function filterInput(selector) {
  return h('input', {
    placeholder: T.filter,
    value: state.filter,
    spellcheck: 'false',
    oninput: (e) => {
      state.filter = e.target.value
      const focus = document.activeElement === e.target
      render()
      if (focus) {
        const input = document.querySelector(selector)
        input.focus()
        input.setSelectionRange(input.value.length, input.value.length)
      }
    },
  })
}

function setupView() {
  const box = h('div', { class: 'body', id: 'picks' }, h('p', { class: 'note' }, T.setupHint), state.error && h('p', { class: 'bad' }, state.error), pickers())
  const filter = filterInput('.tools input')
  return [
    bar(T.setup),
    h('div', { class: 'tools' }, filter),
    box,
    h(
      'div',
      { class: 'foot' },
      h('button', { onclick: () => ((state.view = state.sources.length ? 'sprint' : 'welcome'), render()) }, T.cancel),
      h('button', { class: 'primary', onclick: () => send('sources', { sources: state.chosen }) }, T.save),
    ),
  ]
}

function render() {
  keep()
  remember()
  const app = document.getElementById('app')
  const focused = document.activeElement
  const fields = () => app.querySelectorAll('input:not([type=checkbox]), textarea, .rte')
  const at = [...fields()].indexOf(focused)
  const views = { loading: () => [h('div', { class: 'body' }, spinner())], welcome, noAccount, sprint: sprintView, ticket: ticketView, setup: setupView, inbox: inboxView }
  app.className = state.view === 'sprint' && state.tab === 'sprint' && state.layout === 'board' ? 'is-board' : ''
  app.replaceChildren(...views[state.view]().flat(Infinity).filter(Boolean))
  if (state.view === 'ticket') focusMatch(false)
  floating()
  if (at >= 0) {
    const input = fields()[at]
    if (input && state.view !== 'setup') {
      if (input.classList.contains('rte')) caretEnd(input)
      else {
        input.focus()
        input.setSelectionRange(input.value.length, input.value.length)
      }
    }
  }
}

addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeMenu()
  if (e.key !== '/' || e.target.closest('input, textarea, [contenteditable]') || state.view !== 'sprint') return
  e.preventDefault()
  document.querySelector('.tools input')?.focus()
})

render()
send('ready')
