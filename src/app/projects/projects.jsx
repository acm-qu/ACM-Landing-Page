import { useRef } from 'react'
import { usePageTitle } from '../../hooks/use-page-title'
import { useStation } from '../../three/bridge'
import Cut from '../cut/cut'
import { BUILDERS, DESCRIPTION, GROUPS, PAGE_TITLE, PROJECTS, TITLE } from './content'
import Links from './links'
import { shelve, slug } from './order'
import classes from './styles.module.css'

const SHELVES = shelve(PROJECTS, GROUPS), HEADLINE = TITLE.join(' ')
// He is not on this page. He waits below the screen until the footer needs him
const CUES = [0, 1].map(at => ({ at, wide: { x: .85, y: 1.6, hidden: true } }))

const Project = ({ name, description, images, semester, devs = [], ...links }) => (
  // The columns are as wide as the pictures in them, so both pictures are equally tall and nothing gets cropped
  <article id={slug(name)} className={classes.project} style={{ '--split': images.map(({ width, height }) => `${width / height}fr`).join(' ') }}>
    <h3 aria-label={name}><Cut em={7}>{name.toUpperCase()}</Cut></h3>
    <p className={classes.what}>{description}</p>
    <div className={classes.more}>
      {devs.length > 0 && (
        <p>{BUILDERS} {devs.map(({ name, linkedin }, i) => (
          <span key={name}>{i > 0 && ', '}{linkedin ? <a href={linkedin} target="_blank" rel="noreferrer">{name}</a> : name}</span>
        ))}. <span className={classes.when}>{semester}</span></p>
      )}
      <Links name={name} {...links} />
    </div>
    <div className={classes.pictures}>{images.map(image => <img key={image.src} {...image} loading="lazy" />)}</div>
  </article>
)

const Projects = () => {
  const page = useRef()
  useStation(page, CUES)
  usePageTitle(PAGE_TITLE)

  return (
    <div ref={page} className={classes.page}>
      <h1 aria-label={HEADLINE}><Cut em={4.4}>{HEADLINE.toUpperCase()}</Cut></h1>
      <p className={classes.intro}>{DESCRIPTION}</p>
      {SHELVES.map(([group, projects]) => (
        <section key={group}>
          <h2>{group}</h2>
          {projects.map(project => <Project key={project.name} {...project} />)}
        </section>
      ))}
    </div>
  )
}

export default Projects
