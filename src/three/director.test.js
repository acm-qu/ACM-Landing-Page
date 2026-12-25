import test from 'node:test'
import assert from 'node:assert/strict'
import { cueNear, layCues, poseAt, stillAt } from './director.js'

const el = (top, height) => ({ top, height })
const lay = (stations, narrow = false, width = 1600) => layCues(stations, { width, height: 1000 }, narrow, e => e)

test('the first cue holds at the top and the last one holds at the end', () => {
  const laid = lay([{ el: el(0, 1000), cues: [{ at: .5, wide: { x: .2 } }] }, { el: el(1000, 2000), cues: [{ at: .5, wide: { x: .8 } }] }])
  assert.deepEqual(laid.map(c => c.scroll), [0, 1500])
  assert.equal(poseAt(laid, -80).x, .2)
  assert.equal(poseAt(laid, 9000).x, .8)
  assert.equal(poseAt(laid, 750).x, .5)
})

test('stations can mount in any order, and phones get their own pose', () => {
  const second = { el: el(1000, 1000), cues: [{ at: .5, wide: { x: 1 }, narrow: { x: .5 } }] }, first = { el: el(0, 1000), cues: [{ at: .5, wide: { x: 0 } }] }
  assert.deepEqual(lay([second, first]).map(c => c.pose.x), [0, 1])
  assert.deepEqual(lay([second, first], true).map(c => c.pose.x), [0, .5])
})

test('he stays visible until both neighbours hide him, and never shows without a cue', () => {
  const laid = lay([{ el: el(0, 1000), cues: [{ at: .5, wide: { hidden: false } }] }, { el: el(1000, 1000), cues: [{ at: .5, wide: { hidden: true } }, { at: 1, wide: { hidden: true } }] }])
  assert.equal(poseAt(laid, 500).hidden, false)
  assert.equal(poseAt(laid, 1200).hidden, true)
  assert.equal(poseAt([], 0).hidden, true)
})

test('he only arrives at a cue when he is close to it', () => {
  const cues = [{ at: .5, wide: {} }, { at: 1, wide: {} }], laid = lay([{ el: el(0, 2000), cues }])
  assert.equal(cueNear(laid, 460, 100), cues[0])
  assert.equal(cueNear(laid, 900, 100), undefined)
  assert.equal(cueNear(laid, 1500, 100), cues[1])
})

test('fit keeps him inside a narrow screen and leaves a wide one alone', () => {
  const size = width => lay([{ el: el(0, 1000), cues: [{ at: .5, wide: { size: .5, fit: .96 } }] }], false, width)[0].pose.size
  assert.equal(size(1600), .5)
  assert.equal(size(500), .4)
})

test('shift moves a cue by viewport heights, so it can sit on the edge of a section', () => {
  const laid = lay([{ el: el(1000, 3000), cues: [{ at: 0, shift: .5, wide: {} }, { at: 1, shift: -.5, wide: {} }] }])
  assert.deepEqual(laid.map(c => c.scroll), [1000, 3000]) // top meets top, bottom meets bottom
})

test('without motion he scrolls along with the nearest section and never zooms', () => {
  const laid = lay([{ el: el(0, 1000), cues: [{ at: .5, wide: { x: .2, y: .9 } }] }, { el: el(1000, 1000), cues: [{ at: .5, wide: { zoom: 1 } }] }, { el: el(2000, 1000), cues: [{ at: .5, wide: { x: .7, y: .8 } }] }])
  assert.equal(stillAt(laid, 0, 1000).y, .9)
  assert.ok(Math.abs(stillAt(laid, 300, 1000).y - .6) < 1e-9)
  assert.equal(stillAt(laid, 1000, 1000).zoom, 0)
  assert.equal(stillAt(laid, 1900, 1000).x, .7)
})

test('heights mean the small viewport of a phone, so his place fits a layout made in svh', () => {
  const [{ pose, scroll }] = layCues([{ el: el(0, 800), cues: [{ at: .5, wide: { y: .5, size: .5 } }] }], { width: 1600, height: 1000, small: 800 }, false, e => e)
  assert.deepEqual([pose.y, pose.size, scroll], [.4, .4, 0])
})

test('a section keeps him until its last cue', () => {
  const dive = { el: { top: 1000, height: 2000 }, cues: [{ at: 0, shift: .5, wide: { zoom: 1 } }, { at: 1, shift: .5, wide: { zoom: 1 } }] }
  const next = { el: { top: 3000, height: 1000 }, cues: [{ at: 0, shift: -.5, wide: { zoom: 0 } }] }
  const laid = layCues([next, dive], { width: 1440, height: 900 }, false, el => el)
  assert.equal(poseAt(laid, 2900).zoom, 1)
  assert.equal(poseAt(laid, 3001).zoom, 0)
  const form = { el: el(0, 1000), cues: [{ at: .5, wide: { x: .2 } }, { at: 1, shift: .5, wide: { x: .2 } }] }, footer = { el: el(1000, 1000), cues: [{ at: 0, shift: -.5, wide: { x: .9 } }] }
  assert.equal(stillAt(lay([form, footer]), 400, 1000).x, .2) // without motion too
})

test('on the page he scrolls away with the section, on the screen he stays', () => {
  const at = page => poseAt(lay([{ el: el(0, 1000), cues: [{ at: .5, wide: { y: .8, page } }] }]), 300).y
  assert.equal(at(1), .5)
  assert.equal(at(0), .8)
})
