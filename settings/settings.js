const fr = (navigator.language || '').toLowerCase().startsWith('fr')
const T = fr
  ? {
      projects: 'Projets',
      sites: 'Sites à surveiller',
      event: 'Option',
      override: 'Surcharger',
      value: 'Valeur',
      overrideHint: 'Remplacer l’option générale pour ce projet',
      same: 'Comme les options générales',
      changed: (n) => `${n} surcharge${n > 1 ? 's' : ''}`,
      general: (on) => `${on ? 'Activé' : 'Désactivé'} · général`,
      on: 'Activé',
      off: 'Désactivé',
      noProject: 'Aucun projet Squadron n’est encore lié à Jira : ouvrez le panneau Jira à côté d’un agent et choisissez ses projets Jira.',
      projectsHint: 'Les projets Squadron liés à Jira. Un projet Jira qu’aucun projet Squadron ne lie suit les options générales.',
      sitesHint: 'Squadron consulte ce qui vous arrive sur les sites activés.',
      noSite: 'Ajoutez un site Jira plus haut.',
      labels: { assigned: 'Assigné à moi', comments: 'Commentaires', mentions: 'Mentions', status: 'Changements de statut', overview: 'Afficher dans la vue d’ensemble', notify: 'Notification système' },
    }
  : {
      projects: 'Projects',
      sites: 'Sites to watch',
      event: 'Option',
      override: 'Override',
      value: 'Value',
      overrideHint: 'Replace the general option for this project',
      same: 'Same as general',
      changed: (n) => `${n} override${n > 1 ? 's' : ''}`,
      general: (on) => `${on ? 'On' : 'Off'} · general`,
      on: 'On',
      off: 'Off',
      noProject: 'No Squadron project is linked to Jira yet: open the Jira panel next to an agent and choose its Jira projects.',
      projectsHint: 'Squadron projects linked to Jira. A Jira project that no Squadron project links follows the general options.',
      sitesHint: 'Squadron checks what happens to you on the sites switched on.',
      noSite: 'Add a Jira site above.',
      labels: { assigned: 'Assigned to me', comments: 'Comments', mentions: 'Mentions', status: 'Status changes', overview: 'Show in the Overview', notify: 'System notification' },
    }

const IDS = ['assigned', 'comments', 'mentions', 'status', 'overview', 'notify']
const DEFAULTS = { assigned: true, comments: true, mentions: true, status: false, overview: true, notify: true }
const state = { projects: [], sites: [], options: {}, open: new Set(), loaded: false }

function h(tag, props = {}, ...children) {
  const el = document.createElement(tag)
  for (const [k, v] of Object.entries(props)) {
    if (v === undefined || v === null || v === false) continue
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v)
    else if (k === 'class') el.className = v
    else if (k === 'checked') el.checked = v
    else el.setAttribute(k, v === true ? '' : v)
  }
  for (const c of children.flat(Infinity)) if (c !== null && c !== undefined && c !== false) el.append(c instanceof Node ? c : String(c))
  return el
}

const general = (id) => (typeof state.options[id] === 'boolean' ? state.options[id] : DEFAULTS[id])

function setOverride(p, id, value) {
  if (value === null) delete p.overrides[id]
  else p.overrides[id] = value
  squadron.send({ type: 'override', folder: p.folder, option: id, value })
  render()
}

function row(p, id) {
  const set = id in p.overrides
  const on = set ? p.overrides[id] : general(id)
  return h(
    'div',
    { class: `ovr${set ? ' set' : ''}` },
    h('span', { class: 'lbl' }, T.labels[id]),
    h('span', { class: 'cell' }, h('input', { type: 'checkbox', class: 'chk', checked: set, title: T.overrideHint, 'aria-label': `${T.override} · ${T.labels[id]}`, onchange: (e) => setOverride(p, id, e.target.checked ? general(id) : null) })),
    h('span', { class: 'val' }, h('input', { type: 'checkbox', class: 'sw', role: 'switch', checked: on, 'aria-label': T.labels[id], onchange: (e) => setOverride(p, id, e.target.checked) }), h('small', {}, set ? (on ? T.on : T.off) : T.general(on))),
  )
}

function project(p) {
  const n = Object.keys(p.overrides).length
  const open = state.open.has(p.folder)
  const toggle = () => (open ? state.open.delete(p.folder) : state.open.add(p.folder), render())
  return h(
    'div',
    { class: `proj${open ? ' open' : ''}` },
    h(
      'button',
      { class: 'ph', 'aria-expanded': String(open), onclick: toggle },
      h('span', { class: 'what' }, h('strong', {}, p.name), h('small', {}, p.keys.map((k) => `${k.key} · ${k.site}`).join('  '))),
      h('span', { class: `state${n ? ' changed' : ''}` }, n ? T.changed(n) : T.same),
      h('span', { class: 'chev' }, '›'),
    ),
    h('div', { class: 'ov' }, h('div', { class: 'ovh' }, h('span', {}, T.event), h('span', {}, T.override), h('span', {}, T.value)), IDS.map((id) => row(p, id))),
  )
}

function render() {
  if (!state.loaded) return
  document.getElementById('app').replaceChildren(
    h('div', { class: 'box' }, state.projects.length ? state.projects.map(project) : h('p', { class: 'empty' }, T.noProject)),
    h('p', { class: 'hint' }, T.projectsHint),
    h('h4', {}, T.sites),
    h(
      'div',
      { class: 'box' },
      state.sites.length
        ? state.sites.map((s) => h('label', { class: 'site' }, h('strong', {}, s.site), h('input', { type: 'checkbox', class: 'sw', role: 'switch', checked: s.on, onchange: (e) => ((s.on = e.target.checked), squadron.send({ type: 'site', id: s.id, on: s.on })) })))
        : h('p', { class: 'empty' }, T.noSite),
    ),
    h('p', { class: 'hint' }, T.sitesHint),
  )
}

squadron.on((msg) => {
  if (msg?.type !== 'settings') return
  state.projects = msg.projects.map((p) => ({ ...p, overrides: { ...p.overrides } }))
  state.sites = msg.sites
  state.loaded = true
  render()
})

squadron.options((values) => {
  state.options = values || {}
  render()
})

squadron.send({ type: 'ready' })
