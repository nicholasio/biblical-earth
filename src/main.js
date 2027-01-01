import './style.css'
import { asset } from './asset.js'
import {
  createElement,
  Map as MapIcon,
  MapPinned,
  BookOpen,
  Bookmark,
  Search,
  CircleHelp,
  Layers,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  Maximize,
  Plus,
  Minus,
  X,
  MapPin,
  ArrowRight,
  ArrowLeft,
  Mountain,
  Waves,
  Check,
  ExternalLink,
  FileText,
  LibraryBig,
  Route,
  Compass,
  Landmark,
  Eye,
  RotateCcw,
  LocateFixed,
  Navigation,
  Orbit,
} from 'lucide'
import { places, byName, artFor } from './atlas.js'
import { lessons, sheetNames, noteIndex } from './guide.js'
import { MapView } from './map.js'
import { CityView } from './city/view.js'
import { inCity, enterScale } from './city/geography.js'

const $ = (s) => document.querySelector(s)
const icons = {
  map: MapIcon,
  regions: MapPinned,
  book: BookOpen,
  bookmark: Bookmark,
  search: Search,
  help: CircleHelp,
  layers: Layers,
  down: ChevronDown,
  right: ChevronRight,
  left: ChevronLeft,
  fit: Maximize,
  plus: Plus,
  minus: Minus,
  x: X,
  pin: MapPin,
  arrow: ArrowRight,
  back: ArrowLeft,
  mountain: Mountain,
  waves: Waves,
  check: Check,
  external: ExternalLink,
  file: FileText,
  library: LibraryBig,
  route: Route,
  compass: Compass,
  site: Landmark,
  eye: Eye,
  reset: RotateCcw,
  locate: LocateFixed,
  orbit: Orbit,
  fly: Navigation,
}
const icon = (name, size = 18) =>
  createElement(icons[name], { width: size, height: size, 'aria-hidden': 'true', 'stroke-width': 1.85 }).outerHTML
document.querySelectorAll('[data-i]').forEach((i) => (i.outerHTML = icon(i.dataset.i)))
const panel = $('#panel'),
  tip = $('#tooltip'),
  popup = $('#popup'),
  results = $('#results'),
  input = $('input'),
  dialog = $('dialog')
const num = (i) => String(i).padStart(2, '0')
const read = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem('atlas:' + key)) ?? fallback
  } catch {
    return fallback
  }
}
const persist = (key, v) => {
  try {
    localStorage.setItem('atlas:' + key, JSON.stringify(v))
  } catch {
    /* private mode */
  }
}
let saved = read('saved', []).filter((n) => byName[n]),
  done = read('done', []),
  resume = read('resume', null)
let mode = 'explore',
  view = 'place',
  menu = '',
  lessonId = 0,
  step = 0,
  answer = -1,
  activeHit,
  searchIndex = -1
const closeButton = `<button class="close round" aria-label="Close" data-do="close">${icon('x', 18)}</button>`
const heading = (name, back) =>
  `<div class="panel-title">${back ? `<button class="plain" data-do="${back}" aria-label="Back">${icon('back', 20)}</button>` : ''}<h2>${name}</h2>${closeButton}</div>`
const action = (name, text, symbol = 'arrow', id = '', extra = '') =>
  `<button data-do="${name}" data-id="${id}" class="primary ${extra}">${text}${icon(symbol, 18)}</button>`
const pdf = (dir, i, name) =>
  `<a class="pdf" href="${asset(`/${dir}/${i}.pdf`)}" target="_blank" rel="noopener">${icon(dir === 'notes' ? 'file' : 'map', 16)}${name}${icon('external', 14)}</a>`
const sources = (i) =>
  !__HAS_HANDOUTS__
    ? ''
    : `<div class="sources">${pdf('notes', noteIndex(i), 'Lecture notes')}${lessons[i].sheets.map((n, j) => pdf('sheets', n, j ? sheetNames[n] : 'Original map')).join('')}</div>`
