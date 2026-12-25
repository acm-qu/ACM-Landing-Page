import { useEffect, useRef } from 'react'
import { useNarrow } from '../../hooks/use-narrow'
import { stage, useStation } from '../../three/bridge'
import Cut from '../cut/cut'
import { CTA, EVENTS, TITLE } from './content'
import classes from './styles.module.css'

// His lane: where the middle of it is and how wide, in screen widths. The stylesheet
// draws the tracks from the same numbers, so they always meet his treads
const WIDE = { x: .082, fit: .096 }, NARROW = { x: .085, fit: .11 }
const LANE = { '--wide-x': WIDE.x, '--wide-fit': WIDE.fit, '--narrow-x': NARROW.x, '--narrow-fit': NARROW.fit }

// Seen from above he drives down the page. Yaw and the bit of x undo the perspective near
// the edge of the screen, so his treads run straight and stay on the tracks. He looks ahead:
// from above, a head that turns to the mouse is a tablet that lies there crooked.
// On phones he would be as small as a stamp and only noise, so there small.svg drives instead
const pose = more => {
  const above = { y: .6, pitch: 1.25, headPitch: -.45, drive: 1, look: false, face: 'happy', ...more }
  return { wide: { ...above, ...WIDE, x: WIDE.x + .003, yaw: -.2, headYaw: -.06 }, narrow: { ...above, ...NARROW, hidden: true } }
}
const START = pose({ y: -.3, hidden: true }), DRIVE = pose(), END = pose({ y: 1.3, hidden: true })
const CUES = matchMedia('(prefers-reduced-motion: reduce)').matches
  ? [{ at: 1, shift: -.5, ...pose({ y: .9 }) }, { at: 1, shift: .5, ...pose({ y: -.1 }) }] // parked where the tracks end
  : [{ at: 0, shift: -.5, ...START }, { at: 0, shift: .2, ...START }, { at: 0, shift: .5, ...DRIVE }, { at: 1, shift: -1, ...DRIVE }, { at: 1, shift: -.55, ...END }] // gone before the next section takes over

const ratio = photo => photo && `${photo.width / photo.height}fr`

const Event = ({ narrow, title, date, day, description, photos, bullets, link, layout }) => {
  const name = title.join(' '), em = narrow ? 6.5 : 12.4 // the width of the column in font sizes, every line fills it
  return (
    <article className={`${classes.event} ${classes[photos[2] ? layout : 'beside']}`} style={{ '--b': ratio(photos[1]), '--c': ratio(photos[2]) }}>
      <time className={classes.date} dateTime={day}>{date}</time>
      <h3 className={classes.heading} style={{ '--em': em }} aria-label={name}>
        {(narrow ? title : [name]).map(line => <Cut key={line} em={em}>{line}</Cut>)}
      </h3>
      <p className={classes.text}>{description}</p>
      {photos.map(({ focus, ...photo }) => <img key={photo.src} {...photo} loading="lazy" style={{ objectPosition: focus }} />)}
      <ul className={classes.notes}>
        {bullets.map(bullet => {
          const [note, text] = bullet.split(/:\s*(.+)/)
          return <li key={note}><strong>{note}</strong> {text}</li>
        })}
      </ul>
      <a className={classes.link} href={link} target="_blank" rel="noreferrer">{CTA}<span className="visually-hidden">: {name}</span></a>
    </article>
  )
}

const Events = () => {
  const section = useRef(), lane = useRef(), narrow = useNarrow(), name = TITLE.join(' '), em = narrow ? 3 : 5.6
  useStation(section, CUES)

  // The tracks end under his treads. Every scroll lifts that end, and the canvas puts it down again in the
  // same frame, but only while he is on the lane. Without him they are complete, he may be far away by now
  useEffect(() => {
    const { style } = lane.current, lift = () => style.removeProperty('--y')
    stage.pins.set('TrackL', (x, y) => { if (x < innerWidth / 5) style.setProperty('--y', `${y}px`) })
    addEventListener('scroll', lift, { passive: true })
    return () => { stage.pins.delete('TrackL'); removeEventListener('scroll', lift) }
  }, [])

  return (
    <section ref={section} id="events" className={classes.events} style={LANE}>
      <div ref={lane} className={classes.lane} aria-hidden="true" />
      <div className={classes.column}>
        <h2 className={classes.heading} style={{ '--em': em }} aria-label={name}>
          {(narrow ? TITLE : [name]).map(line => <Cut key={line} em={em}>{line.toUpperCase()}</Cut>)}
        </h2>
        {EVENTS.map(event => <Event key={event.title.join(' ')} narrow={narrow} {...event} />)}
      </div>
    </section>
  )
}

export default Events
