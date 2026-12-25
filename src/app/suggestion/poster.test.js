import test from 'node:test'
import assert from 'node:assert/strict'
import { arrange } from './poster.js'

const box = { space: .2, first: .7, next: .9, width: 900, height: 550 }
const wide = text => text.split(' ').reduce((sum, word) => sum + box.space + word.length * .5, -box.space)
const lay = text => { const words = text.split(' '); return arrange(words, words.map(wide), box) }

test('all words stay in order, and no line leaves the screen', () => {
  for (const text of ['a', 'an app', 'an app that tells me where to park', 'x'.repeat(20), Array(47).fill('ab').join(' ')]) {
    const { lines, size } = lay(text)
    assert.equal(lines.join(' '), text)
    for (const line of lines) assert.ok(wide(line) * size < box.width + .01, `${line} is too wide`)
    assert.ok((box.first + box.next * (lines.length - 1)) * size < box.height + .01, `${text} is too tall`)
  }
})

test('the letters are as big as they can be', () => {
  assert.equal(lay('a').size, box.height / box.first)
  assert.deepEqual(lay('an app').lines, ['an', 'app'])
  assert.ok(lay('an app for my exams').size > lay('an app for my exams and all the rest').size)
})
