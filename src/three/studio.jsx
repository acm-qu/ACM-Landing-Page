import { useLayoutEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Color, Mesh, MeshBasicMaterial, PlaneGeometry, PMREMGenerator, Scene, Vector3 } from 'three'

// A product photo studio baked into one small environment map: soft boxes for the
// metal, black flags so the glass stays black. No HDRI to download.
// colour, brightness, width, height, position. Every panel faces the middle.
const PANELS = [
  ['#ffffff', 5, 6, 3, [0, 5, 1]], // key, above
  ['#ffffff', 4, 1, 5, [-5, 2.4, 1.5]], // tall strip, left
  ['#ffffff', 2.6, .8, 4, [5, 1.8, 0]], // tall strip, right
  ['#ffffff', 3, 5, 1, [0, 2.6, -5]], // rim, behind
  ['#000000', 1, 9, 6, [0, 2.2, 6]], // flag, front
  ['#0b0c0d', 1, 14, 14, [0, -3, 0]], // floor
]

export function Studio({ rig }) {
  const sun = useRef()
  const gl = useThree(s => s.gl), scene = useThree(s => s.scene), invalidate = useThree(s => s.invalidate)

  useLayoutEffect(() => {
    const room = new Scene(), middle = new Vector3(0, .8, 0), plane = new PlaneGeometry()
    room.background = new Color('#86b5b0') // the walls
    for (const [colour, power, w, h, at] of PANELS) {
      const panel = new Mesh(plane, new MeshBasicMaterial({ color: new Color(colour).multiplyScalar(power) }))
      panel.position.set(...at); panel.scale.set(w, h, 1); panel.lookAt(middle)
      room.add(panel)
    }
    const pmrem = new PMREMGenerator(gl)
    let baked
    const bake = () => { baked?.dispose(); baked = pmrem.fromScene(room, .02); scene.environment = baked.texture; invalidate() }
    bake()
    // Phones drop the GL context in the background, and baked light does not come back by itself
    gl.domElement.addEventListener('webglcontextrestored', bake)
    return () => {
      gl.domElement.removeEventListener('webglcontextrestored', bake)
      scene.environment = null; baked.dispose(); pmrem.dispose(); plane.dispose()
      room.children.forEach(p => p.material.dispose())
    }
  }, [gl, scene, invalidate])

  useFrame(() => {
    scene.environmentRotation.set(rig.tilt[0], rig.tilt[1], 0)
    sun.current.position.set(-2, 5, 4).applyEuler(scene.environmentRotation)
  })

  return <directionalLight ref={sun} position={[-2, 5, 4]} intensity={1.5} />
}
