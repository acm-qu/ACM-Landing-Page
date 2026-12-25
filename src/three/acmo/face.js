import { EXPRESSIONS, SLOTS } from './expressions.js'

// How ACMO's face moves, ported from FaceView.kt in acm-qu/mascot-robot (MIT)
const SETTLE = t => 1 - (1 - t) ** 5
const EASE_OUT = t => 1 - (1 - t) ** 2
const BACK = t => { const back = u => u * u * (3.595 * u - 2.595) / 2; return t < .5 ? back(2 * t) : 1 - back(2 - 2 * t) } // leans back first, lands a little too far

const INK = '#fbfafb'
const ACCENT = '#3ae4d1'
const QUIET = ['_', 'o', 'o', 'o', '-', 'o', 'o', '=', 'o', '_', 'o', '-']
const LOUD = ['o', 'O', 'O', 'o', '=', 'O', 'O', 'o', 'O', 'o', 'O', '=']

// A number that eases to its target like a CSS transition. Re-setting the same target does not restart it.
class Anim {
  constructor(v) { this.from = this.to = v; this.start = this.ms = 0; this.ease = SETTLE }
  set(to, now, ms, ease = SETTLE) {
    if (to === this.to) return
    this.from = this.at(now); this.to = to; this.start = now; this.ms = ms; this.ease = ease
  }
  at(now) {
    const t = this.ms ? (now - this.start) / this.ms : 1
    return t >= 1 ? this.to : t <= 0 ? this.from : this.from + (this.to - this.from) * this.ease(t)
  }
  running(now) { return now - this.start < this.ms }
}
const anims = (...v) => v.map(n => new Anim(n))
// The excited bob and the passionate pulse. The robot loops them forever, a phone
// should not have to: they stop on a whole beat after a few seconds.
const wave = (t, period, beats) => t < 0 || t >= period * beats ? 0 : (1 - Math.cos(2 * Math.PI * (t % period) / period)) / 2
const BOB = [500, 8], PULSE = [900, 4]

