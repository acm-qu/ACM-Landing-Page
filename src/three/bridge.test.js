import assert from 'node:assert/strict'
import { test } from 'node:test'
import { download } from './bridge.js'

const wait = () => new Promise(done => setTimeout(done, 5))

test('a model is downloaded once and counted on the way, whatever the pieces look like', async () => {
  const glb = Uint8Array.from({ length: 40 }, (_, i) => i)
  new DataView(glb.buffer).setUint32(8, glb.length, true)
  for (const [url, cuts, halfway] of [['a.glb', [0, 20, 40], .5], ['b.glb', [0, 5, 40], 0]]) {
    let calls = 0, stream
    globalThis.fetch = async () => { calls++; return { body: new ReadableStream({ start: s => { stream = s } }) } }
    const model = download(url)
    assert.equal(download(url), model)
    await wait()
    assert.equal(model.done, 0)
    stream.enqueue(glb.slice(cuts[0], cuts[1])); await wait()
    assert.equal(model.done, halfway)
    stream.enqueue(glb.slice(cuts[1], cuts[2])); stream.close()
    assert.deepEqual(new Uint8Array(await model.file), glb)
    assert.equal(model.done, 1)
    assert.equal(calls, 1)
  }
})
