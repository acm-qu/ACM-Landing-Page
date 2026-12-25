import { cut } from './widths'

/**
 * One line of display type, cut to an exact width: short lines get wide letters, long
 * lines get narrow ones. em is the width of the line in font sizes of its parent.
 */
const Cut = ({ children, em, tight, style, ...rest }) => {
  const { stretch, tracking, start, size } = cut(children, em, tight)
  return (
    <span style={{ display: 'block', whiteSpace: 'nowrap', fontKerning: 'none', letterSpacing: `${tracking.toFixed(4)}em`, marginLeft: `${(-start).toFixed(4)}em`, fontStretch: `${stretch.toFixed(2)}%`, fontSize: `${size.toFixed(4)}em`, ...style }} {...rest}>
      {children}
    </span>
  )
}

export default Cut