const stopIcon = (p) =>
  p.type === 'mountain' ? 'mountain' : p.type === 'water' ? 'waves' : p.city ? 'site' : 'pin'
const row = (p) =>
  `<button data-do="place" data-id="${places.indexOf(p)}" class="row">${icon(stopIcon(p))}<span><b>${p.name}</b><small>${p.region}</small></span>${icon('right', 16)}</button>`
const chapter = (i, region = false) =>
  `<button data-do="${region ? 'region' : 'lesson'}" data-id="${i}" class="row chapter"><span class="number ${done.includes(i) ? 'complete' : ''}">${!region && done.includes(i) ? icon('check', 15) : num((i + 1) % 11)}</span><span><b>${lessons[i].title}</b>${region ? '' : `<small>${lessons[i].stops.length} stops · 1 review</small>`}</span>${icon('right', 16)}</button>`
const image = (art, alt = '') => `<img class="scene" src="${asset(`/art/${art}.webp`)}" alt="${alt}"/>`
const refText = (p) => p.refs.join(' · ')
const bookmark = (p) =>
  `<button class="save round ${saved.includes(p.name) ? 'marked' : ''}" data-do="save" aria-pressed="${saved.includes(p.name)}" aria-label="${saved.includes(p.name) ? 'Remove from saved' : 'Save place'}" title="${saved.includes(p.name) ? 'Remove from saved' : 'Save place'}">${icon('bookmark', 21)}</button>`
