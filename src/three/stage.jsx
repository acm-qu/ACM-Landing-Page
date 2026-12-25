import { Suspense, useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Euler, MathUtils, NeutralToneMapping, setConsoleFunction, Vector3 } from 'three'
import { Acmo } from './acmo/acmo'
import { moveAt } from './acmo/body'
import { ACMO_HEIGHT, createRig } from './acmo/rig'
import { TRACK_X } from './acmo/track'
import { NAP, say, stage } from './bridge'
import { cueNear, layCues, poseAt, stillAt } from './director'
import { fly } from './flight'
import { Props } from './props/props'
import { Studio } from './studio'

// Fiber 9 still builds a THREE.Clock, which three 0.188 warns about on every load
setConsoleFunction((type, message, ...rest) => { if (!String(message).includes('THREE.Clock')) console[type](message, ...rest) })

const FOV = 20, DISTANCE = 12
const VIEW = 2 * DISTANCE * Math.tan(MathUtils.degToRad(FOV / 2)) // world units from the top of the screen to the bottom
const NARROW = '(max-width: 800px), (max-aspect-ratio: 1)' // the same query as in the stylesheets
// The glass when he holds his head upright, in model units
const GLASS = { width: 1.414, height: .924, up: 1.235, forward: .131 }
const { clamp, damp, lerp } = MathUtils, TURN = Math.PI * 2
const aim = new Vector3(), turned = new Euler()

/** The scale at which the glass covers a viewport. The margin hides its round corners */
const coverScale = aspect => Math.max(...[[VIEW, GLASS.height], [VIEW * aspect, GLASS.width]].map(([view, glass]) => view / (glass + view * GLASS.forward / DISTANCE))) * 1.1

/** The height of the screen while a phone shows its address bar. Only CSS knows it */
function smallHeight() {
  const probe = document.createElement('i')
  probe.style.cssText = 'position: fixed; height: 100svh'
  document.body.append(probe)
  const { height } = probe.getBoundingClientRect()
  probe.remove()
  return height
}

