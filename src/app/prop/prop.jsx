import { useEffect, useRef } from 'react'
import { stage } from '../../three/bridge'

/**
 * An empty box in the layout. The canvas stands a 3D model in it, as large as fits.
 * name: laptop, people, hammer or crown. The model does its move every time active
 * turns true. Without 3D the box stays empty.
 */
const Prop = ({ name, active = false, className }) => {
  const box = useRef()
  useEffect(() => {
    const el = box.current
    stage.props.set(el, { name }); stage.wake()
    return () => { stage.props.delete(el); stage.wake() }
  }, [name])
  useEffect(() => { stage.props.get(box.current).active = active; stage.wake() }, [active, name])
  return <span ref={box} aria-hidden="true" className={className} />
}

export default Prop