const hideTip = () => {
  tip.hidden = true
  activeHit = null
}
let city
function enterCity(x, y, fromZoom = true) {
  dismiss()
  map.interrupt()
  city ??= new CityView($('#city'), icon, () => {
    for (const el of document.querySelectorAll('main > :not(#city)')) el.inert = false
    map.canvas.focus({ preventScroll: true })
    map.invalidate()
  })
  if (!city.open(x, y, fromZoom)) {
    modal(
      '3D view unavailable',
      '<p>This view needs WebGL 2. Enable hardware acceleration or open the atlas in a WebGL 2 browser. The 2D map and all studies still work.</p>',
    )
    return false
  }
  for (const el of document.querySelectorAll('main > :not(#city)')) el.inert = true
  if (!fromZoom && map.scale < 12000) map.go(35.234, 31.776, 0.022, true)
  if (map.scale >= enterScale) map.go(x, y, 0.011, true)
  return true
}
const map = new MapView($('canvas'), {
  hideTip,
  enterCity,
  hover(hit, x, y) {
    if (!hit || menu || !results.hidden) {
      hideTip()
      return
    }
    if (!activeHit || hit.name !== activeHit.name) {
      activeHit = hit
      const text = hit.regional ? `Explore ${lessons[hit.lesson].title}` : hit.description
      tip.innerHTML = `<strong>${hit.name}</strong><div>${text || hit.region}</div>`
    }
    tip.hidden = false
    tip.style.left = `${Math.max(6, Math.min(x + 16, map.width - tip.offsetWidth - 10))}px`
    tip.style.top = `${Math.max(6, y + tip.offsetHeight + 25 > map.height ? y - tip.offsetHeight - 15 : y + 18)}px`
  },
  click(hit) {
    if (menu || !results.hidden) {
      dismiss()
      return
    }
    if (hit?.route) {
      showRoute(hit)
      return
    }
    if (hit?.regional) {
      showRegion(hit.lesson)
      return
    }
    if (hit) {
      select(hit)
      return
    }
    if (view !== 'stop' && view !== 'quiz') closePanel()
  },
  scale(w, text) {
    const nearCity = map.scale > 10500 && inCity(...map.world(...map.focus))
    $('[data-do="city"]').hidden = !nearCity && map.selected?.name !== 'Jerusalem' && !map.selected?.city
    $('#scale').style.width = w + 'px'
    $('#scale').textContent = text
  },
})
function updateNav() {
  document.querySelectorAll('nav button').forEach((el) => {
    el.classList.toggle('active', el.dataset.do === mode)
    if (el.dataset.do === mode) el.setAttribute('aria-current', 'page')
    else el.removeAttribute('aria-current')
  })
  $('#save-count').textContent = saved.length || ''
}
function show(content, kind, section = 'explore') {
  city?.close()
  dismiss()
  map.route = null
  view = kind
  mode = section
  updateNav()
  panel.className = `float ${kind}`
  panel.innerHTML = content
  panel.hidden = false
  panel.scrollTop = 0
  document.body.classList.add('panel-open')
  map.invalidate()
}
function closePanel() {
  city?.close()
  dismiss()
  map.route = null
  map.selected = null
  view = ''
  panel.hidden = true
  document.body.classList.remove('panel-open')
  mode = 'explore'
  updateNav()
  map.invalidate()
}
function showPlace(p) {
  const isCity = p.name === 'Jerusalem'
  const label = isCity ? 'Study Jerusalem' : `Study ${lessons[p.lesson].title}`
  show(
    `${image(artFor(p))}${closeButton}<div class="pad">
    <div class="eyebrow">${icon('pin', 15)}${p.region}</div>
    <div class="title-line"><h1>${p.name}</h1>${bookmark(p)}</div>
    <p>${p.description}</p>
    ${p.refs.length ? `<div class="verse">${icon('book', 18)}<span>${refText(p)}</span></div>` : `<div class="verse">${icon('compass', 18)}${p.y.toFixed(4)}° N &nbsp; ${p.x.toFixed(4)}° E</div>`}
    ${action('study-place', label, 'arrow', p.lesson)}
    </div>`,
    'place',
  )
}
function select(p, detail = false) {
  map.selected = p
  showPlace(p)
  map.reveal(p, detail)
}
function showSaved() {
  map.selected = null
  show(
    `${heading('Saved places')}${saved.length ? `<div class="list">${saved.map((n) => row(byName[n])).join('')}</div>` : `<div class="empty">${icon('bookmark', 32)}<h3>Keep places here</h3><p>Select a place on the map and use its bookmark to save it on this device.</p>${action('home', 'Explore the map')}</div>`}`,
    'saved',
    'saved',
  )
}
function showRoute(route) {
  const { name, lesson, description } = route
  map.selected = null
  show(
    `${image(lessons[lesson].art)}${closeButton}<div class="pad"><div class="eyebrow">${icon('route', 15)}Ancient route</div><h2>${name}</h2><p>${description}</p>${action('lesson', 'Study ' + lessons[lesson].title, 'arrow', lesson)}${sources(lesson)}</div>`,
    'region route',
  )
  map.route = route
  map.showRoute(route)
}
function showRegion(i) {
  const l = lessons[i]
  lessonId = i
  map.selected = null
  show(
    `${image(l.art)}${closeButton}<div class="pad"><div class="eyebrow">${icon('regions', 15)}Region ${num(i + 1)}</div><h2>${l.title}</h2>${action('lesson', 'Start guided study', 'arrow', i)}${sources(i)}</div><div class="list">${places
      .filter((p) => (i === 0 ? lessons[0].stops.some((s) => p.name === s[0]) || p.lesson === 0 : p.lesson === i))
      .map(row)
      .join('')}</div>`,
    'region',
  )
  map.go(...l.center)
}
function guide() {
  map.selected = null
  const progress = `<div class="progress"><span style="width:${(done.length * 100) / lessons.length}%"></span></div>`
  show(
    `${heading('Study Guide')}<div class="guide-top"><div class="sub">${done.length} of ${lessons.length} studies complete</div>${progress}${resume ? action('resume', `Continue · ${lessons[resume[0]].title}`) : ''}</div>
    <div class="list">${lessons.map((_, i) => chapter(i)).join('')}</div><button class="link-btn" data-do="library">${icon('library')}Course maps & notes</button>`,
    'guide',
    'study',
  )
}
function study(i, idx = 0) {
  lessonId = i
  step = idx
  answer = -1
  resume = [i, idx]
  persist('resume', resume)
  const l = lessons[i],
    stop = l.stops[idx]
  if (!stop) {
    quiz()
    return
  }
  const [name, title, desc, ref, extent] = stop,
    p = byName[name]
  map.selected = p
  show(
    `${heading(l.title, 'study')}
    <div class="pad"><div class="eyebrow">Stop ${idx + 1} of ${l.stops.length}</div>
    <div class="segments">${l.stops.map((s, j) => `<button class="${j <= idx ? 'filled' : ''}" title="${s[0]}" data-do="step" data-id="${j}" aria-label="Go to ${s[0]}"></button>`).join('')}</div>
    <div class="title-line"><h2>${title}</h2>${bookmark(p)}</div>
    <button data-do="locate" class="location">${icon('locate', 15)}${name}</button>
    <p>${desc}</p><div class="verse">${icon('book', 17)}<span>${ref}</span></div>
    <div class="step-nav"><button aria-label="Previous stop" data-do="prev">${icon('left')}</button>${action('next', idx === l.stops.length - 1 ? 'Review question' : 'Next stop')}</div>
    ${sources(i)}</div>`,
    'stop',
    'study',
  )
  if (i === 0 && idx === 0) map.go(35.28, 32.25, map.mobile ? 4.4 : 2.68)
  else map.go(p.x, p.y, extent)
}
function quiz() {
  const l = lessons[lessonId],
    [q, choices, correct, why] = l.quiz,
    ok = answer === correct
  if (ok) {
    if (!done.includes(lessonId)) done.push(lessonId)
    persist('done', done)
    resume = null
    persist('resume', null)
  }
  show(
    `${heading(l.title, 'study')}<div class="pad"><div class="eyebrow">Review question</div><h2>${q}</h2>
    ${choices.map((v, i) => `<button class="choice ${i === answer ? (ok ? 'good' : 'bad') : ''}" ${ok ? 'disabled' : ''} data-do="answer" data-id="${i}">${String.fromCharCode(65 + i)}. ${v}${i === answer ? icon(ok ? 'check' : 'x') : ''}</button>`).join('')}
    ${answer >= 0 ? `<p role="status">${ok ? 'Correct. ' + why : 'Not quite. Try again or revisit the last stop.'}</p>` : ''}
    ${ok ? (lessonId === lessons.length - 1 ? action('study', 'Back to Study Guide') : action('lesson', 'Next study', 'arrow', lessonId + 1)) : '<button class="link-btn" data-do="prev">← Revisit last stop</button>'}</div>`,
    'quiz',
    'study',
  )
}
function dismiss() {
  menu = ''
  popup.hidden = true
  results.hidden = true
  input.blur()
  input.value = ''
  hideTip()
  searchIndex = -1
  document.body.classList.remove('search-open')
  document.querySelectorAll('.map-tools button').forEach((b) => b.setAttribute('aria-expanded', 'false'))
}
const layerNames = {
  places: 'Cities & sites',
  mountains: 'Mountains',
  regions: 'Region names',
  routes: 'Ancient routes',
  water: 'Rivers & sea labels',
  relief: 'Terrain colors',
}
function showMenu(which) {
  const old = menu
  dismiss()
  if (which === old) return
  menu = which
  popup.hidden = false
  popup.className = 'float ' + which
  $(`[data-do="${which}"]`).setAttribute('aria-expanded', 'true')
  popup.innerHTML =
    which === 'regions'
      ? `<h3>Explore by region</h3>${lessons
          .slice(0, 10)
          .map((_, i) => chapter(i, true))
          .join('')}`
      : `<h3>Map layers</h3>${Object.entries(layerNames)
          .map(
            ([key, label]) =>
              `<button class="toggle" role="switch" aria-checked="${map.layers[key]}" data-do="toggle" data-id="${key}">${label}<span></span></button>`,
          )
          .join('')}<button class="link-btn" data-do="library">${icon('library')}Original maps & notes</button>`
}
function toggle(key) {
  map.layers[key] = !map.layers[key]
  map.invalidate()
  const b = $(`#legend [data-id="${key}"]`)
  if (b) b.classList.toggle('off', !map.layers[key])
  const t = $(`#popup [data-id="${key}"]`)
  if (t) t.setAttribute('aria-checked', map.layers[key])
}
function modal(title, html) {
  dismiss()
  $('#modal').innerHTML = heading(title) + `<div class="pad">${html}</div>`
  if (!dialog.open) dialog.showModal()
  dialog.scrollTop = 0
}
function library() {
  if (!__HAS_HANDOUTS__) {
    modal(
      'Original maps & notes',
      '<p>The original course PDFs are not included in this copy. All interactive maps and guided studies are available.</p>',
    )
    return
  }
  modal(
    'Original maps & notes',
    `<p>Roy E. Beacham · Bible Geography, 2026<br>Central Baptist Theological Seminary</p><div class="sources">${pdf('notes', 1, 'Preliminaries & schedule')}${pdf('sheets', 0, 'Israelite Cities')}</div>${lessons.map((l, i) => `<div class="material"><b>${l.title}</b>${sources(i)}</div>`).join('')}`,
  )
}
function help() {
  modal(
    'About the atlas',
    `<p>Drag to pan, scroll or pinch to zoom. Point to a label for a short explanation, or select it to open a place or region. The compass restores the overview.</p><p>Zoom closer over the Jerusalem plan or press <b>3D</b> to enter the city. Select a viewpoint or double-click to fly down. Escape returns to your map. Requires WebGL 2.</p><p>Use <kbd>/</kbd> to search, <kbd>Esc</kbd> to close a panel, or focus the map and use the arrow and + / − keys. Saved places and study progress stay in this browser.</p>${action('library', 'Original maps & notes', 'library')}<h3>Sources & interpretation</h3><p>Based on Dr. Roy E. Beacham’s 2026 Bible Geography outlines and hand-drawn maps, with coordinates from Israel Cities and Jerusalem Places (2024). The guide summarizes the class material; scripture references are for further reading.</p><p>Roads, historical shorelines, the Jerusalem plan and some site identifications are approximate. Labels span multiple periods. The illustrations are interpretive, not archaeological reconstructions.</p><p>Relief rendered locally from raw elevation samples. Contains modified Copernicus DEM data (2021), provided under the <a href="https://dataspace.copernicus.eu/explore-data/data-collections/copernicus-contributing-missions/collections-description/COP-DEM" target="_blank" rel="noopener">Copernicus DEM license</a>. © DLR e.V. 2010–2014 and © Airbus Defence and Space GmbH 2014–2018, provided under COPERNICUS by the European Union and ESA; all rights reserved.</p>`,
  )
}
function startSearch() {
  document.body.classList.add('search-open')
  input.focus()
  search()
}
function search() {
  menu = ''
  popup.hidden = true
  hideTip()
  document.body.classList.add('search-open')
  results.hidden = false
  searchIndex = -1
  const clean = (str) => str.toLowerCase().replace(/[^a-z0-9]/g, '')
  const q = clean(input.value)
  const sites = q
    ? places
        .filter((p) => clean(p.name).includes(q))
        .sort((a, b) => clean(a.name).indexOf(q) - clean(b.name).indexOf(q))
    : ['Jerusalem', 'Sea of Galilee', 'Jericho', 'Bethlehem', 'Mount of Olives'].map((n) => byName[n])
  const regions = q
    ? lessons
        .slice(0, 10)
        .map((l, i) => (clean(l.title).includes(q) ? chapter(i, true) : ''))
        .join('')
    : ''
  results.innerHTML =
    (sites.length
      ? `<div class="eyebrow">${q ? 'Places' : 'Popular places'}</div>${sites.slice(0, 40).map(row).join('')}`
      : '') + (regions ? `<div class="eyebrow">Regions</div>${regions}` : '') ||
    '<p>No matching place or region.</p>'
  results.scrollTop = 0
}
input.oninput = search
input.onfocus = search
input.onkeydown = (e) => {
  const items = results.querySelectorAll('button')
  if (!items.length) return
  if (e.key === 'Enter') {
    e.preventDefault()
    items[Math.max(0, searchIndex)].click()
  }
  if (['ArrowUp', 'ArrowDown'].includes(e.key)) {
    e.preventDefault()
    items[searchIndex]?.classList.remove('current')
    searchIndex = (searchIndex + (e.key === 'ArrowUp' ? -1 : 1) + items.length) % items.length
    items[searchIndex].classList.add('current')
    items[searchIndex].scrollIntoView({ block: 'nearest' })
  }
}
document.addEventListener('keydown', (e) => {
  if (dialog.open) return
  if (e.key === 'Escape') {
    e.preventDefault()
    if (menu || !results.hidden) dismiss()
    else if (city?.active) city.close()
    else closePanel()
  }
  if (e.key === '/' && e.target !== input) {
    e.preventDefault()
    startSearch()
  }
})
dialog.addEventListener('click', (e) => {
  if (e.target === dialog) dialog.close()
})
document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-do]')
  if (!btn) {
    if (!e.target.closest('#search-box,#results,#popup')) dismiss()
    return
  }
  const cmd = btn.dataset.do,
    key = btn.dataset.id,
    i = Number(key)
  if (cmd === 'close' && dialog.open) {
    dialog.close()
    return
  }
  if (!['search', 'toggle', 'regions', 'layers'].includes(cmd)) dismiss()
  switch (cmd) {
    case 'city': {
      const p = map.selected
      if (p?.city && inCity(p.x, p.y)) enterCity(p.x, p.y)
      else enterCity(35.2355, 31.778, false)
      break
    }
    case 'home':
      showPlace((map.selected = byName.Jerusalem))
      map.home()
      break
    case 'explore':
      if (mode !== 'explore' || !view) {
        showPlace((map.selected = byName.Jerusalem))
        map.home()
      } else closePanel()
      break
    case 'close':
      closePanel()
      break
    case 'reset':
      map.home()
      break
    case 'fit': {
      if (view === 'stop') study(lessonId, step)
      else if (view === 'region') showRegion(lessonId)
      else if (map.route) map.showRoute(map.route)
      else if (map.selected) {
        map.reveal(map.selected, true)
      } else map.home()
      break
    }
    case 'plus':
    case 'minus': {
      const center = map.selected && map.project(map.selected.x, map.selected.y)
      const focus =
        center && center[0] > 0 && center[0] < map.width && center[1] > 0 && center[1] < map.height
          ? center
          : [map.width / 2, map.height / 2]
      map.zoom(cmd === 'plus' ? 1.55 : 1 / 1.55, ...focus)
      break
    }
    case 'regions':
    case 'layers':
      showMenu(cmd)
      break
    case 'toggle':
    case 'legend':
      toggle(key)
      break
    case 'search':
      startSearch()
      break
    case 'place':
      select(places[i], true)
      break
    case 'region':
      showRegion(i)
      break
    case 'saved':
      showSaved()
      break
    case 'save': {
      const p = map.selected
      saved = saved.includes(p.name) ? saved.filter((n) => n !== p.name) : [p.name, ...saved]
      persist('saved', saved)
      btn.outerHTML = bookmark(p)
      updateNav()
      break
    }
    case 'study':
      guide()
      break
    case 'lesson':
      study(i)
      break
    case 'resume':
      study(...resume)
      break
    case 'study-place':
      study(
        i,
        Math.max(
          0,
          lessons[i].stops.findIndex((s) => s[0] === map.selected.name),
        ),
      )
      break
    case 'step':
      study(lessonId, i)
      break
    case 'locate':
      study(lessonId, step)
      break
    case 'next':
      study(lessonId, step + 1)
      break
    case 'prev':
      step ? study(lessonId, step - 1) : guide()
      break
    case 'answer':
      answer = i
      quiz()
      break
    case 'help':
      help()
      break
    case 'library':
      library()
      break
  }
})
showPlace(map.selected)
function openCityLink() {
  if (location.hash === '#jerusalem-3d' && !city?.active) enterCity(35.2355, 31.778, false)
}
window.addEventListener('hashchange', openCityLink)
openCityLink()
