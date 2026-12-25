import { Link } from 'react-router'
import { CTA_2, CTA_2_LINK } from '../hero/content'
import { LINKS } from './content'
import classes from './styles.module.css'

const Navigation = () => (
  <nav className={classes.bar} aria-label="Main">
    <ul>{LINKS.map(({ name, href }) => <li key={name}><Link to={href}>{name}</Link></li>)}</ul>
    <a className={classes.join} href={CTA_2_LINK} target="_blank" rel="noreferrer">{CTA_2}</a>
  </nav>
)

export default Navigation
