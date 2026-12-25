import { useEffect } from 'react'
import acmo from '../../three/acmo/acmo.glb?url'
import { download, reveal, stage } from '../../three/bridge'
import props from '../../three/props/props.glb?url'

const PATIENCE = 10000 // milliseconds in which nothing at all arrives. Then the connection is dead, and the page opens with what it has

/** Everything this page needs. Each one tells how much of it is here, from 0 to 1 */
function list() {
  const state = () => document.documentElement.dataset.acmo // see useStage
  const three = []
  if (state() !== 'still') {
    let code = 0
    import('../../three/stage').then(() => { code = 1 }, () => {})
    const models = [acmo, ...(stage.props.size ? [props] : [])].map(url => download(url))
    three.push(...models.map(model => () => model.done), () => code, () => +(state() === 'live' && [...stage.props.values()].every(prop => prop.object)))
  }
  return [
    ...three.map(part => () => state() === 'still' ? 1 : part()), // it broke, so there is nothing to wait for
    ...[...document.images].filter(img => img.getClientRects().length).map(img => {
      if (img.loading === 'lazy') { img.fetchPriority = 'low'; img.loading = 'eager' }
      return () => +img.complete
    }),
    ...[...document.fonts].filter(font => font.status !== 'unloaded').map(font => () => +(font.status !== 'loading')),
    ...performance.getEntriesByType('resource').filter(({ name }) => /\.(js|css)$/.test(name)).map(() => () => 1),
  ]
}

/** Lays a lit copy over a dark line. The copy is as long as what has arrived, from the edge of the screen to the logo */
function light(line) {
  const lit = line.cloneNode(true), wire = line.firstElementChild, length = wire.getTotalLength()
  const { a: scale, e: left, f: top } = line.ownerSVGElement.getScreenCTM()
  let hidden = 0, seen = length // the beginning of a wire is outside the screen
  while (seen - hidden > 1) {
    const middle = (hidden + seen) / 2, p = wire.getPointAtLength(middle), x = p.x * scale + left, y = p.y * scale + top
    if (x > 0 && x < innerWidth && y > 0 && y < innerHeight) seen = middle
    else hidden = middle
  }
  let last
  const show = done => {
    if (done === last) return
    last = done
    lit.firstElementChild.style.strokeDasharray = `${hidden + (length - hidden) * done} ${length}`
    lit.classList.toggle('on', done === 1)
  }
  lit.classList.add('lit')
  show(0) // before it is on the page, or it would grow to its first length
  line.after(lit)
  return show
}

const wait = ms => new Promise(done => setTimeout(done, ms))

/** The frame of the logo closes, then the camera flies through it into the page */
async function leave(screen) {
  const [door, board] = screen.children
  const bars = document.querySelector('[name=theme-color]') // of the phone, see index.html
  const play = (el, keyframes, options) => el.animate(keyframes, { fill: 'both', ...options }).finished
  try {
    screen.inert = true
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { reveal(); return await play(screen, { opacity: [1, 0] }, { duration: 200 }) }
    await wait(320) // the last wires are still lighting up
    screen.classList.add('closed')
    await wait(230)
    const { a: scale, e: left, f: top } = board.getScreenCTM(), x = left + 438.5 * scale, y = top + 482.3 * scale // the middle of the frame
    const zoom = 1.1 * (Math.max(x, innerWidth - x) + Math.max(y, screen.offsetHeight - y)) / (302.8 * scale) // until all of the screen is inside
    door.style.transformOrigin = board.style.transformOrigin = `${x}px ${y - board.getBoundingClientRect().top}px`
    // What a camera at a steady speed sees: things grow faster the closer they are
    const flight = Array.from({ length: 25 }, (_, i) => { const t = i / 24, way = t * t * (3 - 2 * t); return { transform: `scale(${1 / (1 - way * (1 - 1 / zoom))})` } })
    reveal()
    play(door, { transform: ['none', 'scale(3.5)'], opacity: [1, 0] }, { duration: 440, easing: 'cubic-bezier(.5, 0, .9, .6)' })
    await play(board, flight, { duration: 1000 })
  } finally {
    screen.remove(); bars.content = '#3ae4d1'
    if (document.documentElement.dataset.acmo === 'live') download(props) // for the next page, if this one had none
  }
}

/** The screen itself is in index.html, so that it is there before any of this has arrived */
const Loading = () => {
  useEffect(() => {
    const screen = document.getElementById('loading')
    if (!screen || screen.dataset.lit) return
    screen.dataset.lit = true
    const parts = list(), [wires, frame] = ['.wire', '.frame'].map(lines => [...screen.querySelectorAll(lines)].map(light))
    let most = 0, idle = 0, last = performance.now()
    const look = () => {
      const done = parts.map(part => part()), all = done.reduce((sum, part) => sum + part) / done.length
      wires.forEach((show, i) => show(done[i * 17 % wires.length % done.length])) // 17 scatters the files over the board
      frame.forEach(show => show(all))
      const now = performance.now()
      idle = all > most ? 0 : idle + Math.min(now - last, 100) // a tab in the background gets no frames, that time does not count
      most = Math.max(most, all); last = now
      if (all < 1 && idle < PATIENCE) requestAnimationFrame(look)
      else { frame.forEach(show => show(1)); leave(screen) }
    }
    requestAnimationFrame(look)
  }, [])

  return null
}

export default Loading
