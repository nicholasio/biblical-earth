import * as T from 'three'
import { asset } from '../asset.js'
import { ground, onTemple, angle, clamp, mix } from './geography.js'

// An interpretive late Second Temple model. The individual houses, orchards,
// towers and road edges suggest scale rather than excavated footprints.
const limestone = 0xe7c893,
  chalk = 0xffebbf,
  cap = 0xffe5b6,
  ochre = 0xb47746,
  gold = 0xe6a433,
  dark = 0x4f3829
const houses = [0xd7b47d, 0xe6c590, 0xeacb99, 0xcfa675, 0xd7ad79, 0xefcf98, 0xd0ac83]
const roof = [0xecce9e, 0xd7b78a, 0xb77247, 0xe7c696, 0xd2a267]
const olives = [0x697038, 0x77773c, 0x606632, 0x7c8244, 0x8f8a44, 0x535d36]
const streets = [
  [
    [-930, -2010],
    [-627, -905],
    [-553, -375],
    [-462, -181],
    [-418, 129],
    [-391, 339],
    [-393, 508],
    [-272, 754],
    [-153, 848],
    [-67, 850],
  ],
  [
    [-1810, 540],
    [-1050, 354],
    [-730, 162],
    [-466, 144],
    [-310, 130],
    [-115, 122],
  ],
  [
    [-660, 810],
    [-573, 605],
    [-416, 473],
    [-240, 369],
    [-115, 265],
    [8, 244],
    [93, 297],
    [103, 446],
    [42, 566],
    [-55, 765],
    [-67, 850],
  ],
  [
    [-220, -1580],
    [-215, -745],
    [-221, -488],
    [-200, -272],
    [-180, -110],
    [-152, 22],
    [-160, 188],
    [-104, 306],
    [-119, 563],
    [-71, 831],
    [3, 1050],
    [191, 1391],
  ],
  [
    [-553, -375],
    [-214, -446],
    [40, -447],
    [163, -380],
    [262, -239],
    [312, -99],
    [489, -85],
    [662, -215],
    [1056, -361],
    [1757, -438],
  ],
  [
    [-815, -5],
    [-582, -19],
    [-472, -116],
    [-216, -138],
  ],
  [
    [-746, 587],
    [-500, 394],
    [-375, 339],
    [-176, 224],
  ],
  [
    [-965, -1869],
    [-980, -515],
    [-1149, -46],
    [-1300, 562],
    [-998, 977],
    [-630, 1055],
    [-67, 1114],
    [229, 1512],
  ],
  [
    [-442, -1842],
    [199, -876],
    [339, -505],
    [313, -90],
    [277, 205],
    [153, 521],
    [142, 772],
    [21, 1085],
    [320, 1453],
    [1741, 2050],
  ],
  [
    [1039, -1762],
    [903, -1300],
    [1031, -827],
    [1056, -361],
    [824, 11],
    [530, 455],
    [418, 865],
    [737, 1560],
  ],
]
// Schematic earlier southern circuit via the western hill and Siloam rather
// than the present southern wall shown in the multi-period 2D plan.
const circuit = [
  [-158, -201],
  [-353, -220],
  [-536, -347],
  [-640, -261],
  [-739, -91],
  [-752, 147],
  [-785, 366],
  [-740, 629],
  [-641, 809],
  [-365, 848],
  [-171, 890],
  [-38, 891],
  [47, 761],
  [69, 597],
  [118, 480],
  [124, 337],
  [193, 224],
]
function distance(x, z, points) {
  let best = Infinity
  for (let i = 1; i < points.length; i++) {
    const [ax, az] = points[i - 1],
      dx = points[i][0] - ax,
      dz = points[i][1] - az
    const t = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz), 0, 1)
    best = Math.min(best, (x - ax - dx * t) ** 2 + (z - az - dz * t) ** 2)
  }
  return Math.sqrt(best)
}
function interior(x, z) {
  let inside = false
  for (let i = 0, j = circuit.length - 1; i < circuit.length; j = i++) {
    const [a, b] = circuit[i],
      [c, d] = circuit[j]
    if (b > z !== d > z && x < ((c - a) * (z - b)) / (d - b) + a) inside = !inside
  }
  return inside
}

