import { useEffect, useRef } from 'react'
import { stage, useStation } from '../../three/bridge'
import { LINE, PARTS, STOPS, TITLE } from './content'
import classes from './styles.module.css'

// First all of him in one picture, then a ride from his head down to his treads
const apart = { open: 1, yaw: -.45, pitch: .3, face: 'surprised' }
const poster = { wide: { ...apart, x: .7, y: .95, size: .205, labels: 1 }, narrow: { ...apart, x: .5, y: .885, size: .16, fit: .42, labels: 1 } }
const OPENING = [{ at: 0, shift: .5, line: LINE, ...poster }, { at: 1, shift: -.62, ...poster }]
const near = (aim, more) => [{
  at: .5,
  wide: { ...apart, x: .73, y: .52, size: .6, aim, ...more },
  narrow: { ...apart, y: .34, size: .5, fit: 1.25, aim, ...more, x: .5 },
}]
const RIDE = [
  near([0, 5.45, .2], { face: 'happy', pitch: .15 }),
  near([0, 3.75, 0], { yaw: -.75, pitch: .22 }),
  near([.05, 2.05, .3], { x: .8, yaw: -.3, pitch: .4 }),
  near([0, .6, 0], { x: .77, yaw: -.6, pitch: .34, size: .38 }),
]

const Label = ({ part, name, side }) => {
  const label = useRef()
  useEffect(() => {
    stage.pins.set(part, (x, y, shown) => { if (label.current) label.current.style.cssText = `opacity:${Math.max(0, shown * 4 - 3).toFixed(2)};transform:translate(${x.toFixed(1)}px,${y.toFixed(1)}px)` })
    return () => { stage.pins.delete(part) }
  }, [part])
  return <li ref={label} className={classes[side]}>{name}</li>
}

const Stop = ({ title, text, cues }) => {
  const stop = useRef()
  useStation(stop, cues)
  return (
    <li ref={stop} className={classes.stop}>
      <div>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </li>
  )
}

const Teardown = () => {
  const opening = useRef()
  useStation(opening, OPENING)

  return (
    <section id="inside" className={classes.teardown}>
      <div ref={opening} className={classes.opening}>
        <h2>{TITLE}</h2>
        <ul className={classes.labels}>{PARTS.map(p => <Label key={p.part} {...p} />)}</ul>
      </div>
      <ol>{STOPS.map((stop, i) => <Stop key={stop.title} {...stop} cues={RIDE[i] ?? RIDE.at(-1)} />)}</ol>
    </section>
  )
}

export default Teardown
