import { Suspense, use, useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Box3, Group, MathUtils, MeshStandardMaterial, Vector3 } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { download, stage } from '../bridge'
import model from './props.glb?url'

const { clamp, damp } = MathUtils
const MOVE = 900 // milliseconds
const arc = t => Math.sin(Math.PI * t)
// One says something and leans in, then the other one
const talk = (o, t) => ['One', 'Two'].forEach((who, i) => {
  const at = clamp(t * 2 - i, 0, 1), grown = t === 0 ? 1 : clamp(at * 3.4, .001, 1)
  o.getObjectByName(`Say${who}`).scale.setScalar(grown * (1 + arc(clamp(at * 2.2, 0, 1)) * .2))
  o.getObjectByName(who).rotation.z = arc(at) * (i ? .16 : -.16)
})
// How each model rests (pitch, yaw, roll), and what it does when somebody picks it. t goes from 0 to 1
const MODELS = {
  laptop: { rest: [.32, -.55, 0], move: (o, t) => { o.getObjectByName('Lid').rotation.x = arc(t) * 1.75 } }, // claps
  people: { rest: [.14, -.12, 0], move: talk },
  crown: { rest: [.16, -.35, -.16], move: (o, t) => { o.position.y += arc(t) * .5; o.rotation.y += t * Math.PI * 2 } }, // up in the air, one turn, and back
  hammer: { rest: [.1, -.5, -.45], move: (o, t) => { o.rotation.z += t < .55 ? arc(t / 1.1) * .8 : .8 * (1 - (t - .55) / .45) - arc((t - .55) / .45) * 1.1 } }, // winds up and hits
}

let loaded

/** The models are built behind the loading screen, or when a box for one comes near the screen on a page that people went on to */
export function Props({ still }) {
  const [near, setNear] = useState(false)
  useFrame(({ size }) => { if (!near && [...stage.props.keys()].some(el => stage.seen === Infinity || el.getBoundingClientRect().top < size.height * 2.5)) setNear(true) })
  return near && <Suspense fallback={null}><Things still={still} /></Suspense>
}

/** Stands a model in the box of every <Prop> on the page */
function Things({ still }) {
  const { scene } = use(loaded ??= download(model).file.then(file => new GLTFLoader().parseAsync(file, ''))), root = useRef()
  const materials = useMemo(() => ({
    Matte: new MeshStandardMaterial({ vertexColors: true, roughness: .45 }),
    Metal: new MeshStandardMaterial({ vertexColors: true, roughness: .28, metalness: 1 }),
  }), [])
  useEffect(() => () => Object.values(materials).forEach(m => m.dispose()), [materials])

  const stand = (el, prop) => {
    const object = new Group(), body = new Group(), thing = scene.getObjectByName(prop.name).clone(true)
    thing.traverse(o => { if (o.isMesh) o.material = materials[o.material.name] })
    // Centred, and one unit big in the pose it rests in
    body.add(thing); object.add(body)
    const { rest: [pitch, yaw, roll] } = MODELS[prop.name], bounds = new Box3()
    bounds.setFromObject(thing).getCenter(thing.position).negate()
    object.rotation.set(pitch, yaw, 0); body.rotation.z = roll
    const { x, y } = bounds.setFromObject(object, true).getSize(new Vector3())
    thing.position.divideScalar(Math.max(x, y)); thing.scale.setScalar(1 / Math.max(x, y))
    root.current.add(object)
    Object.assign(object.userData, { el, prop, body, since: -MOVE, size: 0, yaw: null, pitch: 0 })
    return object
  }

  useFrame(({ size, viewport, invalidate }, delta) => {
    const now = performance.now(), dt = Math.min(delta, 1 / 30), unit = viewport.height / size.height
    let busy = false
    for (const object of [...root.current.children]) if (stage.props.get(object.userData.el) !== object.userData.prop) object.removeFromParent()
    for (const [el, prop] of stage.props) {
      const box = el.getBoundingClientRect(), object = prop.object ??= stand(el, prop), own = object.userData
      object.visible = box.width > 0 && box.bottom > -box.height && box.top < size.height + box.height
      if (!object.visible) continue
      const x = (box.left + box.width / 2) / size.width, y = (box.top + box.height / 2) / size.height
      const { rest: [pitch, yaw, roll], move } = MODELS[prop.name], { body } = own
      if (prop.active && !own.active) own.since = now
      own.active = prop.active
      // It turns while the page moves, and leans towards the pointer
      const look = !still && stage.pointer, to = (k, target, speed) => { own[k] = still || own[k] === null ? target : damp(own[k], target, speed, dt); if (Math.abs(own[k] - target) > .001) busy = true; return own[k] }
      object.rotation.set(
        to('pitch', pitch + (look ? clamp(look[1] - (y * 2 - 1), -1, 1) * .25 : 0), 6),
        to('yaw', yaw + (still ? 0 : (y - .5) * .9) + (look ? clamp(look[0] - (x * 2 - 1), -1, 1) * .45 : 0), 6), 0)
      object.scale.setScalar(Math.min(box.width, box.height) * unit * to('size', prop.active && !still ? 1.14 : 1, 9))
      object.position.set((x - .5) * viewport.width, (.5 - y) * viewport.height, 0)
      body.position.set(0, 0, 0); body.rotation.set(0, 0, roll)
      const t = (now - own.since) / MOVE
      if (t < 1 && !still) busy = true
      move(body, still ? 1 : clamp(t, 0, 1))
    }
    if (busy) invalidate()
  })

  return <group ref={root} />
}
