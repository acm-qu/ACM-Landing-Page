import { Link } from 'react-router'
import { CODE, OPEN, UNFINISHED } from './content'
import classes from './styles.module.css'

/** What you can do with a project: open it, read its code */
const Links = ({ name, link, action = OPEN, repo, underDevelopment }) => (
  <p className={classes.links}>
    {underDevelopment ? <span className={classes.unfinished}>{UNFINISHED}</span>
      : link?.startsWith('/') ? <Link className={classes.open} to={link}>{action}</Link>
      : link && <a className={classes.open} href={link} target="_blank" rel="noreferrer" aria-label={`${action}: ${name}`}>{action}</a>}
    {repo && <a className={classes.code} href={repo} target="_blank" rel="noreferrer" aria-label={`${CODE}: ${name}`}>{CODE}</a>}
  </p>
)

export default Links
