import { use, useEffect, useMemo, useRef } from 'react'
import { useFrame, useLoader, useThree } from '@react-three/fiber'
import { Box3, CanvasTexture, DoubleSide, MathUtils, Matrix4, MeshStandardMaterial, NoColorSpace, SRGBColorSpace, TextureLoader, Vector3 } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { stage } from '../bridge'
import { createFace } from './face'
import { BELT, PARTS } from './rig'
import { LINKS, TRACK_LENGTH, TRACK_X, WHEEL_RADIUS, trackAt } from './track'
import model from './acmo.glb?url'
import aoUrl from './ao.webp'
import shadowUrl from './shadow.webp'

const std = (color, roughness, metalness, more) => new MeshStandardMaterial({ color, roughness, metalness, ...more })
// The lamp burns a white hole into his face when the glass mirrors it. The soft boxes around him may stay in it
const withoutLamp = shader => { shader.fragmentShader = shader.fragmentShader.replace('#include <lights_fragment_end>', '$&\nreflectedLight.directSpecular = vec3(0.);') }
const makeMaterials = (aoMap, screen) => ({
  Shell: std('#0d0d0f', .62, 0), Hull: std('#141518', .4, .35), Trim: std('#b9bcc0', .32, 1),
  // Only the hull mesh is unwrapped for the baked shading
  hull: { Hull: std('#141518', .4, .35, { aoMap, side: DoubleSide }), Trim: std('#a9acb0', .34, 1, { aoMap }), Deck: std('#1310a0', .42, .1, { aoMap }) },
  Part: std('#fff', .5, .1, { vertexColors: true }),
  Steel: std('#8d9092', .42, 1), Dark: std('#1b1c1f', .5, .6), Cable: std('#efefec', .45, 0),
  Screen: std('#000', .1, 0, { emissive: '#fff', emissiveMap: screen, toneMapped: false, onBeforeCompile: withoutLamp }),
})

// Not a preload link with useLoader: Safari downloads such a file twice
const loaded = (stage.model ?? fetch(model).then(r => r.arrayBuffer())).then(file => new GLTFLoader().parseAsync(file, ''))

const m4 = new Matrix4(), side = new Vector3(), up = new Vector3(), back = new Vector3(), spot = new Vector3(), at = [0, 0, 0, 0]
/** How far one part has moved out. Parts leave one after the other */
const leave = (open, late) => MathUtils.smoothstep(open, late, late + .6)

