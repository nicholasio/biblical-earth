import grid from './heights.json' with { type: 'json' }
import { byName } from '../atlas.js'

// Local metres, east = +X, south = +Z. Origin near the Temple Mount.
export const project = (lon, lat) => [(lon - 35.2355) * 94650, (31.778 - lat) * 111000]
export const clamp = (x, a, b) => Math.min(b, Math.max(a, x))
export const mix = (a, b, t) => a + (b - a) * t
export const inCity = (lon, lat) => {
  const [x, z] = project(lon, lat)
  return x > -1180 && x < 1270 && z > -970 && z < 1280
}
export const enterScale = 125000
let heights
export function ground(x, z) {
  if (!heights) heights = new DataView(Uint8Array.from(atob(grid.data), (c) => c.charCodeAt(0)).buffer)
  const n = grid.size,
    u = clamp(x / grid.step + (n - 1) / 2, 0, n - 1.001),
    v = clamp(z / grid.step + (n - 1) / 2, 0, n - 1.001)
  const i = Math.floor(u),
    j = Math.floor(v),
    p = (j * n + i) * 2
  const row = (k) => mix(heights.getInt16(k, true), heights.getInt16(k + 2, true), u - i)
  return mix(row(p), row(p + n * 2), v - j) / 4
}

// The platform's long sides run slightly east of south on sheet 10b.
export const angle = 0.12
export const toTemple = (x, z) => [
  (x - 25) * Math.cos(angle) - z * Math.sin(angle),
  (x - 25) * Math.sin(angle) + z * Math.cos(angle),
]
export const onTemple = (x, z, pad = 0) => {
  const [u, v] = toTemple(x, z)
  return Math.abs(u) < 144 + pad && Math.abs(v + 16) < 243 + pad
}

// Viewpoints are tied to the atlas pins, not a separate set of city coordinates.
const views = [
  ['Temple Mount', 250, 1.08, 0.34, 43],
  ['Antonia', 255, 2.51, 0.5, 26],
  ['Pool of Bethesda', 190, 2.42, 0.55, 2],
  ["Herod's Palace", 350, 1.14, 0.48, 10],
  ['Western Hill', 430, -0.57, 0.5, 15],
  ['Western Wall', 170, -0.94, 0.24, 10],
  ['Ophel Excavations', 330, 1.07, 0.58, 7],
  ['Gihon Spring', 190, 1.37, 0.34, 5],
  ['Pool of Siloam', 210, 0.53, 0.38, 5],
  ['Kidron Valley', 530, 0.78, 0.4, 15],
  ['Mount of Olives', 620, 1.6, 0.26, 12],
  ['Hinnom Valley', 485, -0.3, 0.47, 5],
]
export const sites = views.map(([name, range, yaw, pitch, height]) => {
  const p = byName[name],
    [x, z] = project(p.x, p.y)
  return { name, x, z, y: ground(x, z) + height, range, yaw, pitch, description: p.description }
})
export const overview = { name: 'City overview', x: -100, z: 80, y: 18, range: 1020, yaw: 1.02, pitch: 0.47 }
