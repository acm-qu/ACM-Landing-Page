// Where ACMO stands for a given scroll position.
// A pose is written in screen terms, so it survives any viewport:
//   x, y    where his treads touch the ground, 0 to 1 from the top left. Like svh in CSS, heights
//           mean the screen that is left while a phone shows its address bar
//   aim     [x, y, z] in model units: puts that point of him at x, y instead
//   size    his height as a fraction of the viewport height
//   fit     the most of the viewport width he may take up, 1 is all of it
//   yaw     body turn, pitch: how much we look down on him, in radians
//   headYaw, headPitch, headRoll
//   drive   0 to 1, how much the page rolls under his treads while you scroll. 1 when we look
//           down on him and the section is the floor he drives on
//   page    0 to 1. At 1 he stands on the page instead of the screen, and scrolls away with it. y is
//           where he is at the moment of the cue. For anything he should touch, or not slide over
//   shadow  0 to 1
//   zoom    0 to 1. At 1 the glass of his screen covers the whole viewport. Then the canvas steps
//           aside, html gets data-inside, and the page shows what is behind the glass, see mission
//   open    0 to 1. At 1 he is taken apart, see PARTS in acmo/rig.js
//   labels  0 to 1, how visible the names on his parts are, see stage.pins
//   face    one of the 8 expressions. asleep: eyes shut. look: false ignores the pointer
//   hidden  true leaves him out of the frame
const REST = { x: .5, y: .8, aimX: 0, aimY: 0, aimZ: 0, size: .6, fit: 9, yaw: 0, pitch: .12, headYaw: 0, headPitch: 0, headRoll: 0, drive: 0, page: 0, shadow: 1, zoom: 0, open: 0, labels: 0, face: 'idle', asleep: false, look: true, hidden: false }
const NUMBERS = Object.keys(REST).filter(k => typeof REST[k] === 'number')
const WIDTH = 1.2 // he is this much wider than he is tall
const ease = t => t * t * (3 - 2 * t)

/**
 * Flattens stations into cues with an absolute scroll offset, top to bottom. A section keeps him until
 * its last cue: cues of the next one that would come earlier wait. home is the offset without that wait.
 */
export function layCues(stations, { width, height, small = height }, narrow, topOf) {
  let last = -Infinity
  return stations.map(({ el, cues }) => ({ cues, ...topOf(el) })).sort((a, b) => a.top - b.top).flatMap(({ cues, top, height: length }) => {
    const laid = cues.map(cue => {
      const { aim: [aimX, aimY, aimZ] = [0, 0, 0], ...rest } = narrow ? cue.narrow ?? cue.wide : cue.wide
      const pose = { ...REST, aimX, aimY, aimZ, ...rest }
      pose.size = Math.min(pose.size * small / height, pose.fit * width / height / WIDTH)
      pose.y *= small / height
      const home = top + cue.at * length + ((cue.shift ?? 0) - .5) * small
      return { cue, pose, home, height, scroll: Math.max(home, last + 1) }
    }).sort((a, b) => a.scroll - b.scroll)
    last = laid.at(-1).scroll
    return laid
  })
}

export function poseAt(laid, scroll) {
  if (!laid.length) return { ...REST, hidden: true }
  const y = ({ pose, home, height }) => pose.y + pose.page * (home - scroll) / height
  const next = laid.findIndex(c => c.scroll > scroll)
  if (next < 1) { const end = laid.at(next); return { ...end.pose, y: y(end) } }
  const a = laid[next - 1], b = laid[next], t = ease((scroll - a.scroll) / (b.scroll - a.scroll))
  const pose = { ...(t < .5 ? a : b).pose, hidden: a.pose.hidden && b.pose.hidden }
  for (const k of NUMBERS) pose[k] = a.pose[k] + (b.pose[k] - a.pose[k]) * t
  pose.y = y(a) + (y(b) - y(a)) * t
  pose.size = a.pose.size ** (1 - t) * b.pose.size ** t // zooming feels even when every step is the same percentage
  return pose
}

/** For people who prefer less motion: no travelling and no zoom, he sits in each section like a picture */
export function stillAt(laid, scroll, height) {
  const places = laid.filter(c => !c.pose.zoom)
  if (!places.length) return { ...REST, hidden: true }
  const { pose, home } = places.reduce((a, b) => Math.abs(b.scroll - scroll) < Math.abs(a.scroll - scroll) ? b : a)
  return { ...pose, y: pose.y + (home - scroll) / height }
}

/** The cue ACMO has arrived at, if there is one within reach */
export const cueNear = (laid, scroll, reach) => laid.find(c => Math.abs(c.scroll - scroll) < reach)?.cue
