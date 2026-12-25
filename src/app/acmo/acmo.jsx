import { Component, lazy, Suspense, useEffect, useRef, useState } from 'react'
import { setStatus, stage, useLine, useStage } from '../../three/bridge'
import model from '../../three/acmo/acmo.glb?url'
import { DROPPED, LIFTED, POKE, POKES, THROWN } from './content'
import { ready, speak } from './voice'
import classes from './styles.module.css'

const Stage = lazy(() => import('../../three/stage'))

const canRender = () => {
  if (navigator.connection?.saveData) return false
  const gl = document.createElement('canvas').getContext('webgl2')
  gl?.getExtension('WEBGL_lose_context')?.loseContext()
  return Boolean(gl)
}

// Whatever goes wrong in 3D, the page keeps its pictures and carries on
class Safe extends Component {
  state = { failed: false }
  static getDerivedStateFromError = () => ({ failed: true })
  componentDidCatch() { setStatus('still') }
  render() { return this.state.failed ? null : this.props.children }
}

const Acmo = () => {
  const [start, setStart] = useState(false)
  const [poked, setPoked] = useState(-1)
  const grip = useRef(null) // where the pointer went down, and whether it moved since
  const held = useRef(false) // a page can also make him jump, he only complains about people
  const line = useLine(), live = useStage() === 'live'
  const bubble = useRef(), touch = useRef()

  useEffect(() => {
    // The words and the pictures come first, 3D waits until the browser is idle
    const idle = window.requestIdleCallback ?? setTimeout
    const go = () => idle(() => { if (canRender()) { stage.model ??= fetch(model).then(r => r.arrayBuffer()); setStart(true) } else setStatus('still') })
    if (document.readyState === 'complete') { go(); return }
    addEventListener('load', go, { once: true })
    return () => removeEventListener('load', go)
  }, [])

  useEffect(() => {
    Object.assign(stage, { bubble: bubble.current, touch: touch.current })
    return () => { stage.bubble = stage.touch = null }
  }, [live])

  useEffect(() => {
    const back = ({ detail: away }) => { if (!held.current) return; held.current = false; const { line, face } = away ? THROWN : DROPPED; speak(line, face) }
    addEventListener('acmo:back', back)
    return () => removeEventListener('acmo:back', back)
  }, [])

  const poke = () => {
    if (grip.current?.moved) { grip.current = null; return } // that was a throw, not a poke
    const next = (poked + 1) % POKES.length
    setPoked(next); speak(POKES[next].line, POKES[next].face)
  }
  const hold = {
    onPointerDown: e => { if (e.button || e.ctrlKey) return; grip.current = { x: e.clientX, y: e.clientY }; e.currentTarget.setPointerCapture(e.pointerId); ready(POKES[(poked + 1) % POKES.length].line, LIFTED.line, DROPPED.line, THROWN.line) },
    onPointerMove: e => {
      const g = grip.current
      if (!g || g.let) return
      if (!g.moved) {
        // A thumb that goes up or down scrolls the page, it may start on him
        if (Math.hypot(e.clientX - g.x, e.pointerType === 'mouse' ? e.clientY - g.y : 0) < 8) return
        g.moved = held.current = true; speak(LIFTED.line, LIFTED.face, 1e4)
      }
      stage.hand = [e.clientX, e.clientY]; stage.wake()
    },
    onPointerUp: () => { if (grip.current) grip.current.let = true; stage.hand = null; stage.wake() },
    onPointerCancel: () => { grip.current = null; stage.hand = null; stage.wake() },
  }

  return (
    <>
      <Safe>
        <Suspense fallback={null}>{start && <Stage onStatus={setStatus} />}</Suspense>
      </Safe>
      {live && <>
        <div ref={bubble} className={classes.bubble} aria-hidden="true">{line && <p key={line}>{line}</p>}</div>
        <button ref={touch} className={classes.touch} type="button" onClick={poke} {...hold} aria-label={POKE} />
        <p className="visually-hidden" role="status">{POKES[poked]?.line}</p>
      </>}
    </>
  )
}

export default Acmo
