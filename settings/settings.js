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
      noProject: 'Aucun projet Squadron.',
      projectsHint: 'Liez chaque projet Squadron à ses projets Jira. Un projet Jira qu’aucun projet Squadron ne lie suit les options générales.',
      link: 'Lier',
      edit: 'Modifier',
      notLinked: 'Non lié',
      filter: 'Filtrer les projets Jira',
      save: 'Enregistrer',
      cancel: 'Annuler',
      noJira: 'Aucun projet visible avec ce compte.',
      mentions: (n) => `${n} mention${n > 1 ? 's' : ''}`,
      sitesHint: 'Squadron consulte ce qui vous arrive sur les sites activés.',
      noSite: 'Ajoutez un site Jira plus haut.',
      hiddenIn: 'Jira masqué dans',
      hiddenHint: 'Le bouton Jira n’apparaît plus dans la barre et le menu des agents ni dans la vue de ces projets.',
      show: 'Afficher',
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
      noProject: 'No Squadron project.',
      projectsHint: 'Link each Squadron project to its Jira projects. A Jira project that no Squadron project links follows the general options.',
      link: 'Link',
      edit: 'Edit',
      notLinked: 'Not linked',
      filter: 'Filter Jira projects',
      save: 'Save',
      cancel: 'Cancel',
      noJira: 'No project visible with this account.',
      mentions: (n) => `${n} mention${n > 1 ? 's' : ''}`,
      sitesHint: 'Squadron checks what happens to you on the sites switched on.',
      noSite: 'Add a Jira site above.',
      hiddenIn: 'Jira hidden in',
      hiddenHint: 'The Jira button is gone from the agent bar, agent menu and project view of these projects.',
      show: 'Show',
      labels: { assigned: 'Assigned to me', comments: 'Comments', mentions: 'Mentions', status: 'Status changes', overview: 'Show in the Overview', notify: 'System notification' },
    }

const IDS = ['assigned', 'comments', 'mentions', 'status', 'overview', 'notify']
const DEFAULTS = { assigned: true, comments: true, mentions: true, status: false, overview: true, notify: true }
const state = { projects: [], sites: [], options: {}, open: new Set(), loaded: false, editing: null, chosen: [], filter: '', jira: {}, mentions: {}, error: '', hidden: [], showError: '' }

