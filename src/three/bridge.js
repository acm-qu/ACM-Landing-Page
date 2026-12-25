import { useEffect, useSyncExternalStore } from 'react'

export const NAP = 1300 // how long he sleeps on once people can see him, in milliseconds. The loading screen needs most of it to go away

// The one thing the page and the 3D chunk share. Never import three here: sections
// use this file, and three only loads after the page is readable.
export const stage = {
  stations: new Set(), // { el, cues }, see useStation
  seen: Infinity, // when the loading screen opened, see reveal. He sleeps behind it
  pointer: null, // [x, y] from -1 to 1, null on touch screens
  mood: null, // { face, since, hush, until } wins over the current cue
  sound: null, // () => 0, 1 or 2 while a recording of his voice plays: how wide his mouth is
  paint: null, // (ctx, w, h, now) => true while something else owns ACMO's screen, see show
  bubble: null, // the caption, the canvas keeps it under his chin, where it can't cover the page
  touch: null, // the poke button, the canvas keeps it on top of him
  hand: null, // [clientX, clientY] while somebody is holding him
  push: null, // [x, y] in viewport heights per second: sends him flying once
  props: new Map(), // element => { name, active }, the other 3D models, see app/prop
  pins: new Map(), // part name => (x, y, labels) => {}, called every frame with where that part is on screen
  wake: () => {}, // asks the canvas for a frame. The canvas sleeps when nothing moves
  measure: () => {}, // call after a layout change the ResizeObserver can't see
}

/**
 * Tells ACMO where to be while this section is on screen.
 * cues: [{ at, shift, wide, narrow, line, poke }]. `at` is the fraction of the section that sits at
 * the middle of the viewport, `shift` moves that by viewport heights: { at: 0, shift: .5 }
 * is the section's top at the top of the screen, { at: 1, shift: -.5 } is bottom at bottom.
 * `wide` and `narrow` are poses, see director.js.
 * `line` is something he says the first time he gets there. `poke` lets people poke him there,
 * pick him up and throw him. The window hears 'acmo:thump' when he hits the floor and
 * 'acmo:back' when he gets up again, with detail true if he was thrown off the screen.
 * Define cues outside the component so they keep the same identity.
 */
export function useStation(ref, cues) {
  useEffect(() => {
    const station = { el: ref.current, cues }
    stage.stations.add(station); stage.measure()
    return () => { stage.stations.delete(station); stage.measure() }
  }, [ref, cues])
}

const models = new Map()
/** Downloads a 3D model, once for everybody who asks. file: the promise of all of it. done: how much is here, from 0 to 1 */
export function download(url) {
  if (models.has(url)) return models.get(url)
  const model = { done: 0 }
  models.set(url, model)
  model.file = fetch(url).then(async ({ body }) => {
    const reader = body.getReader(), parts = []
    let got = 0, size
    for (let part; (part = (await reader.read()).value);) {
      // A .glb says how long it is in its bytes 8 to 11. The server does not when it compresses
      if (!parts.length && part.length > 11) size = new DataView(part.buffer, part.byteOffset).getUint32(8, true)
      parts.push(part); got += part.length
      if (size) model.done = Math.min(got / size, 1)
    }
    model.done = 1
    return new Blob(parts).arrayBuffer()
  })
  return model
}

const readers = new Set()
let status = 'off', line = '', hush
const tell = () => readers.forEach(read => read())
const subscribe = read => { readers.add(read); return () => readers.delete(read) }

/** 'off' while loading, 'live' once ACMO is on the page, 'still' when 3D is not available */
export const useStage = () => useSyncExternalStore(subscribe, () => status)
/** Whether the loading screen is out of the way */
export const useSeen = () => useSyncExternalStore(subscribe, () => stage.seen < Infinity)
/** What ACMO is saying right now */
export const useLine = () => useSyncExternalStore(subscribe, () => line)

export function setStatus(next) {
  status = document.documentElement.dataset.acmo = next
  tell()
}

/** The loading screen opens. Whatever starts now, people see it */
export function reveal() {
  stage.seen = performance.now()
  tell(); stage.wake()
}

/**
 * ACMO says something: he pulls a face, makes the gesture the real robot makes for it, and
 * a caption shows up under his chin. hold: keep the face at least this many milliseconds
 */
export function say(words, face, hold = 0) {
  const talk = 400 + words.length * 45, since = performance.now()
  stage.mood = { face, since, hush: since + talk, until: since + Math.max(talk, hold) }
  stage.wake()
  line = words; clearTimeout(hush); tell()
  hush = setTimeout(() => { line = ''; tell() }, talk + 1800)
}

const SHUT = 90, SWAP = 130, OPEN = 220 // the robot's own blink, in milliseconds
let shown = null, cut
/**
 * Puts a picture on ACMO's screen, or gives him his face back when src is empty.
 * He blinks and it is there, like a cut in a film. The picture fills the glass, cropped from the top.
 */
export async function show(src) {
  const turn = cut = {}
  let next = null
  if (src) { next = new Image(); next.src = src; await next.decode().catch(() => { next = null }) }
  if (turn !== cut || next?.src === shown?.src) return // something newer was asked for, or it is already there
  const last = shown, since = performance.now()
  shown = next
  stage.paint = (ctx, w, h, now) => {
    const t = now - since, picture = t < SWAP ? last : next
    if (picture) {
      const scale = Math.max(w / picture.width, h / picture.height)
      ctx.drawImage(picture, (w - picture.width * scale) / 2, 0, picture.width * scale, picture.height * scale)
    }
    const lid = t < SHUT ? t / SHUT : t < SWAP ? 1 : Math.max(0, 1 - (t - SWAP) / (OPEN - SWAP))
    if (picture && lid) { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, h / 2 * lid); ctx.fillRect(0, h - h / 2 * lid, w, h / 2 * lid) }
    if (t < OPEN) stage.wake()
    else if (!next) stage.paint = null
    return Boolean(picture)
  }
  stage.wake()
}
