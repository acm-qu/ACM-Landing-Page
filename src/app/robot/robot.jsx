import { useRef } from 'react'
import { Link } from 'react-router'
import { useNarrow } from '../../hooks/use-narrow'
import { usePageTitle } from '../../hooks/use-page-title'
import { useStation } from '../../three/bridge'
import Still from '../acmo/still'
import Cut from '../cut/cut'
import { PROJECTS } from '../projects/content'
import Remote from '../remote/remote'
import Teardown from '../teardown/teardown'
import { BACK, BUILDERS, CODE, PAGE_TITLE, TEXT, TITLE } from './content'
import classes from './styles.module.css'

const wide = { page: 1, x: .765, y: .95, size: .6, fit: .44, yaw: -.35, pitch: .16, face: 'happy' }
const narrow = { page: 1, x: .5, y: .605, size: .22, fit: .8, yaw: -.2, pitch: .14, face: 'happy' }
const CUES = [
  { at: .5, poke: true, wide, narrow },
  { at: .5, shift: .7, wide: { ...wide, y: .25 }, narrow: { ...narrow, y: -.095 } }, // out at the top, together with the text
]
const { devs, repo } = PROJECTS.find(project => project.link === '/projects/acmo')

const Robot = () => {
  const section = useRef(), em = useNarrow() ? 4.2 : 3.35
  useStation(section, CUES)
  usePageTitle(PAGE_TITLE)

  return (
    <>
      <section ref={section} className={classes.robot}>
        <Still cue={CUES[0]} />
        <h1 className={classes.title} aria-label={TITLE.join(' ')}>{TITLE.map(line => <Cut key={line} em={em}>{line.toUpperCase()}</Cut>)}</h1>
        <div className={classes.about}>
          <p>{TEXT}</p>
          <p>{BUILDERS} {devs.map(({ name, linkedin }, i) => <span key={name}>{i ? ', ' : ''}<a href={linkedin} target="_blank" rel="noreferrer">{name}</a></span>)}.</p>
          <p className={classes.links}><a href={repo} target="_blank" rel="noreferrer">{CODE}</a> <Link to="/projects">{BACK}</Link></p>
        </div>
      </section>
      <Teardown />
      <Remote />
    </>
  )
}

export default Robot
