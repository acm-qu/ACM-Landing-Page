import { cut } from '../cut/widths.js'

/** The fewest ems these lines need, so their letters are as big as they can be. Under 62% width they run together */
export function snug(lines) {
  let em = 1
  while (lines.some(line => cut(line, em).stretch < 62)) em += .1
  return em
}
