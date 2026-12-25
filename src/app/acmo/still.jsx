import { useNarrow } from '../../hooks/use-narrow'
import { useStage } from '../../three/bridge'
import asleep from './stills/asleep.webp'
import asleepNarrow from './stills/asleep-narrow.webp'
import happy from './stills/happy.webp'
import happyNarrow from './stills/happy-narrow.webp'
import classes from './styles.module.css'

// Cutouts of the 3D model in the pose of the hero. w, h, left and top are in
// robot heights: the size of the picture, and how far its corner is from the spot between his treads.
const WIDE = { asleep, happy, width: 1756, height: 1080, w: 1.956, h: 1.203, left: 0.9936, top: 1.0276 }
const NARROW = { asleep: asleepNarrow, happy: happyNarrow, width: 888, height: 537, w: 1.913, h: 1.1568, left: 0.9673, top: 1.0274 }

/**
 * A picture of ACMO in the exact spot where the live one stands for this cue. He sleeps until the 3D is ready, and
 * the live one wakes up. Without 3D he is awake in the picture. Not a <picture>, Safari would load both sizes
 */
const Still = ({ cue, name, ...rest }) => {
  const awake = useStage() === 'still', narrow = useNarrow()
  const { [name ?? (awake ? 'happy' : 'asleep')]: src, width, height, w, h, left, top } = narrow ? NARROW : WIDE
  const { x, y, size, fit = 9 } = narrow ? cue.narrow : cue.wide
  return (
    <img className={classes.still} src={src} width={width} height={height} alt=""
      style={{ '--w': w, '--h': h, '--left': left, '--top': top, '--x': x, '--y': y, '--size': size, '--fit': fit }} {...rest} />
  )
}

export default Still
