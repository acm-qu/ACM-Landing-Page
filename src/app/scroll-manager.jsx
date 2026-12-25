import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router'

// Browsers go back to the reader's place before React has drawn the page, or
// glide there from the top. So this file does it, and remembers the places
history.scrollRestoration = "manual"
let places
try { places = sessionStorage } catch { /* forbidden in some private windows, then every page starts at the top */ }

// Router navigations don't touch scroll on their own. Same-page hash links
// scroll smoothly (the global scroll-behavior), hash links from another page
// jump instantly like a native page load, and plain route changes reset to
// the top. Back, forward and a reload go to where the reader was. Keyed on
// location.key so repeating the same hash link re-scrolls, like a native anchor.
const ScrollManager = () => {

  const { key: entry, pathname, hash } = useLocation(), key = entry + pathname // every typed address has the key "default"
  const returning = useNavigationType() === "POP" // the first page of a visit too
  const lastKey = useRef(null)
  const lastPathname = useRef(null)
  const y = useRef(0)

  useEffect(() => {
    const track = () => { y.current = window.scrollY }
    const keep = () => places?.setItem(lastKey.current, y.current)
    window.addEventListener("scroll", track, { passive: true })
    document.addEventListener("visibilitychange", keep) // before a reload, and before a phone throws the tab away
    return () => {
      window.removeEventListener("scroll", track)
      document.removeEventListener("visibilitychange", keep)
    }
  }, [])

  // Before the browser moves the reader, because the new page may be shorter
  useLayoutEffect(() => {
    const isFirst = lastKey.current === null
    if (lastKey.current === key) return
    if (!isFirst) places?.setItem(lastKey.current, y.current)
    const samePage = lastPathname.current === pathname
    lastKey.current = key
    lastPathname.current = pathname
    const isNew = isFirst && performance.getEntriesByType("navigation")[0]?.type === "navigate"
    const place = returning && !isNew && places?.getItem(key)
    const target = document.getElementById(hash.slice(1))
    const go = () => {
      // A smooth scroll started in the same commit as a fresh page mount gets
      // cancelled by its first paint, so cross-page jumps are instant
      if (target && !place) target.scrollIntoView(samePage ? undefined : { behavior: "instant" })
      else window.scrollTo({ top: place || 0, behavior: "instant" })
    }
    go()
    if (target && !place) {
      // The next Tab goes on from there, like after a native anchor
      target.tabIndex = -1
      target.focus({ preventScroll: true })
    }
    if (isFirst) {
      // Safari does not hold the place when the fonts arrive and lines above it break differently
      const { scrollY } = window
      document.fonts.ready.then(() => { if (window.scrollY === scrollY) go() })
    }
  }, [key, pathname, hash, returning])

  return null
}

export default ScrollManager
