// The tread path: a triangle of three wheels, offset by the belt radius.
// Numbers match the model script. y is forward (three's +z), z is up (three's +y).
const WHEELS = [[-.588, .274], [.762, .274], [.037, .704]] // rear, front, top
const R = .236
export const LINKS = 38
export const TRACK_X = .862
export const WHEEL_RADIUS = R

const centre = [0, 1].map(i => WHEELS.reduce((s, w) => s + w[i], 0) / 3)
const normals = WHEELS.map((a, i) => {
  const b = WHEELS[(i + 1) % 3], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy)
  const n = [dy / l, -dx / l]
  return n[0] * (a[0] - centre[0]) + n[1] * (a[1] - centre[1]) > 0 ? n : [-n[0], -n[1]]
})
const segments = WHEELS.flatMap((a, i) => {
  const b = WHEELS[(i + 1) % 3], n = normals[i], m = normals[(i + 1) % 3]
  const from = [a[0] + n[0] * R, a[1] + n[1] * R], to = [b[0] + n[0] * R, b[1] + n[1] * R]
  const start = Math.atan2(n[1], n[0])
  const turn = ((Math.atan2(m[1], m[0]) - start + 3 * Math.PI) % (2 * Math.PI)) - Math.PI
  return [{ from, to, n, len: Math.hypot(to[0] - from[0], to[1] - from[1]) }, { at: b, start, turn, len: Math.abs(turn) * R }]
})
export const TRACK_LENGTH = segments.reduce((s, g) => s + g.len, 0)

/** Point and outward normal at distance s along the belt. Writes [forward, up, normal forward, normal up] */
export function trackAt(s, out) {
  s = ((s % TRACK_LENGTH) + TRACK_LENGTH) % TRACK_LENGTH
  for (const g of segments) {
    if (s > g.len) { s -= g.len; continue }
    const t = s / g.len
    if (g.from) {
      out[0] = g.from[0] + (g.to[0] - g.from[0]) * t; out[1] = g.from[1] + (g.to[1] - g.from[1]) * t; out[2] = g.n[0]; out[3] = g.n[1]
    } else {
      const a = g.start + g.turn * t
      out[2] = Math.cos(a); out[3] = Math.sin(a); out[0] = g.at[0] + out[2] * R; out[1] = g.at[1] + out[3] * R
    }
    return out
  }
  return out
}
