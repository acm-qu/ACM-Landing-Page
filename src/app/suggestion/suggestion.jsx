import { useEffect, useMemo, useRef, useState } from 'react'
import { useNarrow } from '../../hooks/use-narrow'
import { stage, useStage, useStation } from '../../three/bridge'
import Still from '../acmo/still'
import Cut from '../cut/cut'
import { FIELD, FORM, HINT, NOTE, QUESTION, SEND, TITLE } from './content'
import { poster } from './poster'
import classes from './styles.module.css'

const CALM = matchMedia('(prefers-reduced-motion: reduce)').matches
// He stands on the page and stays with the form until his screen has left ours. Wide: he drives in from the right.
// Narrow: that would take him over the question, so nobody sees him until he is in his place, far enough below the screen
const pose = { page: 1, pitch: .4, headPitch: -.1, face: 'happy' }
const FLOOR = { x: .7, y: 1.06, size: .88, fit: .66, yaw: -.1, headYaw: .05, headRoll: .03, shadow: 0 } // y: with the top of the section at the top of the screen
const BEHIND = { x: .5, aim: [0, .86, .25], size: .9, fit: .8, shadow: 0 } // aim: the lower edge of his tablet, it stands on the form
const cues = (narrow, look) => narrow
  ? [-.9, -.89, .5].map(shift => ({ at: 1, shift, wide: { ...pose, ...BEHIND, look, y: .5 - shift, hidden: shift < -.89 } }))
  : [.25, 1.2].map(shift => ({ at: 0, shift, wide: { ...pose, ...FLOOR, look, y: FLOOR.y + .5 - shift } }))

const BLINK = 500 // of the cursor, in milliseconds
const unmask = () => { stage.paint = null; return false } // one more frame, so his face is drawn again

const Suggestion = () => {
  const section = useRef(), words = useRef(), field = useRef()
  const narrow = useNarrow(), still = useStage() === 'still'
  const [idea, setIdea] = useState(''), [near, setNear] = useState(false)
  const showing = near && Boolean(idea.trim())
  const em = narrow ? 3.35 : 2.75 // the width of the title: lower, wider letters on phones
  // He looks at the pointer, and holds his screen still while your words are on it
  useStation(narrow ? words : section, useMemo(() => cues(narrow, !showing), [narrow, showing]))

  useEffect(() => {
    const watch = new IntersectionObserver(seen => setNear(seen.at(-1).isIntersecting))
    watch.observe(words.current)
    return () => watch.disconnect()
  }, [])

  // In some browsers the keyboard makes the whole page lower, also the sections above. The field stays in view,
  // also when the keyboard closes. The field has often lost the focus by then, but not long ago
  useEffect(() => {
    let left = -Infinity
    field.current.addEventListener('blur', () => { left = performance.now() })
    const watch = new ResizeObserver(() => {
      if (document.activeElement === field.current || performance.now() - left < 1000) field.current.scrollIntoView({ block: 'center', behavior: 'instant' })
    })
    watch.observe(document.body)
    return () => watch.disconnect()
  }, [])

  useEffect(() => {
    if (!showing) return
    const typed = performance.now()
    const rtl = getComputedStyle(field.current).direction === 'rtl' // dir="auto" found out
    let timer
    stage.paint = (ctx, w, h, now) => {
      const beat = Math.floor((now - typed) / BLINK)
      poster(ctx, w, h, idea, rtl, CALM || beat % 2 === 0)
      clearTimeout(timer)
      if (!CALM) timer = setTimeout(() => stage.wake(), typed + (beat + 1) * BLINK - now)
      return true
    }
    stage.wake()
    return () => { clearTimeout(timer); stage.paint = unmask; stage.wake() }
  }, [idea, showing])

  return (
    <section ref={section} id="suggestion" className={classes.idea} style={{ '--em': em }}>
      {still && !narrow && <Still cue={{ wide: FLOOR, narrow: FLOOR }} />}
      <form className={classes.form} action={FORM} method="get" target="_blank" rel="noreferrer">
        <div ref={words}>
          <h2 className={classes.title} aria-label={TITLE.join(' ')}>
            {TITLE.map(line => <Cut key={line} em={em}>{line.toUpperCase()}</Cut>)}
          </h2>
          <label className={classes.question} htmlFor="idea">{QUESTION}</label>
        </div>
        <input type="hidden" name="usp" value="pp_url" />
        <div className={classes.box}>
          <div className={classes.paper}>
            <textarea ref={field} className={classes.field} id="idea" name={FIELD} maxLength={140} dir="auto" placeholder={HINT} value={idea} onChange={e => setIdea(e.target.value)} />
          </div>
          <button className={classes.send} aria-describedby="idea-note">{SEND}</button>
          <p className={classes.note} id="idea-note">{NOTE}</p>
        </div>
      </form>
    </section>
  )
}

export default Suggestion
