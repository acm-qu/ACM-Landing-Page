import test from 'node:test'
import assert from 'node:assert/strict'
import { cut } from '../cut/widths.js'
import { snug } from './snug.js'

test('letters are as big as they can be without running together', () => {
  const lines = ['With clear', 'communication'], em = snug(lines)
  assert.ok(lines.every(line => cut(line, em).stretch >= 62))
  assert.ok(lines.some(line => cut(line, em - .1).stretch < 62))
  assert.ok(snug(['<3']) < em) // short quotes are the loudest
})