/** Reads the scroll position, walks ACMO to where the page wants him */
function Guide({ rig, onStatus }) {
  const invalidate = useThree(s => s.invalidate), size = useThree(s => s.size), get = useThree(s => s.get)
  const laid = useRef([]), at = useRef(null), ready = useRef(0), awake = useRef(false), said = useRef(new Set()), move = useRef({ name: null, since: 0, scroll: 0, forward: 0, turn: 0, head: 0 }), air = useRef({ on: false })
  const calm = useMemo(() => matchMedia('(prefers-reduced-motion: reduce)'), [])

  useEffect(() => {
    const narrow = matchMedia(NARROW)
    const offset = el => { const r = el.getBoundingClientRect(); return { top: r.top + scrollY, height: r.height } }
    stage.wake = () => invalidate()
    // The canvas size, not innerHeight: a phone's address bar changes that one mid scroll
    stage.measure = () => { laid.current = layCues([...stage.stations], { ...get().size, small: smallHeight() }, narrow.matches, offset); invalidate() }
    const point = e => { if (e.pointerType === 'mouse') { stage.pointer = [e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1]; invalidate() } }
    const leave = () => { stage.pointer = null; invalidate() }
    const page = new ResizeObserver(() => stage.measure())
    page.observe(document.body)
    addEventListener('scroll', stage.wake, { passive: true }); addEventListener('pointermove', point, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave); calm.addEventListener('change', stage.wake)
    stage.measure()
    return () => {
      page.disconnect(); removeEventListener('scroll', stage.wake); removeEventListener('pointermove', point)
      document.documentElement.removeEventListener('pointerleave', leave); calm.removeEventListener('change', stage.wake)
      stage.wake = stage.measure = () => {}
    }
  }, [invalidate, get, calm])

  useEffect(() => stage.measure(), [size])

  useFrame((_, delta) => {
    if (!rig.ready || !laid.current.length) { rig.hidden = true; return } // still loading, or no section wants him
    // After a nap the first delta is the whole nap. Steps over .075 shake the spring in flight.js
    const dt = Math.min(delta, awake.current ? .07 : 1 / 60)
    const now = performance.now(), still = calm.matches
    const goal = still ? stillAt(laid.current, scrollY, size.height) : poseAt(laid.current, scrollY)
    const wide = size.width / size.height
    const first = !at.current
    const p = at.current ??= { ...goal, turn: 0, lookX: 0, lookY: 0, scroll: scrollY, nod: 0 }
    const scrolled = (scrollY - p.scroll) / size.height; p.scroll = scrollY
    const snap = still || first || goal.hidden || Math.abs(scrolled) > 1 // after a jump he is already there
    const to = (k, target, speed) => { p[k] = snap ? target : damp(p[k], target, speed, dt); return Math.abs(p[k] - target) > .0004 }

    if (!still) p.y -= goal.page * scrolled // on the page he moves with it, without the easing

    // The body travels, and faces where it is going
    const x0 = p.x, size0 = p.size, yaw0 = rig.yaw
    let busy = [to('aimX', goal.aimX, 6), to('aimY', goal.aimY, 6), to('aimZ', goal.aimZ, 6), to('size', goal.size, 4), to('yaw', goal.yaw, 4), to('pitch', goal.pitch, 4), to('shadow', goal.shadow, 6), to('drive', goal.drive, 6), to('zoom', goal.zoom, 14), to('open', goal.open, 8), to('labels', goal.labels, 10)].some(Boolean)
    const f = air.current, hand = !still && stage.hand && [stage.hand[0] / size.height, stage.hand[1] / size.height]
    if (!f.on && (hand || (stage.push && !still))) {
      const [vx, vy] = stage.push ?? [0, 0]
      Object.assign(f, { on: true, rest: 0, x: p.x * wide, y: p.y, vx, vy, grip: hand && [hand[0] - p.x * wide, hand[1] - p.y] })
    }
    stage.push = null
    if (f.on) { // somebody has him, or had him a moment ago
      if (fly(f, hand && [hand[0] - f.grip[0], hand[1] - f.grip[1]], goal.y, dt) > .5) dispatchEvent(new Event('acmo:thump'))
      p.x = f.x / wide; p.y = f.y
      const away = p.x < -.15 || p.x > 1.15
      f.rest = f.down ? f.rest || now + (away ? 900 : 350) : 0
      if (f.rest && now > f.rest) { f.on = false; dispatchEvent(new CustomEvent('acmo:back', { detail: away })) }
      busy = true
    } else busy = [to('x', goal.x, 4), to('y', goal.y, 4)].some(Boolean) || busy
    rig.roll = damp(rig.roll, f.on && !f.down ? clamp(f.vx * -.3, -.5, .5) : 0, 9, dt)
    const lifted = f.on ? Math.max(0, goal.y - p.y) : 0

    const step = f.on ? 0 : (p.x - x0) * wide / Math.max(p.size, .05) // in body heights
    busy = to('turn', snap ? 0 : clamp(step / dt * .55, -1.15, 1.15), 5) || busy

    // Eyes lead, the head follows. On touch screens he follows the scroll instead
    const see = goal.look && stage.pointer
    const dx = see ? clamp(stage.pointer[0] - (p.x * 2 - 1), -1.4, 1.4) : 0
    const dy = see ? clamp(stage.pointer[1] - ((p.y - p.size * .7) * 2 - 1), -1.2, 1.2) : 0
    const speed = clamp(scrolled / dt * .25, -.3, .3)
    busy = [to('lookX', dx, 5), to('lookY', dy, 5), to('nod', see ? 0 : speed, 6), to('headYaw', goal.headYaw, 5), to('headPitch', goal.headPitch, 5), to('headRoll', goal.headRoll, 5)].some(Boolean) || busy

    const wx = (p.x - .5) * VIEW * wide, wy = (.5 - p.y) * VIEW
    rig.shadow = p.shadow * (1 - p.zoom) * clamp(1 - lifted * 5, 0, 1); rig.open = p.open < .002 ? 0 : p.open ** 1.8; rig.labels = p.labels; rig.gloss = .6 * (1 - p.zoom)
    rig.x = wx; rig.y = wy; rig.scale = p.size * VIEW / ACMO_HEIGHT
    // Turning by the viewing angle keeps him looking the same wherever he stands on screen
    rig.tilt = [p.pitch + Math.atan(wy / DISTANCE), -Math.atan(wx / DISTANCE)]
    rig.yaw = p.yaw * (1 - Math.min(1, Math.abs(p.turn))) + p.turn + rig.tilt[1]
    rig.pitch = rig.tilt[0]
    rig.z = 0
    if (p.aimY || p.aimX || p.aimZ) {
      aim.set(p.aimX, p.aimY, p.aimZ).multiplyScalar(rig.scale).applyEuler(turned.set(rig.pitch, rig.yaw, 0))
      rig.x -= aim.x; rig.y -= aim.y; rig.z -= aim.z
    }
    rig.headYaw = p.headYaw - p.turn * .75 + p.lookX * .42
    rig.headPitch = p.headPitch + p.lookY * .2 + p.nod; rig.headRoll = p.headRoll + p.lookX * -.03
    rig.look = see ? [clamp(dx * 1.4, -1, 1), clamp(dy * 1.4, -1, 1)] : null

    const inside = goal.zoom > .99999 && p.zoom > .995 // not before the last of the hero is off the screen
    if (inside !== rig.inside) document.documentElement.toggleAttribute('data-inside', rig.inside = inside)
    rig.hidden = goal.hidden || inside
    if (p.zoom) {
      const scale = rig.scale, keep = 1 - p.zoom, eyes = (rig.y + GLASS.up * scale) * keep
      rig.scale = Math.exp(lerp(Math.log(scale), Math.log(coverScale(wide)), p.zoom))
      rig.x *= keep; rig.y = eyes - GLASS.up * rig.scale
      rig.yaw *= keep; rig.pitch *= keep; rig.tilt = rig.tilt.map(a => a * keep); rig.headYaw *= keep; rig.headRoll *= keep
      rig.headPitch = lerp(rig.headPitch, .3, p.zoom) // .3 cancels the resting tilt
    }

    // His gestures, on top of wherever he is. The routine outlives the face that started
    // it, but he drops it and turns the short way home when the reader scrolls on
    const m = move.current, mooded = stage.mood, forward0 = m.forward
    if (mooded && mooded.since !== m.since) Object.assign(m, { name: still ? null : mooded.face, since: mooded.since, scroll: scrollY })
    if (Math.abs(scrollY - m.scroll) > size.height * .25) m.name = null
    const g = m.name && moveAt(m.name, now - m.since)
    if (g?.busy) Object.assign(m, g)
    else {
      if (g) Object.assign(m, { ...g, name: null })
      m.turn -= Math.round(m.turn / TURN) * TURN
      for (const k of ['forward', 'turn', 'head']) m[k] = Math.abs(m[k]) < .001 ? 0 : damp(m[k], 0, 7, dt)
    }
    rig.yaw += m.turn; rig.headYaw += m.head
    rig.x += Math.sin(rig.yaw) * m.forward * rig.scale
    rig.z += Math.cos(rig.yaw) * Math.cos(rig.pitch) * m.forward * rig.scale
    rig.y -= Math.cos(rig.yaw) * Math.sin(rig.pitch) * m.forward * rig.scale
    busy ||= Boolean(m.name || m.forward || m.turn || m.head)

    const forward = step * Math.sin(rig.yaw) * ACMO_HEIGHT + (p.size - size0) * 2.4 + m.forward - forward0 + p.drive * scrolled * ACMO_HEIGHT / p.size, spin = (rig.yaw - yaw0) * TRACK_X
    const kick = lifted > .02 ? dt * 5 : 0 // his treads keep running when nothing is under them
    if (!first) { rig.left += forward - spin + kick; rig.right += forward + spin + kick }

    // The page shows a picture of him asleep while he loads. He takes over from it, then wakes up
    if (first) { ready.current = now; requestAnimationFrame(() => onStatus('live')) }
    const waking = now - Math.max(ready.current, stage.seen) < NAP
    const cue = !waking && !goal.hidden && cueNear(laid.current, scrollY, size.height * .12)
    if (stage.mood && now > stage.mood.until) stage.mood = null
    if (cue?.line && !stage.mood && !said.current.has(cue)) { said.current.add(cue); say(cue.line, goal.face) }

    const mood = stage.mood
    rig.face = waking ? 'idle' : mood?.face ?? goal.face
    rig.voice = stage.sound ? stage.sound() : mood && now < mood.hush ? 1 : 0; rig.asleep = waking || (!mood && goal.asleep)
    rig.still = still; rig.paint = stage.paint
    if ((awake.current = Boolean(busy || mood || (waking && stage.seen < Infinity)))) invalidate()

    const left = p.x * size.width, tall = p.size * size.height, feet = p.y * size.height
    const gone = goal.hidden || Math.abs(scrollY - m.scroll) > size.height * .5 // his words stay where he said them
    if (stage.bubble) Object.assign(stage.bubble.style, {
      opacity: gone ? 0 : clamp(1 - p.zoom * 5, 0, 1),
      transform: `translate(${clamp(left, 150, size.width - 150).toFixed(1)}px, ${(feet - tall * (.43 + rig.open * 2.62)).toFixed(1)}px)`,
    })
    if (stage.touch && (stage.touch.hidden = !cue?.poke) === false) {
      Object.assign(stage.touch.style, { width: `${tall}px`, height: `${tall * .95}px`, transform: `translate(${left - tall / 2}px, ${feet - tall * .95}px)` })
    }
  }, -1)

  return null
}

export default function Stage({ onStatus }) {
  const rig = useMemo(createRig, [])
  const phone = matchMedia(NARROW).matches
  return (
    <Canvas
      aria-hidden="true"
      frameloop="demand"
      dpr={[1, phone ? 1.5 : 1.75]}
      camera={{ fov: FOV, position: [0, 0, DISTANCE], near: 4, far: 30 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance', toneMapping: NeutralToneMapping }}
      resize={{ scroll: false, debounce: { scroll: 0, resize: 120 } }}
      // lvh, so the phone's address bar never resizes the drawing buffer mid scroll
      style={{ position: 'fixed', inset: '0 auto auto 0', width: '100%', height: '100lvh', zIndex: 1, pointerEvents: 'none' }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener('webglcontextlost', () => onStatus('still'))
        gl.domElement.addEventListener('webglcontextrestored', () => onStatus('live'))
      }}
    >
      <Suspense fallback={null}>
        <Studio rig={rig} />
        <Guide rig={rig} onStatus={onStatus} />
        <Acmo rig={rig} resolution={phone ? 640 : 1024} />
        <Props still={matchMedia('(prefers-reduced-motion: reduce)').matches} />
      </Suspense>
    </Canvas>
  )
}
