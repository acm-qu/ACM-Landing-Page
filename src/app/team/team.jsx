import { useEffect, useRef, useState } from 'react'
import { useStation } from '../../three/bridge'
import Cut from '../cut/cut'
import Prop from '../prop/prop'
import { BOARDS, PAST, TEAMS, TEXT, TITLE } from './content'
import { snug } from './snug'
import classes from './styles.module.css'

// This one is about the people, so ACMO waits outside
const AWAY = { x: 1.5, y: .95, size: .5, hidden: true }
const CUES = [{ at: 0, shift: -.1, wide: AWAY }, { at: 1, shift: -.5, wide: AWAY }]

const [board, ...past] = BOARDS
const NAME = snug(board.members.map(({ name }) => name.split(' ')[0].toUpperCase())) // so all names are equally tall

const Member = ({ name, role, team, photo, quote }) => {
  const [first, ...rest] = name.split(' '), crowned = !photo && role === 'President' && !(quote?.length > 4)
  const card = useRef(), [here, setHere] = useState(false)

  useEffect(() => {
    // A card is there once its top has come up a quarter of the screen. Also far above the screen: on the way
    // up, portraits that still wait would lie on the names
    const watch = new IntersectionObserver(seen => { if (seen.at(-1).isIntersecting) { setHere(true); watch.disconnect() } }, { rootMargin: '9999px 0px -25%' })
    watch.observe(card.current)
    return () => watch.disconnect()
  }, [])

  return (
    <li ref={card} className={classes.member} data-here={here} style={{ '--colour': TEAMS[team] }}>
      {crowned
        ? <blockquote className={classes.crowned}><Prop name="crown" className={classes.crown} active={here} /><Cut em={.92}>{quote ?? first[0]}</Cut></blockquote>
        : <>
          {quote && <blockquote className={classes.quote}>“{quote}”</blockquote>}
          {photo
            ? <img src={photo} width="936" height="774" alt={`Portrait of ${name}`} loading="lazy" />
            : <span className={classes.letter} aria-hidden="true"><Cut em={.8}>{first[0]}</Cut></span>}
        </>}
      <h3 aria-label={name}><Cut em={NAME} style={{ fontSize: '1em' }}>{first.toUpperCase()}</Cut> <span>{rest.join(' ')}</span></h3>
      <p>{role}</p>
    </li>
  )
}

const Team = () => {
  const section = useRef()
  useStation(section, CUES)

  return (
    <section ref={section} id="team" className={classes.team}>
      <h2 aria-label={TITLE}><Cut em={7.5}>{TITLE.toUpperCase()}</Cut></h2>
      <p className={classes.text}>{TEXT}</p>
      <ul className={classes.board} style={{ '--people': board.members.length > 6 ? Math.ceil(board.members.length / 2) : board.members.length, '--name': NAME }}>
        {board.members.map(member => <Member key={member.name} {...member} />)}
      </ul>

      <h3 className={classes.before}>{PAST}</h3>
      <div className={classes.past}>
        {past.map(({ year, members }) => (
          <div key={year}>
            <h4>{year}</h4>
            <ul>
              {members.map(({ name, role, team, photo, quote }) => (
                <li key={name} style={{ '--colour': TEAMS[team] }}>
                  <span className={classes.face} aria-hidden="true">{photo ? <img src={photo} width="320" height="261" alt="" loading="lazy" /> : name[0]}</span>
                  <p><strong>{name}</strong> {role}</p>
                  {quote && <blockquote>“{quote}”</blockquote>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Team
