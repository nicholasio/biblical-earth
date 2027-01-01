import * as T from 'three'
import { buildCity } from './model.js'
import { sites, overview, ground, project, clamp, mix } from './geography.js'
import './view.css'

const motionKeys = ['w', 'a', 's', 'd', 'q', 'e', 'arrowleft', 'arrowright', 'arrowup', 'arrowdown', 'shift']
const directions = ['w', 'a', 's', 'd', 'q', 'e']
const rad = Math.PI / 180
const compact = () => matchMedia('(max-width: 759px)').matches
const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const button = (cmd, label, content, cls = '') =>
  `<button class="${cls}" type="button" title="${label}" aria-label="${label}" data-camera="${cmd}">${content}</button>`

function environment(scene) {
  scene.background = new T.Color(0xf4dfbd)
  scene.fog = new T.FogExp2(0xe8d4b8, 0.000373)
  const sky = new T.Mesh(
    new T.SphereGeometry(8800, 36, 18),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      vertexShader: `varying vec3 direction;void main(){ direction=position; gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.); }`,
      fragmentShader: `varying vec3 direction;
      void main(){vec3 ray=normalize(direction);float t=smoothstep(-.11,.4,ray.y);
      vec3 hue=mix(vec3(.94,.84,.72), vec3(.32,.62,.78), pow(t,.42));
      hue+=vec3(.12,.083,.031)*pow(max(0.,dot(ray,normalize(vec3(-.55,.19,-.66)))),16.);
      float a=atan(ray.x,ray.z);
      float ridge=.025+.019*sin(12.*a)+.012*cos(23.*a)+.004*sin(66.*a)+.002*cos(132.*a);
      float hills=1.-smoothstep(ridge-.002,ridge+.002,ray.y);
      hue=mix(hue,vec3(.78,.74,.64),hills*.64);
      float nearRidge=-.008+.025*cos(7.*a)+.009*sin(29.*a)+.003*sin(84.*a);
      hue=mix(hue,vec3(.87,.78,.67),1.-smoothstep(nearRidge-.003,nearRidge+.003,ray.y));
      gl_FragColor=vec4(hue,1.);}`,
    }),
  )
  sky.renderOrder = 2
  sky.frustumCulled = false
  scene.add(sky)
  scene.add(new T.HemisphereLight(0xe0edff, 0xf5d2af, 1.36))
  const sun = new T.DirectionalLight(0xffe3b8, 3.44)
  sun.position.set(870, 940, -1040)
  sun.castShadow = true
  Object.assign(sun.shadow.camera, { left: -1410, right: 1120, top: 1230, bottom: -1250, near: 50, far: 3370 })
  sun.shadow.camera.updateProjectionMatrix()
  sun.shadow.mapSize.set(2048, 2048)
  sun.shadow.normalBias = 0.45
  sun.shadow.bias = -0.0001
  sun.shadow.radius = 1.1
  scene.add(sun)
  return sky
}

