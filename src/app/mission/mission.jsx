import { useRef } from 'react'
import { useNarrow } from '../../hooks/use-narrow'
import { useStation } from '../../three/bridge'
import { parseAboutUs } from '../../util'
import Cut from '../cut/cut'
import { ABOUT_US, TITLE, TITLE_NARROW, WINDOWS } from './content'
import classes from './styles.module.css'

// We push in until his screen is all there is and his eyes are shut. Then the canvas steps
// aside (html[data-inside], see stage.jsx), and these two windows open where his eyes were.
const inside = { zoom: 1, asleep: true, look: false }
const CUES = [
  { at: 0, shift: .5, wide: { ...inside, x: .5, y: .93, size: .8 }, narrow: { ...inside, x: .5, y: .82, size: .5, fit: 1 } },
  { at: 1, shift: .5, wide: { ...inside, hidden: true } },
]

const Mission = () => {
  const section = useRef(), narrow = useNarrow()
  useStation(section, CUES)

  return (
    <section ref={section} id="mission" className={classes.mission}>
      <div className={classes.hold}>
        <div className={classes.scene}>
          <div className={classes.eyes}>
            {WINDOWS.map(({ image, alt, width, height, focus }) => (
              <div key={image} className={classes.eye}><img src={image} alt={alt} width={width} height={height} loading="lazy" style={{ objectPosition: focus }} /></div>
            ))}
          </div>
          <h2 className={classes.title} aria-label={TITLE.join(' ')}>
            {(narrow ? TITLE_NARROW : TITLE).map(line => <Cut key={line} em={narrow ? 5 : 7.4}>{line.toUpperCase()}</Cut>)}
          </h2>
        </div>
      </div>
      <p className={classes.about}>{parseAboutUs(ABOUT_US)}</p>
    </section>
  )
}

export default Mission
