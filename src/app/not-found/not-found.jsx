import { useRef } from 'react'
import { Link } from 'react-router'
import { usePageTitle } from '../../hooks/use-page-title'
import { useStation } from '../../three/bridge'
import Still from '../acmo/still'
import Cut from '../cut/cut'
import { HOME, PAGE_TITLE, TITLE } from './content'
import classes from './styles.module.css'

const CUES = [{
  at: 0, shift: .5,
  wide: { page: 1, x: .8, y: .93, size: .58, fit: .31, yaw: -.35, pitch: .16, face: 'sad' },
  narrow: { page: 1, x: .5, y: .745, size: .3, fit: .8, yaw: -.2, pitch: .14, face: 'sad' },
}]

const NotFound = () => {
  const section = useRef()
  useStation(section, CUES)
  usePageTitle(PAGE_TITLE)

  return (
    <section ref={section} className={classes.lost}>
      <Still name="asleep" cue={CUES[0]} />
      <h1 className={classes.title} aria-label={TITLE.join(' ')}>
        {TITLE.map(line => <Cut key={line} em={3.35}>{line.toUpperCase()}</Cut>)}
      </h1>
      <Link className={classes.home} to="/">{HOME}</Link>
    </section>
  )
}

export default NotFound
