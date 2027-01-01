import { places, byName, lines } from './atlas.js'
import { asset } from './asset.js'
import { inCity, enterScale } from './city/geography.js'
import { routes, routeNotes, rivers, cityWall, platform, valleys } from './paths.js'

const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
const overviewNames = [
  'Jerusalem',
  'Jericho',
  'Bethlehem',
  'Nazareth',
  'Capernaum',
  'Beersheba',
  'Hebron',
  'Joppa',
  'Caesarea',
  'Megiddo',
  'Shechem',
  'Gaza',
  'Dan',
  'Samaria',
  'Beth-shean',
  'Tyre',
  'Ashkelon',
  'Acco',
  'Ein Gedi',
  'Masada',
  'Bethel',
  'Ashdod',
  'Rabbath Ammon',
  'Hazor',
  'Lachish',
  'Medeba',
  'Tiberias',
  'Arad',
  'Dothan',
  'Ramoth-gilead',
  'Gath',
  'Shiloh',
  'Jezreel',
  'Mount Carmel',
  'Mount Nebo',
  'Mount Hermon',
  'Kadesh-barnea?',
  'Damascus',
  'Sidon',
  'Dibon',
  'Heshbon',
  'Zarephath',
  'Gadara',
]
const rank = (p) =>
  p.name === 'Mount Carmel'
    ? 10.5
    : p.name === 'Mount Tabor'
      ? 22.5
      : overviewNames.includes(p.name)
        ? overviewNames.indexOf(p.name)
        : p.refs.length
          ? 80
          : 120
