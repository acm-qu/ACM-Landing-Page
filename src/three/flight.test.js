import test from 'node:test'
import assert from 'node:assert/strict'
import { fly } from './flight.js'

test('he follows the hand, falls when let go, bounces, and comes to rest on the floor', () => {
  const f = { x: 1, y: .9, vx: 0, vy: 0 }
  for (let i = 0; i < 120; i++) fly(f, [1.2, .4], .9, 1 / 60)
  assert.ok(Math.abs(f.x - 1.2) < .01 && Math.abs(f.y - .4) < .01)
  f.vx = 1
  let hits = 0, frames = 0
  while (!f.down && frames++ < 600) hits += fly(f, null, .9, 1 / 60) > 0
  assert.equal(f.y, .9); assert.ok(f.down); assert.ok(hits > 1); assert.ok(f.x > 1.2)
})

test('a slow frame rate does not blow the spring up', () => {
  for (const dt of [1 / 30, .07]) { // .07 is the longest step stage.jsx takes
    const f = { x: 0, y: 0, vx: 0, vy: 0 }
    for (let i = 0; i < 90; i++) fly(f, [1, -1], .9, dt)
    assert.ok(Math.abs(f.x - 1) < .01 && Math.abs(f.y + 1) < .01)
  }
})
