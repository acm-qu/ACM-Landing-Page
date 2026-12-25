import test from 'node:test'
import assert from 'node:assert/strict'
import { shelve, slug } from './order.js'

test('a name becomes an id that works in a link', () => {
  assert.equal(slug('Better.Schedule'), 'better-schedule')
  assert.equal(slug('CSEWiki'), 'csewiki')
})

test('groups keep their order, empty ones go, and no project gets lost', () => {
  const projects = [{ name: 'a', group: 'Two' }, { name: 'b', group: 'One' }, { name: 'c', group: 'Tpyo' }, { name: 'd', group: 'Two' }]
  const shelves = shelve(projects, ['One', 'Two', 'Empty'])
  assert.deepEqual(shelves.map(([group, list]) => [group, list.map(p => p.name).join('')]), [['One', 'b'], ['Two', 'ad'], ['Tpyo', 'c']])
})
