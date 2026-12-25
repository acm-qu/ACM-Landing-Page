// Anybody Black, glyphs 32 to 126, in thousandths of the font size: how wide each one is at
// 50% width, and how much it gains on the way to 150%. The axis is linear, so any line can
// be cut to an exact width without measuring it. Read from the font file with fonttools.
const NARROW = [100,220,249,545,379,470,484,146,238,238,245,243,206,235,190,278,372,328,372,366,402,366,366,322,366,366,190,206,244,236,244,390,527,380,372,370,370,251,250,372,372,187,368,383,254,604,480,368,372,368,376,375,310,372,386,609,404,398,254,265,326,265,260,332,173,382,370,376,370,375,289,371,370,190,195,391,185,554,370,370,370,370,370,378,280,372,392,636,393,407,252,266,154,266,312]
const GAIN = [325,174,189,612,644,708,792,132,350,360,175,173,288,519,181,562,598,614,634,635,554,623,638,581,618,644,192,262,438,188,438,618,956,815,725,714,714,711,627,762,756,326,718,642,599,804,778,762,660,762,698,725,758,764,730,1001,698,744,744,331,500,332,348,738,388,694,710,614,725,699,510,727,698,284,307,610,296,996,690,712,710,713,692,682,576,683,608,826,653,578,688,368,172,358,356]
// The same for the air on the left and on the right of each glyph, so that lines start and end exactly at the edge
const LEFT = [0,18,7,6,5,6,7,6,6,6,8,6,6,6,6,6,6,6,6,6,6,6,6,7,6,6,6,6,6,6,6,6,16,5,6,7,6,6,7,6,6,6,7,6,6,6,6,6,6,6,6,6,6,7,6,5,2,2,7,6,6,6,6,0,6,6,6,6,7,6,7,7,6,8,-28,6,7,6,6,6,6,7,6,6,6,7,4,2,2,2,7,6,6,6,6]
const LEFT_GAIN = [0,6,34,32,58,62,12,39,53,55,38,19,27,42,47,9,40,38,56,47,30,39,37,6,53,57,47,9,41,9,78,51,27,44,64,19,64,54,42,34,64,106,37,64,64,64,64,34,64,34,64,42,57,59,35,22,-2,0,43,35,37,33,-12,0,93,39,62,25,34,34,8,34,62,80,-78,62,89,62,62,35,62,34,62,54,7,50,3,39,14,14,53,26,40,34,11]
const RIGHT = [0,24,8,6,7,6,2,6,-4,-2,6,6,20,6,10,6,4,6,7,6,6,6,6,5,6,6,11,20,8,6,6,6,16,5,6,6,6,5,6,6,6,6,6,4,7,6,6,6,6,6,0,6,6,6,5,3,2,0,6,6,6,6,6,-1,6,7,6,7,6,6,5,6,6,8,8,2,6,6,6,5,6,6,6,5,6,8,2,1,2,0,5,6,6,6,6]
const RIGHT_GAIN = [0,-6,32,39,12,60,34,39,80,88,53,-6,122,59,57,9,66,38,61,51,38,64,64,10,56,48,68,98,74,9,38,56,46,42,75,50,38,68,55,92,92,115,84,8,49,92,92,38,38,38,50,64,58,74,41,36,-2,-2,70,40,34,43,10,0,144,78,49,48,94,51,59,94,94,98,98,34,99,94,94,50,49,85,94,54,46,85,24,49,25,35,64,50,44,31,8]
const LOOSE = 16 // letter spacing at 50% width. Narrow letters are nearly solid, so they need some air

/**
 * How to set a line so that its ink is this many ems long. stretch: its width in %. tracking: its letter spacing in em.
 * start: the air before the first letter, in em. size: what is left to scale when the axis runs out.
 * tight: the letter spacing at 150% width, wide letters look better close together
 */
export function cut(text, em, tight = -.026) {
  const glyphs = [...text].map(c => c.charCodeAt(0) - 32), first = glyphs[0], last = glyphs.at(-1), gaps = glyphs.length - 1
  const length = (widths, left, right, space) => glyphs.reduce((sum, i) => sum + (widths[i] ?? 500), gaps * space - (left[first] ?? 0) - (right[last] ?? 0))
  const narrow = length(NARROW, LEFT, RIGHT, LOOSE), gain = length(GAIN, LEFT_GAIN, RIGHT_GAIN, tight * 1000 - LOOSE)
  const reach = Math.min(1, Math.max(0, (em * 1000 - narrow) / gain)), at = (from, more) => (from + reach * more) / 1000
  return { stretch: 50 + reach * 100, tracking: at(LOOSE, tight * 1000 - LOOSE), start: at(LEFT[first] ?? 0, LEFT_GAIN[first] ?? 0), size: em / at(narrow, gain) }
}
