import { useEffect, useRef, useState } from 'react'
import { useNarrow } from '../../hooks/use-narrow'
import { useStation } from '../../three/bridge'
import Cut from '../cut/cut'
import Prop from '../prop/prop'
import { BANDS, TITLE } from './content'
import classes from './styles.module.css'

// No mascot here. He waits outside, on the right
const AWAY = { x: 1.6, y: .9, size: .4, hidden: true }
const CUES = [{ at: 0, shift: .5, wide: AWAY }, { at: 1, shift: -.5, wide: AWAY }]

/** Calls then once, when this much of the element is on screen */
const arrive = (el, threshold, then) => {
  const watch = new IntersectionObserver(seen => { if (seen.at(-1).isIntersecting) { then(); watch.disconnect() } }, { threshold })
  watch.observe(el)
  return () => watch.disconnect()
}

const Band = ({ verb, text, thing, colour }) => {
  const band = useRef()
  const [state, setState] = useState('away') // then here, and moving on arrival, hover and tap
  const move = () => setState('moving')

  // The word and the thing each wait for themselves: on phones the thing stands lower and arrives much later
  useEffect(() => arrive(band.current.firstChild, 0, () => setState('here')), [])
  useEffect(() => arrive(band.current.lastChild, .75, move), [])

  // The thing only moves when active turns true, so it has to turn false in between
  useEffect(() => {
    if (state !== 'moving') return
    const rest = setTimeout(setState, 1000, 'here')
    return () => clearTimeout(rest)
  }, [state])

  return (
    <li ref={band} className={classes.band} data-state={state} style={{ background: `var(--${colour})` }} onPointerEnter={e => e.pointerType === 'mouse' && move()} onClick={move}>
      <h3 className={classes.word} aria-label={verb}><Cut em={2.6}>{verb.toUpperCase()}</Cut></h3>
      <p className={classes.text}>{text}</p>
      <Prop name={thing} active={state === 'moving'} className={`${classes.thing} ${classes[thing]}`} />
    </li>
  )
}

const Highlights = () => {
  const section = useRef(), em = useNarrow() ? 4 : 8 // the width of the title: lower, wider letters on big screens
  useStation(section, CUES)

  return (
    <section ref={section} id="highlights" className={classes.highlights}>
      <h2 className={classes.title} aria-label={TITLE} style={{ '--em': em }}><Cut em={em}>{TITLE.toUpperCase()}</Cut></h2>
      <ul>{BANDS.map(band => <Band key={band.verb} {...band} />)}</ul>
    </section>
  )
}

export default Highlights
