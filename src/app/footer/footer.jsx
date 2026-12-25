import { useRef, useSyncExternalStore } from 'react'
import { Link } from 'react-router'
import { useNarrow } from '../../hooks/use-narrow'
import { useStation } from '../../three/bridge'
import Cut from '../cut/cut'
import { CTA_1, CTA_1_LINK, CTA_2, CTA_2_LINK } from '../hero/content'
import { GROUPS, HANDLE, HANDLE_LABEL, HANDLE_LINK, LOGO, WHY } from './content'
import classes from './styles.module.css'

// He sleeps on the top edge of the big letters. Wide: on the M. Narrow: one tread on the M, one on the U.
// The .0025 presses his treads 2px into them, otherwise a thin black line shows in between
const pose = { y: 1.0025, page: 1, size: .18, yaw: -.3, pitch: 0, headPitch: .3, shadow: 0, asleep: true, look: false }
const CUES = [{ at: 0, shift: -.5, wide: { ...pose, x: .564, fit: .14 }, narrow: { ...pose, x: .768, fit: .3 } }]

// How many ems the letters fill. On a low screen they get lower and wider, so that everything still fits on it
// at the end of the page. 510px is what the rest of the footer needs, him included
const onResize = change => { addEventListener('resize', change); return () => removeEventListener('resize', change) }
const wideEm = () => Math.round(Math.min(7.6, Math.max(4.5, innerWidth * .74 / Math.max(1, innerHeight - 510))) * 10) / 10

const Go = ({ name, note, href }) => {
  const words = <>{name}{note && <span className={classes.note}> {note}</span>}</>
  return href.startsWith('/') ? <Link to={href}>{words}</Link> : <a href={href} target="_blank" rel="noreferrer">{words}</a>
}

const Footer = () => {
  const handle = useRef(), wide = useSyncExternalStore(onResize, wideEm), em = useNarrow() ? 3 : wide
  const word = HANDLE.toUpperCase()
  useStation(handle, CUES)

  return (
    <footer className={classes.footer} style={{ '--em': em }}>
      <p className={classes.why}>{WHY}</p>
      <h2 ref={handle} className={classes.handle}>
        <a href={HANDLE_LINK} target="_blank" rel="noreferrer" aria-label={HANDLE_LABEL}>
          {/* Tight letters swallow the dot */}
          <Cut em={em} tight={0} data-word={word}>{word}</Cut>
        </a>
      </h2>
      <div className={classes.actions}>
        <a className={classes.join} href={CTA_2_LINK} target="_blank" rel="noreferrer">{CTA_2}</a>
        <a className={classes.partner} href={CTA_1_LINK} target="_blank" rel="noreferrer">{CTA_1}</a>
      </div>
      <nav className={classes.links} aria-label="Footer">
        {GROUPS.map(({ title, links }) => (
          <div key={title}>
            <h3>{title}</h3>
            <ul>{links.map(link => <li key={link.name}><Go {...link} /></li>)}</ul>
          </div>
        ))}
      </nav>
      <Link className={classes.logo} to="/"><img src="/footer-logo.webp" alt={LOGO} width="400" height="400" loading="lazy" /></Link>
    </footer>
  )
}

export default Footer