export function Acmo({ rig, resolution = 1024 }) {
  const { scene } = use(loaded)
  const [aoMap, shadow] = useLoader(TextureLoader, [aoUrl, shadowUrl])
  const invalidate = useThree(s => s.invalidate)
  const root = useRef(), ground = useRef(), steel = useRef(), pins = useRef()

  const robot = useMemo(() => {
    aoMap.flipY = false; aoMap.colorSpace = NoColorSpace; aoMap.needsUpdate = true
    const canvas = document.createElement('canvas')
    canvas.width = resolution; canvas.height = Math.round(resolution * .6535) // the ratio of the glass
    const screen = new CanvasTexture(canvas)
    screen.flipY = false; screen.colorSpace = SRGBColorSpace; screen.anisotropy = 4
    const materials = makeMaterials(aoMap, screen), body = scene.clone(true), link = []
    body.traverse(o => {
      if (!o.isMesh) return
      o.material = (/^(Hull|Lid)(_\d)?$/.test(o.name) ? materials.hull : materials)[o.material.name]
      if (o.parent.name === 'Link') link.push(o)
    })
    link.forEach(o => o.removeFromParent())
    const find = name => body.getObjectByName(name)
    return {
      body, screen, glass: materials.Screen, link, canvas, ctx: canvas.getContext('2d'), face: createFace(), neck: find('Neck'), head: find('Head'),
      wheels: ['L', 'R'].map(s => [...'FTR'].map(k => find(`Wheel${s}${k}`)).concat([0, 1, 2].map(i => find(`Roller${s}${i}`)))),
      parts: Object.entries(PARTS).map(([name, away]) => { const part = find(name); return { part, home: part.position.clone(), away } }),
      inside: find('Inside'), rolled: [NaN, NaN], open: NaN, stale: true,
    }
  }, [scene, aoMap, resolution])

  useEffect(() => {
    let live = true
    // The glyph font can land after the first draw
    document.fonts.load('700 40px "JetBrains Mono"').then(() => { if (live) { robot.stale = true; invalidate() } })
    return () => { live = false; clearTimeout(robot.timer); robot.screen.dispose(); robot.body.traverse(o => o.material?.dispose()) }
  }, [robot, invalidate])

  useFrame(({ gl, scene: world, camera, size }) => {
    const now = performance.now(), { face, ctx, canvas, head, neck, glass } = robot, g = root.current
    if (glass.envMap !== world.environment) { glass.envMap = world.environment; glass.needsUpdate = true }
    // His picture stays up while the shaders are built in the background, the ones for his inside too.
    // Built on demand, each of them freezes the page for a moment
    robot.building ??= gl.compileAsync(world, camera).then(() => { rig.ready = true; invalidate() })
    g.visible = !rig.hidden
    clearTimeout(robot.timer)
    if (rig.hidden) return
    g.position.set(rig.x, rig.y, rig.z); g.scale.setScalar(rig.scale); g.rotation.set(rig.pitch, rig.yaw, rig.roll)
    neck.rotation.y = rig.headYaw
    head.rotation.x = -.3 + rig.headPitch; head.rotation.z = rig.headRoll
    ground.current.material.opacity = .62 * rig.shadow * (1 - .6 * rig.open)
    glass.envMapIntensity = rig.gloss; glass.envMapRotation.copy(world.environmentRotation)

    const moved = rig.open !== robot.open
    if (moved) {
      robot.open = rig.open; robot.inside.visible = rig.open > 0
      for (const { part, home, away: [x, y, z, late, tip, closer = 1] } of robot.parts) {
        const out = leave(rig.open, late)
        part.position.set(x, y, z).multiplyScalar(out).add(home)
        if (tip) { part.rotation.x = tip * out; part.scale.setScalar(1 + (closer - 1) * out) }
      }
    }

    ;[rig.left, rig.right].forEach((rolled, t) => {
      if (rolled === robot.rolled[t] && !moved) return
      robot.rolled[t] = rolled
      const x = TRACK_X + PARTS.TrackL[0] * leave(rig.open, 0) + BELT * leave(rig.open, .1)
      for (let i = 0; i < LINKS; i++) {
        trackAt(i / LINKS * TRACK_LENGTH - rolled, at)
        up.set(0, at[3], at[2]); back.set(0, -at[2], at[3]); side.crossVectors(up, back)
        m4.makeBasis(side, up, back).setPosition(t ? -x : x, at[1], at[0])
        steel.current.setMatrixAt(t * LINKS + i, m4); pins.current.setMatrixAt(t * LINKS + i, m4)
      }
      steel.current.instanceMatrix.needsUpdate = pins.current.instanceMatrix.needsUpdate = true
      robot.wheels[t].forEach((w, i) => { w.rotation.x = rolled / (i < 3 ? WHEEL_RADIUS : .075) })
    })

    if (stage.pins.size) {
      g.updateMatrixWorld()
      for (const [name, place] of stage.pins) {
        const part = robot.body.getObjectByName(name)
        part.userData.centre ??= part.worldToLocal(new Box3().setFromObject(part).getCenter(new Vector3()))
        spot.copy(part.userData.centre).applyMatrix4(part.matrixWorld).project(camera)
        place((spot.x + 1) / 2 * size.width, (1 - spot.y) / 2 * size.height, rig.labels)
      }
    }

    face.set(rig.face, now); face.speak(rig.voice, now); face.sleep(rig.asleep, now)
    face.look(rig.look?.[0], rig.look?.[1], now)
    const still = rig.still || Boolean(rig.paint) // behind a picture his face waits
    const moving = face.tick(now, still)
    if (moving || robot.stale || rig.paint) {
      robot.stale = false
      ctx.fillStyle = '#000'; ctx.fillRect(0, 0, canvas.width, canvas.height)
      if (!rig.paint?.(ctx, canvas.width, canvas.height, now)) face.draw(ctx, canvas.width, canvas.height, now)
      robot.screen.needsUpdate = true
    }
    // The canvas sleeps between blinks
    if (moving) invalidate()
    else robot.timer = setTimeout(invalidate, face.due(now, still))
  })

  return (
    <group ref={root}>
      <primitive object={robot.body} />
      <instancedMesh ref={steel} args={[robot.link[0].geometry, robot.link[0].material, LINKS * 2]} frustumCulled={false} />
      <instancedMesh ref={pins} args={[robot.link[1].geometry, robot.link[1].material, LINKS * 2]} frustumCulled={false} />
      <mesh ref={ground} rotation-x={-Math.PI / 2} position-y={.004} renderOrder={-1}>
        <planeGeometry args={[3.4, 3.4]} />
        <meshBasicMaterial color="#000" transparent depthWrite={false} toneMapped={false} alphaMap={shadow} />
      </mesh>
    </group>
  )
}