function landscape(scene, refresh) {
  const land = new T.PlaneGeometry(6144, 6144, 256, 256).rotateX(-Math.PI / 2)
  const pos = land.attributes.position
  for (let i = 0; i < pos.count; i++) pos.setY(i, ground(pos.getX(i), pos.getZ(i)))
  land.computeVertexNormals()
  const material = new T.MeshLambertMaterial({ color: 0xd8b682 })
  const hill = new T.Mesh(land, material)
  hill.receiveShadow = true
  scene.add(hill)
  new T.TextureLoader().load(asset('/hills.webp'), (texture) => {
    texture.colorSpace = T.SRGBColorSpace
    texture.anisotropy = 4
    material.map = texture
    material.color.set(0xffffff)
    material.needsUpdate = true
    refresh()
  })
  const pathMat = new T.MeshLambertMaterial({
    color: 0xebcb96,
    side: T.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  })
  const vertices = [],
    indices = []
  streets.forEach((path, i) => {
    const curve = new T.CatmullRomCurve3(path.map(([x, z]) => new T.Vector3(x, 0, z)))
    const count = Math.ceil(curve.getLength() / 6),
      width = i < 5 ? 5 : 3
    for (let j = 0; j <= count; j++) {
      const { x, z } = curve.getPoint(j / count),
        t = curve.getTangent(j / count),
        idx = vertices.length / 3
      for (const sign of [-1, 1]) {
        const a = x + sign * width * t.z,
          b = z - sign * width * t.x
        vertices.push(a, ground(a, b) + 0.38, b)
      }
      if (j) indices.push(idx - 2, idx - 1, idx, idx - 1, idx + 1, idx)
    }
  })
  const paths = new T.BufferGeometry()
  paths.setAttribute('position', new T.Float32BufferAttribute(vertices, 3))
  paths.setIndex(indices)
  paths.computeVertexNormals()
  const mesh = new T.Mesh(paths, pathMat)
  mesh.receiveShadow = true
  scene.add(mesh)
}