export function createFace() {
  const eyes = [anims(1, 1, 0, 0, 0), anims(1, 1, 0, 0, 0)]
  const lid = new Anim(.06) // he starts asleep, like in the picture he takes over from
  const gaze = anims(0, 0)
  const marks = Object.fromEntries(Object.keys(SLOTS).map(k => [k, { glyph: '', a: anims(0, 0, 0, 0) }]))
  const all = [...eyes.flat(), lid, ...gaze, ...Object.values(marks).flatMap(m => m.a)]
  let name = 'idle', shown = 'idle', since = 0, swapAt = 0, frame = 0, voice = 0, speakAt = 0
  let blinkAt = 0, openAt = 0, gazeAt = 0, led = false, asleep = true, dirty = true

  function applyMarks(now) {
    const calm = name === 'sad' || name === 'idle'
    const ms = calm ? 500 : 240, ease = calm ? SETTLE : BACK
    for (const slot in marks) {
      const m = marks[slot], next = EXPRESSIONS[name].marks[slot], old = EXPRESSIONS[shown].marks[slot]
      const talking = slot === 'mouth' && voice > 0
      const same = talking || (next && old && next[0] === old[0])
      const hiding = asleep || (swapAt && !same)
      let mark = hiding ? old : next
      if (talking) mark = [(voice > 1 ? LOUD : QUIET)[frame], 1.1, 0, next?.[3], next?.[4]]
      const [glyph = '', scale = 1, rot = 0, dx = 0, dy = 0] = mark ?? ['', 0]
      const turned = glyph !== m.glyph // a new glyph starts out the right way up, a smile is a ")" lying down
      m.glyph = glyph
      ;[hiding ? 0 : scale, rot, dx, dy].forEach((v, i) => m.a[i].set(v, now, i === 1 && turned ? 0 : ms, ease))
    }
  }

  applyMarks(0)

  return {
    /** Eyes move at once, the glyphs swap 220 ms later, like the real one */
    set(next, now) {
      if (next === name || !EXPRESSIONS[next]) return
      name = next; since = now; swapAt = now + 220
      EXPRESSIONS[name].eyes.forEach((pose, i) => pose.forEach((v, j) => eyes[i][j].set(v, now, 600)))
      applyMarks(now)
    },
    /** 0 silent, 1 quiet, 2 loud */
    speak(level, now) { if (level !== voice) { voice = level; speakAt = now; applyMarks(now); dirty = true } },
    /** Eyes closed and nothing else on his face, until told otherwise */
    sleep(on, now) { if (on !== asleep) { asleep = on; lid.set(on ? .06 : 1, now, on ? 500 : 160, on ? SETTLE : EASE_OUT); if (on) gaze.forEach(g => g.set(0, now, 500)); applyMarks(now) } },
    /** Where to look, -1 to 1 on both axes. Without a target it glances around by itself */
    look(x, y, now) { led = x != null; if (led) { gaze[0].set(x * 5, now, 260); gaze[1].set(y * 3, now, 260) } },
    /** Milliseconds until something happens by itself: a blink, a glance, a syllable */
    due(now, still) {
      const next = [swapAt, openAt, voice && speakAt, !still && !asleep && blinkAt, !still && !asleep && !led && gazeAt].filter(Boolean)
      return next.length ? Math.max(0, Math.min(...next) - now) : 1e6
    },
    /** Advances the clock. True when the face needs a redraw. still: no blinking or glancing around */
    tick(now, still = false, random = Math.random) {
      if (swapAt && now >= swapAt) { swapAt = 0; shown = name; applyMarks(now) }
      if (voice && now >= speakAt) { frame = (frame + 1 + Math.floor(random() * 2)) % QUIET.length; speakAt = now + 110 * (.7 + random() * .7); applyMarks(now); dirty = true }
      if (openAt && now >= openAt && !asleep) { openAt = 0; lid.set(1, now, 80, EASE_OUT) }
      if (!asleep && !still) {
        if (!blinkAt) blinkAt = now + 2400 + random() * 3200
        if (now >= blinkAt) { lid.set(.06, now, 80, EASE_OUT); openAt = now + 100; blinkAt = now + 2400 + random() * 3200 }
      }
      if (!led && !asleep && !still && now >= gazeAt) { gaze[0].set(random() * 2.4 - 1.2, now, 600); gaze[1].set(random() * 1.4 - .6, now, 600); gazeAt = now + 1800 + random() * 2600 }
      const redraw = dirty || (!still && (name === 'excited' || name === 'passionate') && now - since < 4000) || all.some(a => a.running(now) || a.last !== a.to)
      for (const a of all) a.last = a.running(now) ? NaN : a.to // one more frame after each animation lands
      dirty = false
      return redraw
    },
    draw(ctx, w, h, now) {
      const u = Math.min(w, h * 1.6) / 100, ox = (w - 100 * u) / 2, oy = (h - 62.5 * u) / 2
      const bob = name === 'excited' ? -.022 * 62.5 * u * wave(now - since, ...BOB) : 0
      ctx.fillStyle = INK
      eyes.forEach((e, i) => {
        const [sx, sy, rot, dx, dy] = e.map(a => a.at(now))
        ctx.save()
        ctx.translate(ox + ((i ? 64 : 36) + dx + gaze[0].at(now)) * u, oy + (30 + dy + gaze[1].at(now)) * u + bob)
        ctx.rotate(rot * Math.PI / 180)
        ctx.scale(sx, sy * lid.at(now))
        ctx.beginPath(); ctx.roundRect(-7 * u, -10 * u, 14 * u, 20 * u, 4.2 * u); ctx.fill()
        ctx.restore()
      })
      ctx.textAlign = 'center'
      for (const slot in marks) {
        const { glyph, a } = marks[slot]
        if (!glyph) continue
        const [cx, cy, size, accent] = SLOTS[slot], [scale, rot, dx, dy] = a.map(n => n.at(now))
        const s = scale * (slot === 'badge' && shown === 'passionate' ? 1 + .2 * wave(now - since, ...PULSE) : 1)
        if (s <= .001) continue
        ctx.save()
        ctx.translate(ox + (cx + dx) * u, oy + (cy + dy) * u); ctx.rotate(rot * Math.PI / 180); ctx.scale(s, s)
        ctx.fillStyle = accent ? ACCENT : INK
        ctx.font = `700 ${size * u}px "JetBrains Mono", monospace`
        const m = ctx.measureText(glyph)
        ctx.fillText(glyph, 0, (m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2)
        ctx.restore()
      }
    },
  }
}