export class CityView {
  constructor(root, icon, onBack) {
    this.root = root
    this.onBack = onBack
    this.keys = new Set()
    this.touches = new Map()
    this.labels = true
    this.step = this.step.bind(this)
    const b = (cmd, title, symbol, cls) => button(cmd, title, icon(symbol, 19), cls)
    root.innerHTML = `<canvas tabindex="0" aria-label="3D Jerusalem. Drag to orbit, scroll to zoom or choose Fly and move with WASD. Escape returns to the map."></canvas>
      <div class="city-labels">${sites.map((s, i) => button('site-' + i, s.name, s.name, 'city-label')).join('')}</div>
      <div class="city-top">
        ${button('back', 'Back to 2D map', `${icon('back')}2D map`, 'float city-back')}
        <div class="city-title"><h2>Jerusalem</h2><span>Late Second Temple era · Illustrative model</span></div>
        <div class="city-options">
          ${button('sights', 'Choose a viewpoint', `${icon('pin')}<span>Viewpoints</span>${icon('down', 15)}`, 'float')}
          ${b('labels', 'Show or hide site labels', 'eye', 'float')}
          ${b('help', '3D navigation help', 'help', 'float')}
        </div>
      </div>
      <div class="city-menu float" hidden>${[overview, ...sites].map((s, i) => button(i ? 'site-' + (i - 1) : 'reset', s.name, icon(i ? 'pin' : 'compass', 16) + s.name)).join('')}</div>
      <section class="city-info float" hidden>${b('close', 'Close description', 'x', 'round')}<h3></h3><p></p></section>
      <section class="city-help float" hidden>${b('close', 'Close help', 'x', 'round')}<h3>Move through Jerusalem</h3><p><b>Orbit</b> · Drag to turn, right-drag or Shift-drag to pan. Pinch or scroll to change distance. Zoom out past the city to return to the map.</p><p><b>Fly</b> · Drag to look around. Double-click or double-tap the landscape to glide down to it. Move with <b>W A S D</b>, ascend with <b>E</b> and descend with <b>Q</b>. Hold Shift to go faster. On touch screens, hold the direction buttons.</p><p>Select a label to approach a landmark. Use the arrow keys to look around, + / − to zoom, or Esc to return.</p><p>Landforms use modern elevation data. The temple, walls, homes and gardens are interpretive, not verified reconstructions.</p></section>
      <div class="city-mode float">${button('orbit', 'Orbit', icon('orbit') + 'Orbit')}${button('fly', 'Fly', icon('fly') + 'Fly')}</div>
      <div class="city-hint"></div>
      <div class="city-zoom">${b('reset', 'Reset to city overview', 'reset', 'float')}<div class="float">${b('plus', 'Zoom closer', 'plus')}${b('minus', 'Zoom farther', 'minus')}</div></div>
      <div class="flight-pad" hidden>${['Forward', 'Left', 'Back', 'Right', 'Down', 'Up'].map((label, i) => button('move-' + directions[i], label, icon(['arrow', 'back', 'arrow', 'arrow', 'down', 'down'][i]), 'float')).join('')}</div>`
    this.canvas = root.querySelector('canvas')
    this.markers = Array.from(root.querySelectorAll('.city-label'))
    this.camera = new T.PerspectiveCamera(46, 1, 0.55, 10000)
    this.scene = new T.Scene()
    this.ready = false
    this.listen()
    this.observer = new ResizeObserver(() => {
      if (this.active) this.resize()
    })
    this.observer.observe(root)
  }
  setup() {
    const gl = this.canvas.getContext('webgl2', {
      alpha: false,
      antialias: true,
      powerPreference: 'high-performance',
    })
    if (!gl) return false
    this.renderer = new T.WebGLRenderer({ canvas: this.canvas, context: gl, antialias: true, alpha: false })
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = T.PCFShadowMap
    this.renderer.shadowMap.autoUpdate = false
    this.renderer.shadowMap.needsUpdate = true
    this.sky = environment(this.scene)
    this.clearance = buildCity(this.scene, () => this.invalidate())
    this.ready = true
    return true
  }
  get active() {
    return !this.root.hidden
  }
  get menu() {
    return this.root.querySelector('.city-menu')
  }
  get help() {
    return this.root.querySelector('.city-help')
  }
  get info() {
    return this.root.querySelector('.city-info')
  }
  open(lon, lat, fromZoom) {
    if (!this.ready && !this.setup()) return false
    this.root.hidden = false
    this.resize()
    this.closeMenus()
    this.info.hidden = true
    this.flight = false
    this.updateMode()
    this.backLock = performance.now() + 850
    this.canvas.focus({ preventScroll: true })
    const [x, z] = project(lon, lat)
    const home = { ...overview, range: compact() ? 1320 : overview.range }
    let view = home
    if (fromZoom) {
      const center = Math.hypot(x + 282, z + 158) < 115
      const near = sites.find((s) => Math.hypot(x - s.x, z - s.z) < 82)
      if (!center)
        view = near
          ? { ...near, range: Math.max(400, near.range), pitch: 0.52 }
          : { x, z, y: ground(x, z) + 12, range: 620, yaw: 0.86, pitch: 0.56 }
    }
    this.state = { ...view, range: view.range * 1.22, pitch: 0.93 }
    this.go(view)
    return true
  }
  close() {
    if (!this.active) return
    this.root.hidden = true
    this.resetInput()
    cancelAnimationFrame(this.frame)
    this.frame = 0
    this.transition = null
    this.onBack()
  }
  resize() {
    const w = this.root.clientWidth,
      h = this.root.clientHeight
    if (!w || !h) return
    this.w = w
    this.h = h
    this.camera.aspect = w / h
    this.camera.updateProjectionMatrix()
    this.renderer.setPixelRatio(Math.min(1.6, devicePixelRatio, Math.sqrt(2350000 / (w * h))))
    this.renderer.setSize(w, h, false)
    this.invalidate()
  }
  resetInput() {
    this.touches.clear()
    this.keys.clear()
    this.canvas.style.cursor = 'grab'
  }
  closeMenus() {
    this.menu.hidden = true
    this.help.hidden = true
  }
  invalidate() {
    if (this.active && !this.frame) this.frame = requestAnimationFrame(this.step)
  }
  updateMode() {
    for (const [name, selected] of [
      ['fly', this.flight],
      ['orbit', !this.flight],
      ['labels', this.labels],
    ])
      this.root.querySelector(`[data-camera="${name}"]`).setAttribute('aria-pressed', selected)
    this.root.querySelector('.city-hint').innerHTML = this.flight
      ? '<b>W A S D</b> Move &nbsp; · &nbsp; <b>Q E</b> Down / up &nbsp; · &nbsp; Drag to look'
      : 'Drag to orbit &nbsp; · &nbsp; Scroll to zoom &nbsp; · &nbsp; Double-click to fly here'
    this.root.querySelector('.flight-pad').hidden = !this.flight
  }
  go(target) {
    const start = { ...this.state },
      end = { ...target }
    if (this.flight) start.range = 0
    this.keys.clear()
    this.flight = false
    this.updateMode()
    start.yaw = end.yaw + Math.atan2(Math.sin(start.yaw - end.yaw), Math.cos(start.yaw - end.yaw))
    this.transition = { start, end, time: performance.now(), duration: reduce() ? 0 : 1050 }
    this.invalidate()
  }
  choose(i) {
    const site = sites[i]
    this.closeMenus()
    this.info.hidden = false
    this.info.querySelector('h3').textContent = site.name
    this.info.querySelector('p').textContent = site.description
    this.go({ ...site, range: site.range * (compact() ? 1.32 : 1) })
  }
  landAt(clientX, clientY) {
    // March the pointer ray against the same terrain and roof heights that
    // keep a flying camera above the city. Sky clicks have no destination.
    const bounds = this.canvas.getBoundingClientRect(),
      eye = this.camera.position
    const ray = new T.Vector3(
      (2 * (clientX - bounds.left)) / this.w - 1,
      1 - (2 * (clientY - bounds.top)) / this.h,
      0.5,
    )
      .unproject(this.camera)
      .sub(eye)
      .normalize()
    for (let d = 3; d < 3200; d += 2) {
      const x = eye.x + ray.x * d,
        z = eye.z + ray.z * d
      if (x < -1610 || x > 1530 || z < -1330 || z > 1680) break
      const y = this.clearance(x, z)
      if (eye.y + ray.y * d > y) continue
      const end = { x, y: y + 7, z, yaw: this.state.yaw, pitch: 0.09, range: 0 }
      this.keys.clear()
      this.info.hidden = true
      this.mode(true)
      this.transition = { start: { ...this.state }, end, time: performance.now(), duration: reduce() ? 0 : 1250 }
      this.invalidate()
      break
    }
  }
  mode(fly) {
    if (this.flight === fly) return
    this.transition = null
    this.keys.clear()
    this.info.hidden = true
    const s = this.state,
      p = this.camera.position
    if (fly) {
      Object.assign(s, { x: p.x, y: p.y, z: p.z })
    } else {
      s.pitch = Math.max(0.12, s.pitch)
      s.range = clamp((p.y - ground(p.x, p.z)) / Math.sin(s.pitch), 25, 1150)
      const flat = s.range * Math.cos(s.pitch)
      s.x = p.x - flat * Math.sin(s.yaw)
      s.z = p.z - flat * Math.cos(s.yaw)
      s.y = Math.max(ground(s.x, s.z) + 6, p.y - s.range * Math.sin(s.pitch))
    }
    this.flight = fly
    this.updateMode()
    this.invalidate()
  }
  zoom(factor) {
    this.transition = null
    const s = this.state
    if (this.flight) {
      const speed = clamp(s.y - ground(s.x, s.z), 25, 420)
      this.move(0, Math.log(factor) * speed, 0, true)
    } else {
      const distance = s.range / factor
      if (distance > 1830 && performance.now() > this.backLock) {
        this.close()
        return
      }
      s.range = clamp(distance, 18, 1800)
    }
    this.invalidate()
  }
  rotate(dx, dy) {
    const s = this.state
    this.transition = null
    s.yaw -= dx
    s.pitch = clamp(s.pitch + dy, this.flight ? -1.48 : 0.04, 1.51)
    this.invalidate()
  }
  move(right, forward, up = 0, alongSight = false) {
    const s = this.state,
      travel = alongSight ? forward * Math.cos(s.pitch) : forward
    const oldFloor = ground(s.x, s.z)
    s.x = clamp(s.x + right * Math.cos(s.yaw) - travel * Math.sin(s.yaw), -1610, 1530)
    s.z = clamp(s.z - right * Math.sin(s.yaw) - travel * Math.cos(s.yaw), -1330, 1680)
    if (this.flight) {
      s.y = clamp(s.y + up - (alongSight ? forward * Math.sin(s.pitch) : 0), this.clearance(s.x, s.z) + 3, 1300)
    } else s.y = clamp(s.y - oldFloor, 4, 70) + ground(s.x, s.z)
    this.invalidate()
  }
  step(now) {
    this.frame = 0
    if (!this.active) return
    const s = this.state,
      dt = clamp((now - (this.last || now - 16)) / 1000, 0.001, 0.08)
    this.last = now
    if (this.transition) {
      const { start, end, time, duration } = this.transition
      const t = duration ? clamp((now - time) / duration, 0, 1) : 1,
        k = t * t * (3 - 2 * t)
      for (const key of ['x', 'y', 'z', 'yaw', 'pitch', 'range']) s[key] = mix(start[key], end[key], k)
      const lift = Math.sin(k * Math.PI) * Math.hypot(start.x - end.x, start.z - end.z)
      if (this.flight) s.y = Math.max(s.y + lift * 0.16, this.clearance(s.x, s.z) + 3)
      else s.range += lift * 0.35
      if (t === 1) this.transition = null
      else this.invalidate()
    }
    if (this.keys.size) {
      const axis = (a, b) => Number(this.keys.has(a)) - Number(this.keys.has(b))
      const speed =
        (this.flight ? clamp((s.y - ground(s.x, s.z)) * 0.86, 18, 340) : s.range * 0.58) *
        dt *
        (this.keys.has('shift') ? 2.4 : 1)
      const dx = axis('arrowright', 'arrowleft'),
        dy = axis('arrowdown', 'arrowup')
      if (dx || dy) this.rotate(dx * 1.47 * dt, dy * dt)
      const right = axis('d', 'a'),
        forward = axis('w', 's'),
        up = axis('e', 'q')
      if (right || forward || up) this.move(right * speed, forward * speed, up * speed)
    }
    const p = this.camera.position
    if (this.flight) p.set(s.x, s.y, s.z)
    else {
      const radius = s.range * Math.cos(s.pitch)
      p.set(s.x + radius * Math.sin(s.yaw), s.y + s.range * Math.sin(s.pitch), s.z + radius * Math.cos(s.yaw))
      p.y = Math.max(p.y, this.clearance(p.x, p.z) + 3)
    }
    if (this.flight) this.camera.rotation.set(-s.pitch, s.yaw, 0, 'YXZ')
    else this.camera.lookAt(s.x, s.y, s.z)
    this.sky.position.copy(p)
    this.renderer.render(this.scene, this.camera)
    this.positionLabels()
  }
  positionLabels() {
    const used = [],
      small = this.w < 760,
      point = new T.Vector3()
    sites.forEach((site, i) => {
      const el = this.markers[i]
      el.hidden = true
      if (!this.labels || used.length >= (small ? 4 : 8)) return
      if (i === 0) point.set(-2, 81, -43)
      else point.set(site.x, site.y + ([2, 7, 8].includes(i) ? 4 : 13), site.z)
      const distance = point.distanceTo(this.camera.position)
      if (distance < 62 || distance > 2380) return
      const eye = this.camera.position
      for (let d = 15; d < distance - 16; d += 15) {
        const t = d / distance
        if (this.clearance(mix(eye.x, point.x, t), mix(eye.z, point.z, t)) > mix(eye.y, point.y, t) + 2) return
      }
      point.project(this.camera)
      const x = ((point.x + 1) * this.w) / 2,
        y = ((1 - point.y) * this.h) / 2
      const half = site.name.length * 3.55 + 16
      if (point.z > 1 || point.z < -1 || x < half + 9 || x > this.w - half - 10 || y < 118 || y > this.h - 72)
        return
      if (used.some(([a, b, w]) => Math.abs(x - a) < half + w + 10 && Math.abs(y - b) < 58)) return
      used.push([x, y, half])
      el.hidden = false
      el.style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px) translate(-50%,-100%)`
    })
  }
  listen() {
    const c = this.canvas,
      touches = this.touches
    const pair = () => {
      const [a, b] = touches.values()
      return [Math.hypot(a.x - b.x, a.y - b.y), (a.x + b.x) / 2, (a.y + b.y) / 2]
    }
    c.oncontextmenu = (e) => e.preventDefault()
    c.ondblclick = (e) => {
      e.preventDefault()
      this.landAt(e.clientX, e.clientY)
    }
    let tap, previousTap
    c.onpointerup = (e) => {
      if (!tap || e.pointerType !== 'touch' || Math.hypot(tap.x - e.clientX, tap.y - e.clientY) > 10) return
      if (
        previousTap &&
        e.timeStamp - previousTap.t < 340 &&
        Math.hypot(e.clientX - previousTap.x, e.clientY - previousTap.y) < 28
      ) {
        e.preventDefault()
        previousTap = null
        this.landAt(e.clientX, e.clientY)
      } else previousTap = { ...tap, t: e.timeStamp }
    }
    c.onpointerdown = (e) => {
      this.closeMenus()
      this.transition = null
      tap = touches.size ? null : { x: e.clientX, y: e.clientY }
      touches.set(e.pointerId, { x: e.clientX, y: e.clientY })
      c.setPointerCapture(e.pointerId)
      c.style.cursor = 'grabbing'
    }
    c.onpointermove = (e) => {
      const prev = touches.get(e.pointerId)
      if (!prev) return
      const current = { x: e.clientX, y: e.clientY },
        unit = (this.flight ? 150 : this.state.range) / this.h
      if (touches.size === 2) {
        const [d, x, y] = pair()
        touches.set(e.pointerId, current)
        const [n, a, b] = pair()
        this.zoom(clamp(n / (d || 1), 0.7, 1.4))
        this.move((x - a) * unit, (b - y) * unit)
        return
      }
      touches.set(e.pointerId, current)
      const dx = current.x - prev.x,
        dy = current.y - prev.y
      if (e.buttons === 2 || e.shiftKey) this.move(-dx * unit, dy * unit)
      else this.rotate(dx * 0.005, dy * 0.004)
    }
    c.onlostpointercapture = (e) => {
      touches.delete(e.pointerId)
      if (!touches.size) c.style.cursor = 'grab'
    }
    c.onwheel = (e) => {
      e.preventDefault()
      if (performance.now() > this.backLock - 350)
        this.zoom(Math.exp(clamp(-e.deltaY * (e.deltaMode ? 16 : 1) * 0.0021, -0.5, 0.5)))
    }
    this.root.addEventListener('click', (e) => {
      const cmd = e.target.closest('[data-camera]')?.dataset.camera
      if (!cmd || cmd.startsWith('move-')) return
      if (cmd === 'back') {
        this.close()
        return
      }
      if (cmd === 'sights') {
        this.menu.hidden = !this.menu.hidden
        this.help.hidden = true
        return
      }
      if (cmd === 'help') {
        this.help.hidden = !this.help.hidden
        this.menu.hidden = true
        return
      }
      this.closeMenus()
      if (cmd === 'close') this.info.hidden = true
      if (cmd === 'orbit' || cmd === 'fly') this.mode(cmd === 'fly')
      if (cmd === 'reset') {
        this.info.hidden = true
        this.go({ ...overview, range: compact() ? 1320 : overview.range })
      }
      if (cmd === 'labels') {
        this.labels = !this.labels
        this.updateMode()
        this.invalidate()
      }
      if (cmd.startsWith('site-')) this.choose(Number(cmd.slice(5)))
      if (cmd === 'plus' || cmd === 'minus') this.zoom(cmd === 'plus' ? 1.4 : 1 / 1.4)
    })
    this.root.querySelectorAll('[data-camera^="move-"]').forEach((b) => {
      const key = b.dataset.camera.slice(-1)
      const nudge = () => {
        const step = clamp((this.state.y - ground(this.state.x, this.state.z)) * 0.08, 2, 24)
        this.move(
          key === 'a' ? -step : key === 'd' ? step : 0,
          key === 's' ? -step : key === 'w' ? step : 0,
          key === 'q' ? -step : key === 'e' ? step : 0,
        )
      }
      b.onpointerdown = (e) => {
        b.setPointerCapture(e.pointerId)
        nudge()
        this.keys.add(key)
        this.last = performance.now()
        this.invalidate()
      }
      b.onclick = (e) => {
        if (!e.detail) nudge()
      }
      b.onlostpointercapture = () => this.keys.delete(key)
      b.oncontextmenu = (e) => e.preventDefault()
    })
    window.addEventListener('blur', () => this.resetInput())
    window.addEventListener('keydown', (e) => {
      if (
        !this.active ||
        e.target.matches('input') ||
        document.querySelector('dialog[open]') ||
        e.ctrlKey ||
        e.metaKey ||
        e.altKey
      )
        return
      const key = e.key.toLowerCase()
      if (['+', '=', '-'].includes(key)) {
        e.preventDefault()
        this.zoom(key === '-' ? 1 / 1.3 : 1.3)
        return
      }
      if (!motionKeys.includes(key)) return
      e.preventDefault()
      if ((key === 'q' || key === 'e') && !this.flight) this.mode(true)
      if (key !== 'shift') this.transition = null
      if (!this.keys.size) this.last = performance.now()
      this.keys.add(key)
      this.invalidate()
    })
    window.addEventListener('keyup', (e) => this.keys.delete(e.key.toLowerCase()))
  }
}