// Use local metres, rather than stretching a single stone over a whole wall.
function stoneMaterial() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 512
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = '#baac9b'
  ctx.fillRect(0, 0, 512, 512)
  for (let j = 0; j < 12; j++)
    for (let i = -1; i <= 6; i++) {
      const x = ((i + (j % 2) * 0.5) * 512) / 6,
        y = (j * 512) / 12
      const shade = 229 + Math.round(Math.sin(i * 54 + j * 7) * 14)
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`
      ctx.fillRect(x + 1, y + 1, 84, 41)
      ctx.fillStyle = '#fafafa'
      ctx.fillRect(x + 1, y + 1, 84, 1.7)
    }
  const texture = new T.CanvasTexture(canvas)
  texture.wrapS = texture.wrapT = T.RepeatWrapping
  texture.anisotropy = 2
  const mat = new T.MeshLambertMaterial({ vertexColors: true, map: texture })
  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader.replace(
      '#include <uv_vertex>',
      `
      #include <uv_vertex>
      vec3 dims = vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
      vec2 metres = vec2(abs(normal.x)>.5 ? dims.z : dims.x, abs(normal.y)>.5 ? dims.z : dims.y);
      vMapUv = uv*metres/13.0;`,
    )
  }
  return mat
}

// A few instanced batches keep the whole city navigable on integrated graphics.
function masonry(scene) {
  const geometries = {
    block: new T.BoxGeometry(),
    column: new T.CylinderGeometry(0.45, 0.5, 1, 9),
    tree: new T.IcosahedronGeometry(0.5, 0),
    spire: new T.ConeGeometry(0.5, 1, 7),
    dome: new T.SphereGeometry(0.5, 12, 5, 0, Math.PI * 2, 0, Math.PI / 2),
  }
  const batches = new Map(),
    transform = new T.Object3D()
  const floor = new Int16Array(1100 * 1100).fill(-999)
  const cell = (x, z) => Math.floor((x + 1300) / 2) + 1100 * Math.floor((z + 1000) / 2)
  function add(kind, x, y, z, w, h, d, color, yaw = 0) {
    if (!batches.has(kind)) batches.set(kind, [])
    batches.get(kind).push([x, y, z, w, h, d, color, yaw])
    if (kind !== 'block' || w < 3 || d < 3 || h < 0.6) return
    // Roof clearances for low passes with the free camera.
    const radius = Math.ceil((Math.max(w, d) * 0.72 + 1) / 2) * 2,
      cs = Math.cos(yaw),
      sn = Math.sin(yaw)
    for (let a = -radius; a <= radius; a += 2)
      for (let b = -radius; b <= radius; b += 2) {
        if (Math.abs(a * cs - b * sn) > w / 2 + 1 || Math.abs(a * sn + b * cs) > d / 2 + 1) continue
        const k = cell(x + a, z + b)
        floor[k] = Math.max(floor[k], Math.ceil(y + h / 2))
      }
  }
  function finish() {
    const material = new T.MeshLambertMaterial({ vertexColors: true })
    for (const [name, items] of batches) {
      const geo = geometries[name],
        p = geo.attributes.position,
        colors = []
      for (let i = 0; i < p.count; i++) {
        const shade = clamp(0.87 + p.getY(i) * (name === 'tree' ? 0.44 : 0.28), 0.55, 1)
        colors.push(shade, shade, shade)
      }
      geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
      const mesh = new T.InstancedMesh(geo, name === 'block' ? stoneMaterial() : material, items.length)
      items.forEach(([x, y, z, w, h, d, color, yaw], i) => {
        transform.position.set(x, y, z)
        transform.rotation.y = yaw
        transform.scale.set(w, h, d)
        transform.updateMatrix()
        mesh.setMatrixAt(i, transform.matrix)
        mesh.setColorAt(i, new T.Color(color))
      })
      mesh.castShadow = mesh.receiveShadow = true
      scene.add(mesh)
    }
    batches.clear()
  }
  // A rotated local building coordinate system. Y arguments are base heights.
  function frame(cx, cz, a = 0) {
    const cs = Math.cos(a),
      sn = Math.sin(a)
    return (x, y, z, w, h, d, color, kind = 'block', turn = 0) =>
      add(
        kind,
        cx + cs * x + sn * z,
        y + (kind === 'dome' ? 0 : h * 0.5),
        cz - sn * x + cs * z,
        w,
        h,
        d,
        color,
        a + turn,
      )
  }
  return {
    frame,
    finish,
    clearance: (x, z) =>
      Math.max(ground(x, z), x > -1300 && x < 900 && z > -1000 && z < 1200 ? floor[cell(x, z)] : -999),
  }
}

function temple(frame) {
  const b = frame(25, 0, angle)
  // Retaining courses, paved courts and roofed perimeter porticoes.
  b(0, -54, -16, 288, 72, 486, limestone)
  for (let j = 0; j < 27; j++) {
    const color = [0xe4c69a, 0xd4b78e, 0xe9cda5, 0xdabe8f][j % 4]
    b(0, 16 - j * 2.2, -16, 288.65, 2.09, 486.65, color)
  }
  b(0, 17, -16, 291, 2, 489, cap)
  for (const sign of [-1, 1]) {
    b(sign * 142, 19, -16, 4, 12, 486, limestone)
    b(sign * 135, 31, -16, 19, 1.5, 488, cap)
    b(sign * 135, 32.5, -16, 18, 1.4, 488, ochre)
    for (let j = 0; j < 79; j++) b(sign * 127, 19, -250 + j * 6, 1.95, 12, 1.95, chalk, 'column')
    const south = sign === 1
    b(0, 19, -16 + sign * 241, 287, 12, 4, limestone)
    b(0, 31, -16 + sign * (south ? 224 : 234), 289, 1.6, south ? 40 : 20, cap)
    b(0, 32.6, -16 + sign * (south ? 224 : 234), 288, south ? 3.5 : 1.25, south ? 38 : 19, ochre)
    for (let i = -20; i <= 20; i++) b(i * 6, 19, -16 + sign * (south ? 205 : 226), 2.1, 12, 2.1, chalk, 'column')
  }
  // Pavement borders, steps and column bases make the scale legible at foot level.
  for (let i = 0; i < 3; i++) {
    for (const side of [-1, 1]) {
      b(side * (125 - i), 19, -16, 1.3, 1.1 - i * 0.33, 450, cap)
      b(0, 19, side * (194 - i) - 5, 248, 1.1 - i * 0.33, 1.3, cap)
    }
  }
  for (const side of [-1, 1]) {
    b(side * 113, 19, -16, 1, 0.12, 376, ochre)
    b(0, 19, -16 + side * 188, 227, 0.12, 1, ochre)
    for (let i = 0; i <= 38; i++) b(side * 127, 19, -245 + i * 12, 3.1, 1.8, 3.1, cap)
    for (let j = 0; j < 21; j++) b(side * 144.25, 19, -246 + j * 23, 1.6, 12, 3, cap)
  }
  for (let j = -16; j <= 16; j++) b(j * 7.1, 19, 175, 1.9, 12, 1.9, chalk, 'column')
  b(0, 31, 175, 238, 1.1, 3, cap)
  for (let i = -9; i <= 9; i++) b(i * 15, 36.1, 208, 0.55, 0.25, 38, 0xdd9558)
  // Narrow ceremonial bands across the longitudinal colonnades.
  for (const side of [-1, 1]) {
    b(side * 135, 33.9, -16, 1.2, 0.6, 488, 0xba683a)
    for (let j = -12; j <= 12; j++) b(side * 135, 33.9, j * 19 - 16, 18, 0.27, 0.38, 0xd9935e)
  }
  for (let x = -108; x <= 108; x += 36) {
    b(x, 19, 227, 4, 13, 2, cap)
    b(x, 19, -259, 4, 13, 2, cap)
  }
  for (const [x, count] of [
    [-35, 2],
    [49, 3],
  ]) {
    for (let i = 0; i < count; i++) {
      b(x + i * 6, 1, 227.6, 4.5, 9, 1, dark)
      b(x + i * 6, 10, 227.6, 4.6, 4.6, 1, dark, 'dome', Math.PI / 2)
    }
    for (let i = 0; i < 27; i++) b(x + 4, -29, 229 + i * 1.45, 34, 31 - i * 0.8, 1.6, cap)
  }
  // Inner court and stepped eastern approach. Sanctuary faces east (+X).
  b(0, 19, -44, 207, 3, 148, limestone)
  b(0, 22, -44, 205, 1, 146, chalk)
  for (let i = 0; i < 10; i++) b(104 + i * 1.4, 19, -44, 1.45, 4 - i * 0.36, 38, chalk)
  for (const k of [-1, 1]) {
    b(0, 23, -44 + k * 68, 201, 10, 7, limestone)
    b(0, 33, -44 + k * 68, 204, 1.75, 9, cap)
    for (let i = -12; i <= 12; i++) b(i * 7.6, 23, -44 + k * 62, 1.4, 10, 1.4, chalk, 'column')
    b(98, 23, -44 + k * 40, 7, 10, 55, limestone)
    b(98, 33, -44 + k * 40, 10, 2, 57, cap)
    b(96, 23, -44 + k * 13, 14, 19, 10, chalk)
    b(96, 42, -44 + k * 13, 15, 2, 11, gold)
    b(20, 23, -44 + k * 39, 5, 12, 53, cap)
  }
  b(96, 39, -44, 15, 4, 29, chalk)
  b(-97, 23, -44, 8, 11, 140, cap)
  b(20, 23, -44, 6, 17, 26, limestone)
  b(23, 23, -44, 1, 14, 16, gold)
  b(-44, 23, -44, 90, 5, 100, cap)
  b(-46, 28, -44, 64, 27, 51, chalk)
  b(-46, 55, -44, 65, 2, 52, gold)
  b(-46, 57, -44, 58, 8, 46, cap)
  b(-46, 65, -44, 60, 2, 48, gold)
  b(-22, 28, -44, 18, 47, 68, 0xffefcb)
  for (const k of [-1, 1]) {
    b(-48, 28, -44 + k * 27, 60, 22, 7, limestone)
    for (let j = 0; j < 9; j++) b(-74 + j * 6, 41, -44 + k * 30.6, 2.3, 6, 1, dark)
    for (let j = 0; j < 3; j++) {
      const z = -44 + k * (15 + j * 7)
      b(-12.5, 28, z, 3.6, 38, 3.6, gold, 'column')
      b(-12.5, 65, z, 4.6, 2, 4.6, gold)
    }
  }
  b(-12.5, 28, -44, 2, 36, 25, gold)
  b(-11.4, 28, -44, 1, 32, 19, dark)
  b(-10.8, 28, -44, 1, 26, 14, 0xc38932)
  for (const level of [67, 71, 75]) b(-22, level, -44, 21, 2, 71, gold)
  for (let i = 0; i <= 21; i++) b(-13, 77, -77 + i * 3.14, 1, 3, 1, gold, 'spire')
  for (let i = 0; i < 11; i++) b(2 + i, 23, -44, 1.04, 5 - i * 0.43, 46, chalk)
  b(3, 28, -7, 14, 5, 14, limestone)
  b(3, 33, -7, 16, 1, 16, 0x9b653e)
  for (const side of [-1, 1]) {
    for (let j = 0; j < 5; j++) b(-10.9, 30 + j * 4.8, -44 + side * 3.55, 0.45, 3.55, 5.55, 0xe5a137)
    b(-11, 69, -44 + side * 15, 1.2, 1.2, 27, 0xd49432)
    b(23, 36, -44 + side * 8, 2, 1, 11, gold)
    b(21, 38, -44 + side * 11, 9, 1.5, 6, cap)
    for (let j = 0; j <= 17; j++) b(-89 + j * 10.5, 34.8, -44 + side * 68, 1.1, 1.2, 8, limestone)
    // Low balustrade and breaks opposite the eastern entrance.
    for (let i = -18; i <= 18; i++) b(i * 6, 19, -44 + side * 79, 0.75, 2.25, 0.75, limestone)
    b(0, 20.5, -44 + side * 79, 217, 0.6, 0.65, cap)
    b(108, 19, -44 + side * 50, 0.9, 2.1, 60, cap)
  }
  for (let i = 0; i < 14; i++) b(24 + i, 23, -44, 1.1, 4.4 - i * 0.29, 32, cap)
}

export function buildCity(scene, refresh) {
  landscape(scene, refresh)
  const { frame, finish, clearance } = masonry(scene)
  let seed = 713
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) | 0
    return (seed >>> 0) / 4294967296
  }
  const pick = (items) => items[Math.floor(random() * items.length)]
  const box = frame(0, 0)
  temple(frame)
  function tower(x, z, w, top, a) {
    const b = frame(x, z, a)
    b(0, top - 48, 0, w, 48, w, limestone)
    b(0, top - 2, 0, w + 1.6, 2.5, w + 1.6, cap)
    for (const k of [-1, 1])
      for (let i = -2; i <= 2; i++) {
        b(k * (w / 2 - 0.8), top + 0.5, (i * w) / 5, 2, 2.3, w * 0.1, limestone)
        b((i * w) / 5, top + 0.5, k * (w / 2 - 0.8), w * 0.1, 2.3, 2, limestone)
        if (Math.abs(i) < 2) {
          b(k * (w / 2 + 0.1), top - 9, (i * w) / 4, 0.35, 4, 1, dark)
          b((i * w) / 4, top - 9, k * (w / 2 + 0.1), 1, 4, 0.35, dark)
        }
      }
  }
  for (let i = 1; i < circuit.length; i++) {
    const [ax, az] = circuit[i - 1],
      [bx, bz] = circuit[i],
      a = -Math.atan2(bz - az, bx - ax)
    const len = Math.hypot(bx - ax, bz - az),
      n = Math.ceil(len / 10)
    for (let j = 0; j < n; j++) {
      const x = mix(ax, bx, (j + 0.5) / n),
        z = mix(az, bz, (j + 0.5) / n),
        h = ground(x, z),
        b = frame(x, z, a)
      b(0, h - 8, 0, len / n + 0.2, 23, 6, pick(houses))
      b(0, h + 14, 0, len / n + 0.3, 2, 7.5, cap)
      for (let t = -1; t <= 1; t++) b((t * len) / (n * 3), h + 16, 0, 1.7, 2, 6, limestone)
      if (j % 9 === 0) tower(x, z, 15, h + 24, a)
    }
  }
  // Antonia, the palace complex and the three towers by the western approach.
  const fort = frame(-154, -227, 0.12)
  fort(0, -3, 0, 91, 37, 83, limestone)
  fort(0, 34, 0, 94, 2, 86, cap)
  for (const k of [-1, 1])
    for (const m of [-1, 1]) tower(-154 + k * 36, -227 + m * 35, 23, k === 1 && m === 1 ? 63 : 53, 0.12)
  const palace = frame(-664, 322, 0.07)
  palace(0, 9, 0, 127, 37, 213, limestone)
  palace(0, 46, 0, 129, 1.5, 215, chalk)
  for (const k of [-1, 1]) {
    palace(0, 47, k * 80, 114, 20, 36, cap)
    palace(0, 67, k * 80, 117, 2.2, 39, ochre)
    palace(k * 51, 47, 0, 12, 14, 122, cap)
    palace(k * 51, 61, 0, 16, 1.3, 124, ochre)
    for (let i = -6; i <= 6; i++) palace(k * 42, 47, i * 9, 2, 14, 2, chalk, 'column')
  }
  palace(0, 47.6, 0, 27, 0.5, 82, 0x519b99)
  for (let i = 0; i < 3; i++) tower(-729 + 45 * i, 183, 29, 82 - i * 5, 0)
  for (const [x, z, w, d] of [
    [-60, 843, 55, 42],
    [40, -395, 51, 40],
    [40, -345, 51, 39],
    [106, -281, 62, 30],
    [-618, 90, 40, 61],
    [122, 517, 14, 13],
  ]) {
    const y = ground(x, z) + (z > 800 ? 8 : 4)
    box(x, y - 16, z, w + 16, 15.6, d + 16, limestone)
    box(x, y - 0.4, z, w, 0.4, d, 0x4a9c9c)
    for (const side of [-1, 1])
      for (let i = 0; i < 6; i++) {
        box(x, y - 0.5, z + side * (d / 2 + 0.6 + i * 1.2), w + 2.4 * (i + 1), 1 + i * 0.43, 1.3, cap)
        box(x + side * (w / 2 + 0.6 + i * 1.2), y - 0.5, z, 1.3, 1 + i * 0.43, d + 2.4 * i, cap)
      }
  }
  function tree(x, z, s, cypress = false) {
    const y = ground(x, z) - 1
    box(x, y, z, s * 0.11, s * 0.65, s * 0.11, 0x735034, 'column')
    if (cypress) {
      box(x, y + s * 0.25, z, s * 0.48, s * 1.66, s * 0.48, pick([0x34452a, 0x424b25, 0x48562d]), 'spire')
    } else {
      box(x, y + s * 0.32, z, s, s * 0.73, s * 0.91, pick(olives), 'tree', random() * 3)
      if (s > 8)
        box(x + s * 0.24, y + s * 0.53, z, s * 0.76, s * 0.78, s * 0.73, pick(olives), 'tree', random() * 3)
    }
  }
  for (let i = 0; i < 15; i++) for (const k of [-1, 1]) tree(-577 + i * 23, k === 1 ? 483 : 460, 10, true)
  function dwelling(x, z, a) {
    const b = frame(x, z, a),
      w = 10 + random() * 10,
      d = 10 + random() * 9,
      h = ground(x, z) + 6 + random() * 7
    const color = pick(houses)
    b(0, h - 22, 0, w, 22, d, color)
    b(0, h, 0, w + 0.7, 0.86, d + 0.7, pick(roof))
    b(0, h + 0.8, -d * 0.48, w, 1, 0.55, cap)
    b(-w * 0.48, h + 0.8, 0, 0.55, 1, d, limestone)
    if (random() < 0.53) {
      b(-2, h + 0.85, -2, w * 0.58, 4.8, d * 0.61, limestone)
      b(-2, h + 5.6, -2, w * 0.61, 0.64, d * 0.63, cap)
      b(-2, h + 1, d * 0.305 - 2, 1.8, 3, 0.3, dark)
    } else if (random() < 0.22) b(0, h + 0.8, 0, 7, 5, 7, cap, 'dome')
    for (const k of [-1, 1]) {
      b(k * w * 0.28, h - 4, d * 0.5, 1.45, 2.4, 0.3, dark)
      b(w * 0.5, h - 4, k * d * 0.25, 0.3, 2.6, 1.3, dark)
    }
    b(0, h - 9, d * 0.5, 2.2, 4, 0.5, dark)
    b(0, h - 5, d * 0.5, 3.3, 0.5, 1, cap)
    if (w > 15 && d > 13) {
      const cloth = pick([0xa34c2f, 0xb96a38, 0x467077, 0x5b6455])
      for (let i = -2; i <= 2; i++) b(i * 1.42, h - 4.4, d * 0.5 + 1.9, 1.42, 0.28, 4.1, i % 2 ? cap : cloth)
      for (const side of [-1, 1]) b(side * 3.35, h - 15, d * 0.5 + 3.7, 0.25, 10.6, 0.25, dark)
    }
  }
  const reserved = (x, z) =>
    onTemple(x, z, 15) ||
    (Math.abs(x + 153) < 66 && Math.abs(z + 227) < 60) ||
    (Math.abs(x + 662) < 83 && Math.abs(z - 310) < 150) ||
    (Math.abs(x + 60) < 46 && Math.abs(z - 843) < 42) ||
    (Math.abs(x - 40) < 60 && Math.abs(z + 385) < 72) ||
    (Math.abs(x + 618) < 34 && Math.abs(z - 90) < 41) ||
    (Math.abs(x - 122) < 24 && Math.abs(z - 517) < 24)
  // Quarter orientation changes block by block. Open corridors follow the
  // central and transverse valleys; the slopes outside the walls are farmed.
  for (let i = -33; i <= 7; i++)
    for (let j = -20; j < 39; j++) {
      const x = i * 24 + Math.sin(j * 0.46) * 8 + random() * 4,
        z = j * 23 + Math.sin(i * 0.44) * 8 + random() * 4
      if (!interior(x, z) && !(z < -225 && z > -492 && x > -464 && x < 92)) continue
      if (reserved(x, z) || distance(x, z, circuit) < 14 || streets.some((r) => distance(x, z, r) < 13)) continue
      if (random() < 0.19) {
        tree(x, z, 8 + random() * 8, random() < 0.34)
        continue
      }
      dwelling(x, z, Math.sin(x * 0.014 - z * 0.005) * 0.29 + random() * 0.24)
    }
  for (let i = 0; i < 3300; i++) {
    const a = random() * Math.PI * 2,
      r = 250 + random() * 1780,
      x = Math.sin(a) * r - 110,
      z = Math.cos(a) * r + 63
    if (
      reserved(x, z) ||
      interior(x, z) ||
      distance(x, z, circuit) < 16 ||
      streets.some((path) => distance(x, z, path) < 8)
    )
      continue
    if (Math.sin(x * 0.021 + Math.cos(z * 0.03)) + Math.sin(z * 0.027) < -0.4) continue
    tree(x, z, 5 + random() * 13, random() < 0.19)
  }
  for (let i = 0; i < 12; i++)
    for (let j = 0; j < 10; j++)
      tree(625 + i * 22 + j * 6 + random() * 4, -260 + j * 22 + random() * 4, 10 + random() * 6)
  // Gardens and groves along the Kidron side of the ridge.
  for (let i = 0; i < 28; i++) {
    tree(240 + Math.sin(i * 0.54) * 11, -285 + i * 19, 11 + random() * 4, i % 4 === 0)
    tree(290 + random() * 45, -249 + i * 24, 6 + random() * 10)
  }
  finish()
  return clearance
}
