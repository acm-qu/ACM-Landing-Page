// ACMO's 8 faces, ported from the robot's own code so the site and the robot pull
// the same ones: acm-qu/mascot-robot, Expression.kt (MIT).
// The screen is 16:10 and measured in units: 1 unit is 1% of its width.

// Slot: centre x, centre y, type size, accent colour
export const SLOTS = {
  browL: [33, 13, 8], browR: [67, 13, 8],
  cheekL: [20, 38, 11, true], cheekR: [80, 38, 11, true],
  mouth: [50, 51, 9], badge: [78, 11, 8, true], tear: [27, 42, 7, true],
}
// Eye pose: scale x, scale y, rotation, offset x, offset y
// Mark: glyph, scale, rotation, offset x, offset y
export const EXPRESSIONS = {
  idle: { eyes: [[1, 1, 0, 0, 0], [1, 1, 0, 0, 0]], marks: { mouth: ['_', 1.1] } },
  surprised: { eyes: [[1.3, 1.08, 0, 0, -2], [1.3, 1.08, 0, 0, -2]], marks: { mouth: ['o', 1.2, 0, 0, 1], badge: ['!', 1.1, 8] } },
  sad: { eyes: [[1.1, .5, -12, 0, 3], [1.1, .5, 12, 0, 3]], marks: { browL: ['/', 1, 0, 0, 7], browR: ['\\', 1, 0, 0, 7], mouth: ['(', 1.3, 90, 0, 1], tear: [';'] } },
  happy: { eyes: [[1.15, .45, 0, 0, -2], [1.15, .45, 0, 0, -2]], marks: { cheekL: ['>'], cheekR: ['<'], mouth: [')', 1.3, 90] } },
  angry: { eyes: [[1.1, .5, 18, 1.5, 1], [1.1, .5, -18, -1.5, 1]], marks: { browL: ['\\', 1.1, 0, 0, 8], browR: ['/', 1.1, 0, 0, 8], mouth: ['#', 1.1, 0, 0, 1] } },
  passionate: { eyes: [[1.1, .6, 8, 1, 0], [1.1, .6, -8, -1, 0]], marks: { badge: ['<3', 1.1, -12], mouth: [')', 1, 90] } },
  annoyed: { eyes: [[1.1, .28, 0, 5, 0], [1.1, .42, 0, 5, -.5]], marks: { mouth: ['~', 1.2, 0, 4] } },
  excited: { eyes: [[1.1, 1.15, 0, 0, -1.5], [1.1, 1.15, 0, 0, -1.5]], marks: { cheekL: ['>', 1.15], cheekR: ['<', 1.15], mouth: ['D', 1.3, 90, 0, 1] } },
}
