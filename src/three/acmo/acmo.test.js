// npm test
import test from 'node:test'
import assert from 'node:assert/strict'
import { EXPRESSIONS } from './expressions.js'
import { createFace } from './face.js'
import { moveAt } from './body.js'
import { trackAt, TRACK_LENGTH, LINKS } from './track.js'

const awake = () => { const face = createFace(); face.sleep(false, 0); return face }
const glyphs = (face, now) => {
  const seen = []
  const ctx = new Proxy({}, { get: (_, k) => k === 'measureText' ? () => ({ fontBoundingBoxAscent: 1, fontBoundingBoxDescent: 0 }) : k === 'fillText' ? g => seen.push(g) : () => {}, set: () => true })
  face.draw(ctx, 160, 100, now)
  return seen.sort()
}

test('every expression ends up showing exactly its own glyphs', () => {
  for (const name of Object.keys(EXPRESSIONS)) {
    const face = awake(); let now = 1000
    face.set('surprised', now); face.set(name, now + 50)
    for (; now < 4000; now += 16) face.tick(now, false, () => .5)
    assert.deepEqual(glyphs(face, now), Object.values(EXPRESSIONS[name].marks).map(m => m[0]).sort(), name)
  }
})

test('he starts asleep, with nothing on his face but shut eyes', () => assert.deepEqual(glyphs(createFace(), 0), []))

test('the belt is closed, continuous and longer than its straight runs', () => {
  const step = TRACK_LENGTH / 2000; let prev = [...trackAt(0, [])]
  for (let i = 1; i <= 2000; i++) {
    const p = trackAt(i * step, [])
    assert.ok(Math.hypot(p[0] - prev[0], p[1] - prev[1]) <= step * 1.001 + 1e-9, `jump at ${i}`)
    assert.ok(Math.abs(Math.hypot(p[2], p[3]) - 1) < 1e-9)
    prev = [...p]
  }
  assert.ok(Math.abs(TRACK_LENGTH - 4.4344) < .001, `model script used 4.4344, got ${TRACK_LENGTH}`)
  assert.equal(LINKS, 38)
})

test('a still face stops asking for frames, a live one blinks again', () => {
  const face = awake(); let now = 1000
  for (const name of ['happy', 'excited', 'passionate']) {
    face.set(name, now)
    for (const end = now + 5000; now < end; now += 16) face.tick(now, true)
    assert.equal(face.tick(now, true), false, name)
  }
  assert.equal(face.due(now, true), 1e6)
  face.tick(now, false); assert.ok(face.due(now, false) < 6000)
})

test('his smile is never drawn sideways when he stops talking', () => {
  const face = awake(), turns = []; let now = 1000
  const ctx = new Proxy({}, { get: (_, k) => k === 'measureText' ? () => ({ fontBoundingBoxAscent: 1, fontBoundingBoxDescent: 0 }) : k === 'rotate' ? r => turns.push(r) : k === 'fillText' ? g => { if (g === ')') turns.smile = turns.at(-1) } : () => {}, set: () => true })
  face.set('happy', now)
  for (const end = now + 2000; now < end; now += 16) { face.speak(now < end - 600 ? 1 : 0, now); face.tick(now); turns.smile = null; face.draw(ctx, 160, 100, now); if (turns.smile != null) assert.equal(turns.smile, Math.PI / 2) }
  assert.equal(turns.smile, Math.PI / 2)
})

test('every gesture ends where it started', () => {
  for (const name of Object.keys(EXPRESSIONS)) {
    const { forward, turn, head, busy } = moveAt(name, 60_000)
    assert.ok(Math.abs(forward) < 1e-9, name); assert.ok(Math.abs(turn) < 1e-9, name)
    assert.equal(head, 0, name); assert.equal(busy, false, name)
  }
  assert.ok(moveAt('happy', 600).forward > 0); assert.ok(moveAt('surprised', 300).forward < 0); assert.ok(moveAt('annoyed', 1000).turn < 0)
})
