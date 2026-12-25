import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { useNarrow } from '../../hooks/use-narrow'
import { show, useStage, useStation } from '../../three/bridge'
import Cut from '../cut/cut'
import { cut } from '../cut/widths'
import { ALL, BUILDERS, DESCRIPTION, GROUPS, MEMBERS, PROJECTS, TITLE } from './content'
import Links from './links'
import { shelve, slug } from './order'
import classes from './styles.module.css'

const WALL = shelve(PROJECTS, GROUPS).flatMap(([, projects]) => projects)
// How tall all names are together, because they have to fit on the screen. Short ones are taller, their letters can't get wider
const LINES = WALL.reduce((sum, { name }) => sum + cut(name.toUpperCase(), 7).size, 0)

// Where people want less motion, a picture does his job
const CALM = matchMedia('(prefers-reduced-motion: reduce)').matches
// He is the TV: only his tablet shows, the names and the text hide the rest. The page carries him in and out again,
// in between he stands still like everything else. styles.module.css needs the same y, size and fit
const ride = pose => [[0, -.5, 1, 1], [0, .5, 0, 1], [0, .5, 0, 0], [1, -.5, 0, 0], [1, -.5, 0, 1], [1, .05, -.55, 1, true]]
  .map(([at, shift, y, page, hidden = CALM]) => ({ at, shift, wide: { aim: [0, 1.7, 0], pitch: 0, shadow: 0, look: false, face: 'happy', ...pose, y: pose.y + y, page, hidden } }))
const WIDE = ride({ x: .775, y: .14, size: .76, fit: .56, yaw: -.1, headYaw: .1, headPitch: .24 })
const NARROW = ride({ x: .5, y: .08, size: .53, fit: 1.152, headPitch: .26 })

const Teaser = () => {
  const area = useRef(), list = useRef(), pause = useRef()
  const [active, setActive] = useState(0), [on, setOn] = useState(false)
  const live = useStage() === 'live' && !CALM, narrow = useNarrow()
  useStation(area, narrow ? NARROW : WIDE)

  useEffect(() => {
    const watch = new IntersectionObserver(seen => setOn(seen.at(-1).isIntersecting), { rootMargin: '-35% 0px -10% 0px' })
    watch.observe(area.current)
    return () => { watch.disconnect(); show(null) }
  }, [])

  const [picture] = WALL[active].images
  useEffect(() => { show(on && live ? picture?.src : null) }, [on, live, picture])

  // The screen stands still while the page scrolls on, and every project gets the same share of that
  useEffect(() => {
    if (!on) return
    for (const { images: [image] } of WALL) if (image) new Image().src = image.src
    const read = () => {
      if (!list.current || list.current.querySelector(':focus-visible')) return
      const { top, height } = area.current.getBoundingClientRect()
      setActive(Math.min(WALL.length - 1, Math.max(0, Math.floor(-top / (height - area.current.firstChild.offsetHeight) * WALL.length))))
    }
    read()
    addEventListener('scroll', read, { passive: true })
    return () => removeEventListener('scroll', read)
  }, [on])

  // Pointing at a name works too, until the next scroll. The short wait lets the pointer cross other names on its way to the text
  const point = i => e => { clearTimeout(pause.current); if (e.pointerType === 'mouse') pause.current = setTimeout(setActive, 90, i) }

  return (
    <section id="projects" className={classes.wall}>
      <div className={classes.head}>
        <h2 aria-label={TITLE.join(' ')}>{(narrow ? TITLE : [TITLE.join(' ')]).map(line => <Cut key={line} em={narrow ? 3.35 : 7}>{line.toUpperCase()}</Cut>)}</h2>
        <p>{DESCRIPTION}</p>
        <Link className={classes.open} to="/projects">{ALL}</Link>
      </div>
      <div ref={area} className={classes.show} style={{ '--n': WALL.length, '--lines': LINES }}>
        <div className={classes.screen}>
          <div className={classes.bay}>{!live && picture && <img src={picture.src} alt={picture.alt} width="1200" height="750" loading="lazy" />}</div>
          <ul ref={list}>
            {WALL.map((project, i) => (
              <li key={project.name} data-active={i === active} onFocus={e => { if (e.target.matches(':focus-visible')) setActive(i) }}>
                <Link className={classes.name} to={`/projects#${slug(project.name)}`} aria-label={project.name} onPointerMove={point(i)} onPointerLeave={() => clearTimeout(pause.current)}>
                  <Cut em={7}>{project.name.toUpperCase()}</Cut>
                </Link>
                <div className={classes.about}>
                  <p>{project.description}</p>
                  {project.devs?.length > 0 && <p>{BUILDERS} {narrow && project.devs.length > 1 ? `${project.devs.length} ${MEMBERS}` : project.devs.map(({ name }) => name).join(', ')}</p>}
                  <Links {...project} />
                </div>
              </li>
            ))}
          </ul>
          <div className={classes.steps} aria-hidden="true">{WALL.map(({ name }, i) => <i key={name} data-on={i <= active} />)}</div>
        </div>
      </div>
    </section>
  )
}

export default Teaser