function h(tag, props = {}, ...children) {
  const el = document.createElement(tag)
  for (const [k, v] of Object.entries(props)) {
    if (v === undefined || v === null || v === false) continue
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v)
    else if (k === 'class') el.className = v
    else if (k === 'checked' || k === 'value') el[k] = v
    else if (k === 'style') el.style.cssText = v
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

function edit(p) {
  state.editing = p.folder
  state.chosen = p.sources.map((s) => ({ ...s }))
  state.filter = ''
  state.mentions = {}
  state.error = ''
  for (const a of state.sites) squadron.send({ type: 'projects', account: a.id, folder: p.folder })
  render()
}

function picker(p) {
  const chosen = (account, key) => state.chosen.some((s) => s.account === account && s.key === key)
  const pick = (account, j) => {
    state.chosen = chosen(account, j.key) ? state.chosen.filter((s) => !(s.account === account && s.key === j.key)) : [...state.chosen, { account, key: j.key, name: j.name }]
    render()
  }
  const q = state.filter.trim().toLowerCase()
  const filter = h('input', {
    class: 'filter',
    placeholder: T.filter,
    value: state.filter,
    spellcheck: 'false',
    oninput: (e) => {
      state.filter = e.target.value
      render()
      const input = document.querySelector('.inner .filter')
      input.focus()
      input.setSelectionRange(input.value.length, input.value.length)
    },
  })
  return h(
    'div',
    { class: 'inner' },
    filter,
    state.sites.map((a) => {
      const found = state.jira[a.id]
      const score = (j) => (chosen(a.id, j.key) ? 1e9 : 0) + (state.mentions[j.key] ?? 0)
      const sorted = (found || []).filter((j) => !q || `${j.key} ${j.name}`.toLowerCase().includes(q)).sort((x, y) => score(y) - score(x) || x.key.localeCompare(y.key))
      return [
        h('h5', {}, a.site),
        !found
          ? h('div', { class: 'loading' }, h('span', { class: 'spinner' }))
          : !found.length
            ? h('p', { class: 'empty' }, T.noJira)
            : sorted.length > 0 &&
              h(
                'div',
                { class: 'opts' },
                sorted.slice(0, 200).map((j) =>
                  h(
                    'label',
                    { class: 'site' },
                    h('span', { class: 'what' }, h('strong', {}, j.name), h('small', {}, h('code', {}, j.key), state.mentions[j.key] ? ` · ${T.mentions(state.mentions[j.key])}` : '')),
                    h('input', { type: 'checkbox', class: 'sw', role: 'switch', checked: chosen(a.id, j.key), onchange: () => pick(a.id, j) }),
                  ),
                ),
              ),
      ]
    }),
    state.error && h('p', { class: 'bad' }, state.error),
    h('div', { class: 'end' }, h('button', { onclick: () => ((state.editing = null), render()) }, T.cancel), h('button', { class: 'primary', onclick: () => squadron.send({ type: 'sources', folder: p.folder, sources: state.chosen }) }, T.save)),
  )
}

function project(p) {
  const n = Object.keys(p.overrides).length
  const linked = p.sources.length > 0
  const open = linked && state.open.has(p.folder)
  const editing = state.editing === p.folder
  const toggle = () => (open ? state.open.delete(p.folder) : state.open.add(p.folder), render())
  const site = (id) => state.sites.find((s) => s.id === id)?.site || ''
  const color = /^#[0-9a-f]{6}$/i.test(p.color || '') ? p.color : ''
  const what = h('span', { class: 'what' }, h('strong', {}, h('span', { class: 'dot', style: color ? `background:${color}` : null }), p.name), h('small', {}, linked ? p.sources.map((s) => `${s.key} · ${site(s.account)}`).join('  ') : T.notLinked))
  return h(
    'div',
    { class: `proj${open ? ' open' : ''}${linked ? '' : ' loose'}` },
    h(
      'div',
      { class: 'row' },
      linked
        ? h('button', { class: 'ph', 'aria-expanded': String(open), onclick: toggle }, what, h('span', { class: `state${n ? ' changed' : ''}` }, n ? T.changed(n) : T.same), h('span', { class: 'chev' }, '›'))
        : h('div', { class: 'ph' }, what),
      !editing && h('button', { class: linked ? 'ghost' : '', onclick: () => edit(p) }, linked ? T.edit : T.link),
    ),
    editing && picker(p),
    linked && h('div', { class: 'ov' }, h('div', { class: 'ovh' }, h('span', {}, T.event), h('span', {}, T.override), h('span', {}, T.value)), IDS.map((id) => row(p, id))),
  )
}

function hiddenRow(folder) {
  const p = state.projects.find((x) => x.folder === folder)
  const color = /^#[0-9a-f]{6}$/i.test(p?.color || '') ? p.color : ''
  return h('div', { class: 'site hid' }, h('strong', {}, h('span', { class: 'dot', style: color ? `background:${color}` : null }), p?.name || folder.replace(/\/+$/, '').split('/').pop()), h('button', { onclick: () => squadron.send({ type: 'show', folder }) }, T.show))
}

function render() {
  if (!state.loaded) return
  document.getElementById('app').replaceChildren(
    ...[
      h('div', { class: 'box' }, state.projects.length ? [...state.projects].sort((a, b) => (a.sources.length > 0) - (b.sources.length > 0)).map(project) : h('p', { class: 'empty' }, T.noProject)),
      h('p', { class: 'hint' }, T.projectsHint),
      state.hidden.length > 0 && [h('h4', {}, T.hiddenIn), h('div', { class: 'box' }, state.hidden.map(hiddenRow)), state.showError && h('p', { class: 'bad' }, state.showError), h('p', { class: 'hint' }, T.hiddenHint)],
      h('h4', {}, T.sites),
      h(
        'div',
        { class: 'box' },
        state.sites.length
          ? state.sites.map((s) => h('label', { class: 'site' }, h('strong', {}, s.site), h('input', { type: 'checkbox', class: 'sw', role: 'switch', checked: s.on, onchange: (e) => ((s.on = e.target.checked), squadron.send({ type: 'site', id: s.id, on: s.on })) })))
          : h('p', { class: 'empty' }, T.noSite),
      ),
      h('p', { class: 'hint' }, T.sitesHint),
    ]
      .flat()
      .filter(Boolean),
  )
}

squadron.on((msg) => {
  if (msg?.type === 'projects') {
    state.jira[msg.account] = msg.projects
    state.mentions = { ...state.mentions, ...msg.mentions }
    return render()
  }
  if (msg?.type === 'error' && msg.for === 'show') {
    state.showError = msg.message
    return render()
  }
  if (msg?.type === 'error') {
    if (msg.for === 'projects') state.jira[msg.account] = []
    state.error = msg.message
    return render()
  }
  if (msg?.type !== 'settings') return
  state.editing = null
  state.projects = msg.projects.map((p) => ({ ...p, overrides: { ...p.overrides } }))
  state.sites = msg.sites
  state.hidden = msg.hidden || []
  state.showError = ''
  state.loaded = true
  render()
})

squadron.options((values) => {
  state.options = values || {}
  render()
})

squadron.send({ type: 'ready' })
