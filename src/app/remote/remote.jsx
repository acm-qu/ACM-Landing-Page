import { useRef } from 'react'
import { useNarrow } from '../../hooks/use-narrow'
import { useStation } from '../../three/bridge'
import Face from '../acmo/face'
import { ready, speak } from '../acmo/voice'
import { CODE, CODE_LINK, LINE, MOODS, TEXT, TITLE } from './content'
import classes from './styles.module.css'

const cues = (at, y, size) => [0, .8].map(shift => ({ // the second one is out at the top, together with his buttons
  at, shift, line: shift ? undefined : LINE, poke: !shift, wide: { x: .5, y: y - shift, face: 'annoyed', page: 1, ...size },
}))
const WIDE = cues(.5, .8, { size: .56 }), NARROW = cues(0, .465, { size: .35, fit: .86 }) // on phones he stands on the title
const GESTURE = 3400 // the longest of his moves, there and back

const Remote = () => {
  const section = useRef(), title = useRef(), narrow = useNarrow()
  useStation(narrow ? title : section, narrow ? NARROW : WIDE)

  return (
    <section ref={section} id="remote" className={classes.remote}>
      <h2 ref={title} className={classes.title}><span>{TITLE[0]}</span> <span>{TITLE[1]}</span></h2>
      <ul className={classes.moods}>
        {MOODS.map(({ face, name, line }) => (
          <li key={face}><button type="button" onClick={() => { ready(...MOODS.map(mood => mood.line)); speak(line, face, GESTURE) }}><Face name={face} />{name}</button></li>
        ))}
      </ul>
      <p className={classes.text}>{TEXT} <a href={CODE_LINK} target="_blank" rel="noreferrer">{CODE}</a></p>
    </section>
  )
}

export default Remote