const sorted = [...places].sort((a, b) => rank(a) - rank(b))
const west = [
  'Tyre',
  'Acco',
  'Joppa',
  'Caesarea',
  'Gaza',
  'Ashdod',
  'Ashkelon',
  'Dor',
  'Achzib',
  'Sidon',
  'Zarephath',
  'Samaria',
  'Nazareth',
  'Masada',
  'Ein Gedi',
  'Bethel',
  'Hebron',
  'Bethlehem',
  'Tiberias',
  'Megiddo',
  'Mount Carmel',
  'Lachish',
  'Dan',
  'Hazor',
  'Qumran',
]
const regionLabels = [
  ['GALILEE', 35.32, 33.023, 6, -9],
  ['GOLAN', 35.934, 33.07, 6, 0],
  ['SAMARIA', 35.221, 32.112, 4, 0],
  ['JUDAH', 35.125, 31.402, 3, -7],
  ['NEGEV', 34.996, 31.085, 8, 0],
  ['GILEAD', 35.96, 32.364, 0, 0],
  ['MOAB', 35.914, 31.321, 0, 0],
  ['AMMON', 36.205, 32.05, 0, 0],
  ['PHILISTIA', 34.627, 31.541, 1, -33],
  ['COASTAL PLAIN', 34.927, 32.272, 1, -77],
  ['SHEPHELAH', 34.87, 31.696, 2, -70],
  ['JEZREEL VALLEY', 35.34, 32.56, 5, 12],
  ['BASHAN', 36.33, 32.833, 0, 0],
  ['EDOM', 35.67, 30.668, 0, 0],
  ['SINAI', 33.697, 28.79, 8, 0],
  ['SHUR', 33.22, 30.48, 8, 0],
  ['PARAN', 34.26, 29.92, 8, 0],
  ['ZIN', 34.75, 30.79, 8, 0],
  ['LEBANON', 35.683, 33.7, 0, 0],
  ['SYRIA', 36.817, 33.495, 0, 0],
  ['JUDEAN WILDERNESS', 35.306, 31.582, 3, -72],
  ['BENJAMIN PLATEAU', 35.212, 31.866, 3, -8],
  ['UPPER GALILEE', 35.35, 33.035, 6, -8],
  ['LOWER GALILEE', 35.305, 32.846, 6, 0],
  ['SHARON', 34.917, 32.29, 1, -75],
  ['HILL COUNTRY OF JUDAH', 35.132, 31.609, 3, -70],
]
const labelsAtScale = {
  'COASTAL PLAIN': [390, 970],
  SHEPHELAH: [580, 1900],
  'JEZREEL VALLEY': [540, 2400],
  'JUDEAN WILDERNESS': [1050, 3600],
  'BENJAMIN PLATEAU': [2200, 11000],
  GALILEE: [0, 780],
  'UPPER GALILEE': [780, 3500],
  'LOWER GALILEE': [780, 3500],
  SHARON: [970, 3900],
  'HILL COUNTRY OF JUDAH': [1500, 5800],
}
const mainWater = ['Dead Sea', 'Sea of Galilee', 'Jordan River', 'Mediterranean Sea']
const terrainCache = new Map()
export class MapView {
  constructor(canvas, events) {
    this.canvas = canvas
    this.ctx = canvas.getContext('2d')
    this.events = events
    this.layers = { places: true, mountains: true, regions: true, water: true, routes: true, relief: true }
    this.selected = byName.Jerusalem
    this.width = this.height = 0
    this.draw = this.draw.bind(this)
    this.overview = this.image('/overview.webp')
    this.ship = this.image('/ship.svg')
    this.resize()
    this.home(true)
    this.listen()
    new ResizeObserver(() => this.resize()).observe(canvas)
    document.fonts.ready.then(() => this.invalidate())
  }
  image(path) {
    const image = new Image()
    image.onload = () => this.invalidate()
    image.src = asset(path)
    return image
  }
  resize() {
    const { width, height } = this.canvas.getBoundingClientRect()
    if (!width || !height) return
    const home = this.atHome
    this.width = width
    this.height = height
    this.dpr = Math.min(2.5, devicePixelRatio)
    this.canvas.width = Math.round(width * this.dpr)
    this.canvas.height = Math.round(height * this.dpr)
    if (home) this.home(true)
    else this.invalidate()
  }
  get mobile() {
    return this.width < 760
  }
  get sx() {
    return this.scale * 0.91
  }
  get minScale() {
    return Math.min(this.height / 6.3, this.width / 3.3)
  }
  get focus() {
    return this.mobile
      ? [this.width / 2, this.height * (document.body.classList.contains('panel-open') ? 0.31 : 0.48)]
      : [(this.width + Math.min(365, this.width * 0.32)) * 0.5, this.height * 0.5]
  }
  home(now = false) {
    const s = this.mobile
      ? Math.max(272, this.height / 2.33)
      : Math.min(Math.max(277, this.height / 2.39), this.width / 2.82)
    const offset = this.mobile ? 0 : Math.min(this.width * 0.105, 140)
    this.fly(35.23 - offset / (s * 0.91), this.mobile ? 31.779 - (this.height * 0.19) / s : 32.192, s, now)
    this.atHome = true
  }
  go(x, y, extent, now = false) {
    const [cx, cy] = this.focus
    const s = clamp(
      Math.min(this.height, this.mobile ? this.width * 1.4 : (this.width - 328) * 1.42) / extent,
      this.minScale,
      340000,
    )
    this.fly(x - (cx - this.width / 2) / (0.91 * s), y + (cy - this.height / 2) / s, s, now)
  }
  showRoute(route) {
    const coords = routes.find(([name]) => name === route.name)[2]
    const xs = coords.filter((_, i) => i % 2 === 0),
      ys = coords.filter((_, i) => i % 2 !== 0)
    const west = Math.min(...xs),
      east = Math.max(...xs),
      south = Math.min(...ys),
      north = Math.max(...ys)
    const [cx, cy] = this.focus
    const width = this.mobile ? this.width : this.width - Math.min(365, this.width * 0.32)
    const s = Math.min(
      (width * 0.8) / (east - west),
      (this.height * (this.mobile ? 0.38 : 0.82)) / (north - south),
    )
    this.fly(
      (east + west) / 2 - (cx - this.width / 2) / (0.91 * s),
      (south + north) / 2 + (cy - this.height / 2) / s,
      s,
    )
  }
  reveal(p, detail = false) {
    const [x, y] = this.project(p.x, p.y)
    if (
      !detail &&
      x > (this.mobile ? 48 : 394) &&
      x < this.width - 118 &&
      y > 92 &&
      y < this.height * (this.mobile ? 0.51 : 0.89)
    )
      return
    let s = this.scale
    if (detail)
      s = p.city
        ? 76000
        : p.type === 'water'
          ? Math.max(660, Math.min(1750, s))
          : Math.max(1050, Math.min(3800, s))
    const [cx, cy] = this.focus
    this.fly(p.x - (cx - this.width / 2) / (0.91 * s), p.y + (cy - this.height / 2) / s, s)
  }
  fly(x, y, s, now = false) {
    this.atHome = false
    cancelAnimationFrame(this.tween)
    this.events.hideTip()
    const start = performance.now(),
      sx = this.x,
      sy = this.y,
      ss = this.scale
    const duration = now || !ss || matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 610
    const step = (t) => {
      const progress = duration ? clamp((t - start) / duration, 0, 1) : 1
      const k = progress * progress * (3 - 2 * progress)
      this.scale = progress === 1 ? s : ss * Math.pow(s / ss, k)
      this.x = progress === 1 ? x : sx + (x - sx) * k
      this.y = progress === 1 ? y : sy + (y - sy) * k
      this.invalidate()
      if (progress < 1) this.tween = requestAnimationFrame(step)
    }
    step(start)
  }
  project(lon, lat) {
    return [(lon - this.x) * this.sx + this.width / 2, (this.y - lat) * this.scale + this.height / 2]
  }
  world(x, y) {
    return [this.x + (x - this.width / 2) / this.sx, this.y - (y - this.height / 2) / this.scale]
  }
  invalidate() {
    if (!this.frame) this.frame = requestAnimationFrame(this.draw)
  }
  zoom(factor, cx = this.width / 2, cy = this.height / 2) {
    this.interrupt()
    const [x, y] = this.world(cx, cy)
    // Only user zoom crosses into 3D. Guided stops and searches stay on the plan.
    if (factor > 1 && this.scale * factor >= enterScale && inCity(x, y) && this.events.enterCity(x, y)) return true
    this.scale = clamp(this.scale * factor, this.minScale, 340000)
    this.x = x - (cx - this.width / 2) / this.sx
    this.y = y + (cy - this.height / 2) / this.scale
    this.invalidate()
  }
  interrupt() {
    cancelAnimationFrame(this.tween)
    this.atHome = false
    this.events.hideTip()
  }
  pan(dx, dy) {
    this.interrupt()
    this.x -= dx / this.sx
    this.y += dy / this.scale
    this.invalidate()
  }
  listen() {
    const c = this.canvas,
      touches = new Map()
    let start,
      drag = false
    const point = (e) => {
      let box = c.getBoundingClientRect()
      return [e.clientX - box.left, e.clientY - box.top]
    }
    const pinch = () => {
      const [a, b] = touches.values()
      return [Math.hypot(a[0] - b[0], a[1] - b[1]), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
    }
    c.onwheel = (e) => {
      e.preventDefault()
      this.zoom(Math.exp(-clamp(e.deltaY * (e.deltaMode ? 18 : 1), -270, 270) * 0.0026), ...point(e))
    }
    c.onpointerdown = (e) => {
      if (e.button !== 0) return
      c.setPointerCapture(e.pointerId)
      this.interrupt()
      start = point(e)
      touches.set(e.pointerId, start)
      drag = touches.size > 1
      c.style.cursor = 'grabbing'
    }
    c.onpointermove = (e) => {
      const p = point(e),
        prev = touches.get(e.pointerId)
      if (!prev) {
        if (e.pointerType === 'touch') return
        const hit = this.hit(...p)
        c.style.cursor = hit ? 'pointer' : 'grab'
        this.events.hover(hit, ...p)
        return
      }
      if (touches.size === 2) {
        const [d, x, y] = pinch()
        touches.set(e.pointerId, p)
        const [dist, nx, ny] = pinch()
        if (this.zoom(dist / (d || 1), x, y)) {
          touches.clear()
          return
        }
        this.pan(nx - x, ny - y)
        return
      }
      if (!drag && Math.hypot(p[0] - start[0], p[1] - start[1]) < 4) return
      drag = true
      this.pan(p[0] - prev[0], p[1] - prev[1])
      touches.set(e.pointerId, p)
    }
    c.onpointerup = (e) => {
      if (!touches.has(e.pointerId)) return
      touches.delete(e.pointerId)
      c.style.cursor = 'grab'
      if (!drag) this.events.click(this.hit(...point(e)))
    }
    c.onpointercancel = (e) => touches.delete(e.pointerId)
    c.onpointerleave = () => this.events.hideTip()
    c.ondblclick = (e) => this.zoom(1.85, ...point(e))
    c.onkeydown = (e) => {
      const delta = { ArrowLeft: [65, 0], ArrowRight: [-65, 0], ArrowUp: [0, 65], ArrowDown: [0, -65] }[e.key]
      if (delta) {
        this.pan(...delta)
        e.preventDefault()
      }
      if (['+', '='].includes(e.key)) this.zoom(1.6)
      if (e.key === '-') this.zoom(0.625)
    }
  }
  hit(x, y) {
    const h = this.hits?.find(({ box: [l, t, r, b] }) => x >= l && x <= r && y >= t && y <= b)
    if (h) return h.item
    if (this.paths) {
      for (const [path, item] of this.paths) {
        if (this.ctx.isPointInStroke(path, x * this.dpr, y * this.dpr)) return item
      }
    }
  }
  background() {
    const ctx = this.ctx,
      [x, y] = this.project(32, 35),
      s = this.scale,
      w = 6 * this.sx,
      h = s * 8
    ctx.fillStyle = '#e7d7b4'
    ctx.fillRect(0, 0, this.width, this.height)
    if (!this.overview.naturalWidth) return
    ctx.save()
    if (!this.layers.relief) ctx.filter = 'saturate(.3) brightness(1.12)'
    ctx.drawImage(this.overview, x, y, w, h)
    // Clamp the outer margin to the atlas edge at very wide aspect ratios.
    if (x > 0) ctx.drawImage(this.overview, 0, 0, 2, this.overview.height, 0, y, x + 1, h)
    if (x + w < this.width)
      ctx.drawImage(
        this.overview,
        this.overview.width - 2,
        0,
        2,
        this.overview.height,
        x + w - 1,
        y,
        this.width - x - w + 1,
        h,
      )
    if (s > 590) {
      for (let lon = 32; lon < 38; lon++)
        for (let lat = 28; lat <= 35; lat++) {
          const [u, v] = this.project(lon, lat)
          if (u > this.width || v > this.height || u + this.sx < 0 || v + s < 0) continue
          const file = `/relief/${lon}-${lat}.webp`
          if (!terrainCache.has(file)) terrainCache.set(file, this.image(file))
          const img = terrainCache.get(file)
          if (img.naturalWidth) ctx.drawImage(img, u, v, this.sx + 0.25, s + 0.25)
        }
    }
    ctx.restore()
    if (s > 9500) {
      const [u, v] = this.project(35.2, 31.81)
      if (u < this.width && u + this.sx * 0.07 > 0 && v < this.height && v + s * 0.07 > 0) {
        this.local ??= this.image('/jerusalem.webp')
        if (this.local.naturalWidth) {
          ctx.save()
          ctx.globalAlpha = clamp((s - 9500) / 8000, 0, 1)
          ctx.drawImage(this.local, u, v, 0.07 * this.sx, 0.07 * s)
          ctx.restore()
        }
      }
    }
  }
  stroke(coords, color, width, dash = [], smooth = true, fill) {
    const ctx = this.ctx,
      path = new Path2D(),
      points = []
    for (let i = 0; i < coords.length; i += 2) points.push(this.project(coords[i], coords[i + 1]))
    path.moveTo(...points[0])
    for (let i = 1; i < points.length; i++) {
      const [x, y] = points[i],
        next = points[i + 1]
      if (smooth && next) path.quadraticCurveTo(x, y, (x + next[0]) / 2, (y + next[1]) / 2)
      else path.lineTo(x, y)
    }
    if (fill) {
      ctx.fillStyle = fill
      ctx.fill(path)
    }
    ctx.strokeStyle = color
    ctx.lineWidth = width
    ctx.setLineDash(dash)
    ctx.stroke(path)
    ctx.setLineDash([])
    return path
  }
  geography() {
    const s = this.scale,
      c = this.ctx
    if (this.layers.water && s < 21000)
      for (const [name, pts] of rivers) {
        const main = name === 'Jordan River',
          coords = []
        for (let i = 0; i < pts.length - 2; i += 2) {
          const [x, y, a, b] = pts.slice(i, i + 4)
          const count = Math.ceil(Math.hypot(a - x, b - y) * 135)
          for (let j = 0; j < count; j++) {
            const t = j / count,
              w = j + i * 37
            coords.push(
              x + (a - x) * t + 0.0045 * Math.sin(w * 2.74),
              y + (b - y) * t + 0.0034 * Math.cos(w * 1.8),
            )
          }
        }
        const lw = clamp(s / 260, 1, 3) * (main ? 2.05 : 1.04)
        this.stroke(coords, '#faf3d485', lw + 1.35)
        const path = this.stroke(coords, main ? '#3586a0' : '#558e9c', lw)
        this.paths.push([path, byName[name]])
      }
    if (this.layers.routes && s < 14500) {
      for (const [name, lesson, coords] of routes) {
        const active = this.route?.name === name
        if (
          !active &&
          s < 520 &&
          [
            'Sorek approach',
            'Elah approach',
            'Guvrin approach',
            'Lachish approach',
            'Dothan Pass',
            'Lower Galilee crossing',
          ].includes(name)
        )
          continue
        const width = active ? 4 : clamp(s / 215, 1.5, 2.4)
        this.stroke(coords, active ? '#fff8dc' : '#fff1cd99', width + 1.6)
        const path = this.stroke(coords, active ? '#b03210' : '#a54f2dee', width, active ? [] : [5.4, 4.1])
        this.paths.push([path, { name, lesson: lesson - 1, route: true, description: routeNotes[name] }])
      }
    }
    if (s > 10000) {
      for (const pts of valleys) {
        this.stroke(pts, '#8e764138', s * 0.00085)
        this.stroke(pts, '#725c3699', 1.25, [4, 4])
      }
      this.stroke(cityWall, '#67462d', 4, [], false, '#ffecca88')
      this.stroke(platform, '#75573e', 2.5, [], false, '#e3bd86cc')
      // The cardo, western entrance and approaches on the sites sheet.
      if (this.layers.routes)
        for (const road of [
          [35.22957, 31.78129, 35.23105, 31.77915, 35.23106, 31.77499, 35.231, 31.77366],
          [35.22778, 31.77659, 35.2311, 31.77665, 35.2344, 31.77693],
          [35.23105, 31.77915, 35.23378, 31.7795, 35.23417, 31.78005],
          [35.23381, 31.78299, 35.23417, 31.78005, 35.23704, 31.7808, 35.2397, 31.78062, 35.24666, 31.78125],
          [35.22633, 31.7794, 35.2297, 31.77858, 35.2311, 31.77865],
          [35.23413, 31.77481, 35.23458, 31.77585, 35.2344, 31.77693],
        ]) {
          this.stroke(road, '#fbf0d7', 5, [], false)
          this.stroke(road, '#ad663d', 1.8, [5, 3], false)
        }
      for (const n of [
        'Pool of Israel',
        'Pool of Bethesda',
        'Pool of Siloam',
        "Hezekiah's (Tower) Pool",
        "Serpent's Pool",
        'Moat and Pool',
      ]) {
        const { x, y } = byName[n],
          w = 0.00026,
          h = 0.00037
        this.stroke(
          [x - w, y + h, x + w, y + h, x + w, y - h, x - w, y - h, x - w, y + h],
          '#4a7677',
          1.3,
          [],
          false,
          '#8ebcc4',
        )
      }
      for (const name of [
        'Damascus Gate',
        'Jaffa Gate',
        'Eastern Gate',
        'Dung Gate',
        'New Gate',
        "Herod's Gate",
        'Zion Gate',
        "Stephen's (Lion's) Gate",
      ]) {
        const { x, y } = byName[name],
          [a, b] = this.project(x, y)
        c.fillStyle = '#f8dcab'
        c.strokeStyle = '#79512d'
        c.lineWidth = 2
        c.fillRect(a - 6, b - 6, 12, 12)
        c.strokeRect(a - 6, b - 6, 12, 12)
      }
      for (const [name, pts] of Object.entries(lines)) {
        const water = name.includes('Hezekiah') || name.includes('Channel')
        if (water && !this.layers.water) continue
        this.stroke(pts.flat(), water ? '#377f99' : '#865e40', 2.4, [], false)
      }
    }
    if (this.ship.naturalWidth && s > 160 && s < 850) {
      const [x, y] = this.project(34.19, 32.74)
      const w = clamp(s * 0.31, 66, 138)
      c.save()
      c.globalAlpha = 0.81
      c.drawImage(this.ship, x - w / 2, y - w * 0.4, w, w * 0.737)
      c.restore()
    }
  }
  intersects(box) {
    return this.occupied.some((b) => box[0] < b[2] && box[2] > b[0] && box[1] < b[3] && box[3] > b[1])
  }
  label(
    text,
    x,
    y,
    {
      size = 15,
      font = 'Atlas',
      weight = 600,
      color = '#302d24',
      spacing = 0,
      angle = 0,
      italic = false,
      halo = '#fff4d8ee',
      line = 3.3,
      align = 'center',
      force = false,
      allow = false,
      item,
      gap = 2,
    } = {},
  ) {
    if (x < -180 || x > this.width + 180 || y < -140 || y > this.height + 140) return
    const c = this.ctx
    c.font = `${italic ? 'italic ' : ''}${weight} ${size}px ${font}`
    c.letterSpacing = spacing + 'px'
    const w = c.measureText(text).width,
      r = (angle * Math.PI) / 180,
      mid = x + ((align === 'center' ? 0 : align === 'left' ? 1 : -1) * w) / 2
    const dx = (Math.abs(w * Math.cos(r)) + Math.abs(size * Math.sin(r))) / 2 + gap,
      dy = (Math.abs(w * Math.sin(r)) + Math.abs(size * Math.cos(r))) / 2 + gap
    const box = [mid - dx, y - dy, mid + dx, y + dy]
    if (!force && this.intersects(box)) return false
    if (!allow) this.occupied.push(box)
    if (item) this.hits.push({ box, item })
    c.save()
    c.translate(x, y)
    c.rotate(r)
    c.textAlign = align
    c.textBaseline = 'middle'
    c.fillStyle = color
    if (line) {
      c.lineWidth = line
      c.strokeStyle = halo
      c.strokeText(text, 0, 0)
    }
    c.fillText(text, 0, 0)
    c.restore()
    return true
  }
  regional() {
    const s = this.scale,
      wide = this.width >= 1050
    if (this.layers.water && s < 5000) {
      for (const name of mainWater) {
        const p = byName[name]
        let [x, y] = this.project(p.x, p.y)
        if (p === this.selected) continue
        if (name === 'Mediterranean Sea') {
          if (s < 255 || s > 750 || !wide || (document.body.classList.contains('panel-open') && x < 435)) continue
          ;[x, y] = this.project(34.25, 32.35)
          for (const [i, t] of ['Mediterranean', 'Sea'].entries())
            this.label(t, x, y + i * 33, {
              size: clamp(s * 0.061, 21, 28),
              weight: 500,
              italic: true,
              color: '#245f75',
              line: 0,
              spacing: 2.5,
              item: p,
            })
        } else if (name === 'Sea of Galilee') {
          if (s < 920) x += s * 0.081 + 55
          this.label(name, x, y, {
            size: s < 740 ? 16 : 20,
            italic: true,
            weight: 600,
            color: '#256580',
            halo: s < 920 ? '#fff4d8ce' : '#c5e3dc',
            line: 3,
            item: p,
          })
        } else if (name === 'Dead Sea') {
          this.label(name, x, y, {
            angle: -78,
            size: clamp(s * 0.049, 14, 23),
            italic: true,
            spacing: 1.7,
            color: '#174f63',
            halo: '#aed6d6',
            line: 2,
            item: p,
          })
        } else if (s > 235) {
          this.label(name, x + 17, y + 2, {
            angle: -87,
            size: 15,
            italic: true,
            spacing: 1,
            color: '#23657b',
            halo: '#fff3d1',
            line: 3,
            item: p,
          })
        }
      }
    }
    if (!this.layers.regions) return
    for (const [name, lon, lat, lesson, angle] of regionLabels) {
      const [a, b] = labelsAtScale[name] || [0, 1900]
      if (s < a || s > b) continue
      const [x, y] = this.project(lon, lat),
        size = name.length >= 9 ? 13 : clamp(s * 0.05, 15, 25)
      this.label(name, x, y, {
        size,
        weight: 650,
        color: lesson === 0 ? '#846540' : '#4a5231',
        spacing: name.length >= 9 ? 2.4 : 4,
        halo: '#fff0ca8a',
        line: 2.5,
        angle,
        item: { name, lesson, regional: true },
      })
    }
    if (this.layers.water && s > 305 && s < 2800) {
      for (const name of ['Yarmuk', 'Arnon', 'Jabbok', 'Kishon', 'Yarkon']) {
        const p = byName[name]
        if (p === this.selected || (s < 660 && ['Kishon', 'Yarkon'].includes(name))) continue
        const [x, y] = this.project(p.x, p.y)
        this.label(name, x + 22, y - 19, {
          size: 13.5,
          italic: true,
          color: '#356d79',
          weight: 500,
          angle: -10,
          halo: '#fff3d1',
          line: 2.6,
          item: p,
        })
      }
    }
  }
  pin(x, y) {
    const c = this.ctx
    c.save()
    c.translate(x, y)
    for (const [r, col] of [
      [20, '#a5371926'],
      [12, '#b14c253d'],
    ]) {
      c.beginPath()
      c.arc(0, 0, r, 0, Math.PI * 2)
      c.fillStyle = col
      c.fill()
    }
    c.shadowColor = '#54220c50'
    c.shadowBlur = 5
    c.shadowOffsetY = 2
    c.fillStyle = '#bd4d27'
    c.strokeStyle = '#fff9e9'
    c.lineWidth = 2.5
    c.beginPath()
    c.moveTo(0, 0)
    c.bezierCurveTo(-2, -4, -16, -16, -16, -26)
    c.arc(0, -26, 16, Math.PI, 2 * Math.PI)
    c.bezierCurveTo(16, -16, 2, -4, 0, 0)
    c.fill()
    c.stroke()
    c.shadowBlur = 0
    c.shadowOffsetY = 0
    c.fillStyle = '#fff7de'
    c.beginPath()
    c.arc(0, -26, 6, 0, Math.PI * 2)
    c.fill()
    c.restore()
  }
  markers() {
    const s = this.scale,
      c = this.ctx,
      selected = this.selected
    if (selected) {
      const [x, y] = this.project(selected.x, selected.y)
      this.pin(x, y)
      this.hits.push({ box: [x - 18, y - 46, x + 18, y + 7], item: selected })
      this.occupied.push([x - 18, y - 46, x + 18, y + 6])
      const left = x > this.width - 178
      this.label(selected.name, x + (left ? -22 : 22), y - (selected.name === 'Jerusalem' && s < 330 ? 5 : 10), {
        weight: 740,
        size: 22,
        color: '#892f18',
        halo: '#fff3d6',
        line: 4.6,
        align: left ? 'right' : 'left',
        force: true,
        item: selected,
      })
    }
    this.regional()
    for (const p of sorted) {
      const r = rank(p),
        mount = p.type === 'mountain'
      if (mount ? !this.layers.mountains : !this.layers.places) continue
      if (p === selected || p.type === 'water' || (p.city && s < 12300) || (p.name === 'Jerusalem' && s > 15000))
        continue
      if (
        (s < 185 && r > 16) ||
        (s < 245 && r > 25) ||
        (s < 480 && r > 46) ||
        (s < 670 && r > 90 && !mount) ||
        (s < 890 && p.type === 'valley')
      )
        continue
      const [x, y] = this.project(p.x, p.y)
      if (x < -6 || y < -6 || x > this.width + 6 || y > this.height + 6) continue
      const box = [x - 5, y - 5, x + 5, y + 5]
      if (this.intersects(box) && !(p.name === 'Jericho' && selected?.name === 'Jerusalem' && s >= 275)) continue
      const major = r < 16 || (p.city && p.refs.length),
        size = major ? 16.5 : s < 525 ? 14.5 : 15
      const dir = west.includes(p.name) ? -1 : 1,
        top = p.name === 'Jericho' && s < 610
      const options = top
        ? [
            [0, -16],
            [dir * 10, 0],
            [-dir * 10, 0],
          ]
        : [
            [dir * 10, 0],
            [-dir * 10, 0],
            [0, -17],
            [0, 17],
          ]
      let shown = false
      for (const [dx, dy] of options) {
        const text = mount && s < 600 ? p.name.replace('Mount ', 'Mt. ') : p.name
        shown = this.label(text, x + dx, y + dy, {
          align: dx === 0 ? 'center' : dx > 0 ? 'left' : 'right',
          weight: major ? 705 : 600,
          size,
          italic: mount || p.type === 'valley',
          halo: '#fff3d7',
          line: 3.6,
          item: p,
          gap: 1.7,
        })
        if (shown) break
      }
      if (!shown && r >= 30 && s < 1050 && !mount) continue
      this.occupied.push(box)
      this.hits.push({ box: [x - 9, y - 9, x + 9, y + 9], item: p })
      c.save()
      c.translate(x, y)
      c.strokeStyle = '#fff8df'
      c.fillStyle = '#463728'
      c.lineWidth = 2
      c.beginPath()
      if (mount) {
        c.moveTo(-7, 5)
        c.lineTo(0, -7)
        c.lineTo(7, 5)
        c.closePath()
      } else c.arc(0, 0, major ? 5.1 : 4.1, 0, Math.PI * 2)
      c.stroke()
      c.fill()
      if (major && !mount) {
        c.fillStyle = '#fff2cf'
        c.beginPath()
        c.arc(0, 0, 1.8, 0, Math.PI * 2)
        c.fill()
      }
      c.restore()
    }
  }
  draw() {
    this.frame = 0
    this.hits = []
    this.occupied = []
    this.paths = []
    const c = this.ctx
    c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0)
    c.lineJoin = 'round'
    c.lineCap = 'round'
    const padX = Math.min(3, this.width / (2 * this.sx)),
      padY = Math.min(4, this.height / (2 * this.scale))
    this.x = clamp(this.x, 32 + padX, 38 - padX)
    this.y = clamp(this.y, 27 + padY, 35 - padY)
    this.background()
    this.geography()
    this.markers()
    c.lineWidth = 10
    const perKm = this.sx / (111.32 * Math.cos((this.y * Math.PI) / 180))
    const distance =
      [0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 25, 50, 100, 200, 500]
        .filter((n) => n * perKm < 107)
        .at(-1) || 0.01
    this.events.scale(distance * perKm, distance >= 1 ? distance + ' km' : distance * 1000 + ' m')
  }
}
