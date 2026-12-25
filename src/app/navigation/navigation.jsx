import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import Cut from '../cut/cut'
import { CTA_2, CTA_2_LINK } from '../hero/content'
import { LINKS, MENU } from './content'
import classes from './styles.module.css'

/**
 * A row of links. Phones have no room for that, there a button opens one big sheet per link.
 * The sheet that somebody picks swallows the others on its way up, and uncovers the new page
 */
const Navigation = () => {
  const { key } = useLocation()
  const [menu, setMenu] = useState(null) // null: no sheets. pick: they are leaving, because of this link, or -1 for none. from: the page behind them when it was picked
  const nav = useRef(), sheets = useRef()
  const open = menu !== null && menu.pick === undefined

  // Nothing behind the sheets can be reached
  useLayoutEffect(() => {
    if (!open) return
    const rest = [...nav.current.parentElement.children].filter(el => el !== nav.current), room = matchMedia('(min-width: 601px)')
    const shut = e => { if (e.type === 'change' || e.key === 'Escape') setMenu({ pick: -1 }) }
    rest.forEach(el => { el.inert = true })
    addEventListener('keydown', shut); room.addEventListener('change', shut) // somebody turned the phone, and now the row fits
    return () => {
      rest.forEach(el => { el.inert = false })
      removeEventListener('keydown', shut); room.removeEventListener('change', shut)
    }
  }, [open])

  // They are only taken away when the last one is off the screen. A picked one waits until its page is there
  useEffect(() => {
    if (!menu || open || menu.from === key) return
    Promise.allSettled(sheets.current.getAnimations({ subtree: true }).map(a => a.finished)).then(() => setMenu(now => now === menu ? null : now))
  }, [menu, open, key])

  return (
    <nav ref={nav} className={classes.bar} aria-label="Main">
      <button className={classes.burger} type="button" aria-label={MENU} aria-expanded={open} onClick={() => setMenu(open ? { pick: -1 } : {})}><i /><i /><i /></button>
      <ul className={classes.links}>{LINKS.map(({ name, href }) => <li key={name}><Link to={href}>{name}</Link></li>)}</ul>
      {menu && (
        <ul ref={sheets} className={classes.sheets} style={{ '--n': LINKS.length }}>
          {LINKS.map(({ name, href }, i) => (
            <li key={name} style={{ '--i': i }} data-go={open ? null : i > menu.pick ? 'down' : menu.from !== key ? 'up' : null}>
              <Link to={href} aria-label={name} onClick={() => setMenu({ pick: i, from: key })}><Cut em={2.95}>{name.toUpperCase()}</Cut></Link>
            </li>
          ))}
        </ul>
      )}
      <a className={classes.join} href={CTA_2_LINK} target="_blank" rel="noreferrer">{CTA_2}</a>
    </nav>
  )
}

export default Navigation
