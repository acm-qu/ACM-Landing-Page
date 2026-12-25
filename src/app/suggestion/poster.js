// Somebody's words as a poster on his screen: big, and every line cut to the same width, like our headings

// 50% to 150%. A canvas knows only these steps, the rest of the way it stretches the line
const STEPS = ['ultra-condensed', 'extra-condensed', 'condensed', 'semi-condensed', 'normal', 'semi-expanded', 'expanded', 'extra-expanded']
const PAPER = '#fbfafb', TEAL = '#3ae4d1'
const GAP = .1, CURSOR = .32, CAPS = .68 // in font sizes, like everything below that is not a pixel

/** Breaks the words into lines so that the letters get as big as the box allows. first: height of one line, next: of every other one */
export function arrange(words, widths, { space, first, next, width, height }) {
  const all = widths.reduce((sum, wide) => sum + space + wide)
  let best = { size: 0 }
  for (let most = Math.max(...widths); most < all + .25; most += .25) {
    const lines = []
    let long = 0, longest = 0
    words.forEach((word, i) => {
      if (lines.length && long + space + widths[i] <= most) { lines[lines.length - 1] += ` ${word}`; long += space + widths[i] }
      else { lines.push(word); long = widths[i] }
      longest = Math.max(longest, long)
    })
    const size = Math.min(width / longest, height / (first + next * (lines.length - 1)))
    if (size > best.size) best = { lines, size }
  }
  return best
}

export function poster(ctx, w, h, text, rtl, cursor) {
  const long = (words, step, size) => { ctx.font = `900 ${STEPS[step]} ${size}px Anybody, sans-serif`; return ctx.measureText(words).width }
  const words = text.toUpperCase().match(/\S{1,20}/gu), widths = words.map(word => long(word, 2, 100) / 100)
  widths[widths.length - 1] += GAP + CURSOR
  // Capitals can stand close together. Arabic, Bangla and emoji need room above and below
  const [up, down, next] = /^[\0-\x7f‐-…]*$/.test(text) ? [CAPS, 0, .86] : [.9, .25, 1.15]
  const margin = .075 * w, width = w - 2 * margin, height = h - 2 * margin
  const { lines, size } = arrange(words, widths, { space: long(' ', 2, 100) / 100, first: up + down, next, width, height })
  const start = rtl ? w - margin : margin, on = rtl ? -1 : 1
  let y = (h - (up + down + next * (lines.length - 1)) * size) / 2 + up * size

  lines.forEach((line, i) => {
    const last = i === lines.length - 1, room = width - (last ? (GAP + CURSOR) * size : 0)
    let step = STEPS.length, wide
    do wide = long(line, --step, size); while (step && wide > room * 1.1)
    const stretch = Math.min(1.2, room / wide)
    ctx.save()
    ctx.translate(start, y); ctx.scale(stretch, 1)
    ctx.direction = rtl ? 'rtl' : 'ltr'; ctx.textAlign = 'start' // only for this line: his face is drawn with < and >, which rtl turns around
    ctx.fillStyle = PAPER; ctx.fillText(line, 0, 0)
    ctx.restore()
    if (last && cursor) { ctx.fillStyle = TEAL; ctx.fillRect(start + on * (wide * stretch + GAP * size), y, on * CURSOR * size, -CAPS * size) }
    y += next * size
  })
}
