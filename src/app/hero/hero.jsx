import { useEffect, useRef } from 'react'
import { useNarrow } from '../../hooks/use-narrow'
import { NAP, say, stage, useSeen, useStage, useStation } from '../../three/bridge'
import Still from '../acmo/still'
import Cut from '../cut/cut'
import { CTA_1, CTA_1_LINK, CTA_2, CTA_2_LINK, DESCRIPTION, HELLO, TITLE } from './content'
import classes from './styles.module.css'

const CUES = [{
  at: .5, poke: true,
  wide: { x: .775, y: .95, size: .64, fit: .43, yaw: -.35, pitch: .16, face: 'happy' },
  narrow: { page: 1, x: .5, y: .71, size: .345, fit: .84, yaw: -.2, pitch: .14, face: 'happy' },
}]

let greeted = false // once per visit

const Hero = () => {
  const section = useRef(), title = useRef(), status = useStage(), seen = useSeen()
  const em = useNarrow() ? 4.2 : 4 // the width of every line
  useStation(section, CUES)

  // He is heavy. When he lands, the letters feel it
  useEffect(() => {
    const thump = () => [...title.current.children].forEach((line, i, { length }) =>
      line.animate({ scale: ['1 1', '1 .8', '1 1.07', '1 1'] }, { duration: 480, delay: (length - 1 - i) * 45, easing: 'ease-out' }))
    addEventListener('acmo:thump', thump)
    return () => removeEventListener('acmo:thump', thump)
  }, [])

  // He wakes up, hops, and says hello when he is back on the ground
  useEffect(() => {
    if (status !== 'live' || !seen || greeted || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const hello = () => { if (scrollY < innerHeight / 4) say(HELLO, 'happy') }
    const hop = setTimeout(() => {
      if (scrollY > innerHeight / 4) return
      greeted = true; stage.push = [0, -1]; stage.wake()
      addEventListener('acmo:back', hello, { once: true })
    }, NAP)
    return () => { clearTimeout(hop); removeEventListener('acmo:back', hello) }
  }, [status, seen])

  return (
    <section ref={section} id="hero" className={classes.hero}>
      <Still cue={CUES[0]} fetchPriority="high" />
      <h1 ref={title} className={classes.title} aria-label={TITLE.join(' ')}>
        {TITLE.map(line => <Cut key={line} em={em}>{line.toUpperCase()}</Cut>)}
      </h1>
      <div className={classes.about}>
        <p>{DESCRIPTION}</p>
        <div className={classes.actions}>
          <a className={classes.join} href={CTA_2_LINK} target="_blank" rel="noreferrer">{CTA_2}</a>
          <a className={classes.partner} href={CTA_1_LINK} target="_blank" rel="noreferrer">{CTA_1}</a>
        </div>
      </div>
    </section>
  )
}

export default Hero
