import { EXPRESSIONS, SLOTS } from '../../three/acmo/expressions'

/** One of ACMO's faces as a small drawing. Same numbers as on his screen */
const Face = ({ name, ...rest }) => {
  const { eyes, marks } = EXPRESSIONS[name]
  return (
    <svg viewBox="0 0 100 62.5" aria-hidden="true" {...rest}>
      {eyes.map(([sx, sy, turn, dx, dy], i) => (
        <rect key={i} x="-7" y="-10" width="14" height="20" rx="4.2" fill="currentColor" transform={`translate(${(i ? 64 : 36) + dx} ${30 + dy}) rotate(${turn}) scale(${sx} ${sy})`} />
      ))}
      {Object.entries(marks).map(([slot, [glyph, scale = 1, turn = 0, dx = 0, dy = 0]]) => {
        const [x, y, size, accent] = SLOTS[slot]
        return (
          <text
            key={slot} textAnchor="middle" dominantBaseline="central" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize={size * scale}
            fill={accent ? 'var(--teal)' : 'currentColor'} transform={`translate(${x + dx} ${y + dy}) rotate(${turn})`}
          >{glyph}</text>
        )
      })}
    </svg>
  )
}

export default Face
