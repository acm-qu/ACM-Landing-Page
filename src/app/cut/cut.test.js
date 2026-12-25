import test from 'node:test'
import assert from 'node:assert/strict'
import { cut } from './widths.js'

test('a line is cut to the width it was asked for', () => {
  const { stretch, size } = cut('ROBOT', 3)
  assert.ok(Math.abs(size - 1) < 1e-9 && stretch > 50 && stretch < 150)
  assert.ok(cut('ROBOT', 3.2).stretch > stretch) // wider line, wider letters
  assert.ok(cut('ROBOT', 3.2).tracking < cut('ROBOT', 2.2).tracking) // narrow letters stand further apart
  assert.ok(cut('ACMO', 9).size > 1) // too short to stretch that far, so it grows
  assert.ok(cut('Banner.Redesign', 2).size < 1) // too long to squeeze that far, so it shrinks
})
