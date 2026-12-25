// ACMO's body language, ported from the firmware on his Arduino so the site and the
// robot move alike: acm-qu/mascot-robot, hardware/wheel-control/routines.ino (MIT).
// His tablet is 25.4 cm wide and 1.48 model units wide, so 10 cm is .58 units.
const TEN_CM = .58, DEG = Math.PI / 180
const HOLD = 2000 // he holds a gesture for two seconds, then undoes it

// wheels: [forward in model units, turn to his left in radians, milliseconds]
// head: [turn to his left in radians, milliseconds]
const ROUTINES = {
  happy: { wheels: [[TEN_CM * .8, 0, 600]] },
  passionate: { wheels: [[TEN_CM, 0, 400]] },
  surprised: { wheels: [[-TEN_CM, 0, 300]] },
  sad: { wheels: [[-TEN_CM * .7, 0, 700]] },
  annoyed: { wheels: [[0, -35 * DEG, 400]], head: [[-10 * DEG, 400 + HOLD]] },
  excited: { head: [[-10 * DEG, 250], [5 * DEG, 250]] },
  angry: { shake: 5 * DEG, ms: 2000 },
}
const ease = t => t * t * (3 - 2 * t)

const SERVO = 160 // how long the neck servo takes to get anywhere, in milliseconds

/** Where a routine has taken him after so many milliseconds. busy is false once he is back */
export function moveAt(name, ms) {
  const at = { forward: 0, turn: 0, head: 0, busy: false }, routine = ROUTINES[name]
  if (!routine) return at
  const { wheels = [], head = [], shake } = routine
  const steps = wheels.flatMap(([forward, turn, length]) => [[forward, turn, length], [0, 0, HOLD], [-forward, -turn, 700]])
  let left = ms
  for (const [forward, turn, length] of steps) {
    const t = Math.min(left / length, 1)
    at.forward += forward * ease(t); at.turn += turn * ease(t)
    left -= length
    if (left < 0) { at.busy = true; break }
  }
  left = ms
  for (const [angle, length] of [...head, [0, SERVO]]) {
    at.head += (angle - at.head) * ease(Math.min(left / SERVO, 1))
    if (left < length) { at.busy ||= head.length > 0; break }
    left -= length
  }
  if (shake && ms < routine.ms) { at.head = Math.sin(ms / 28) * shake; at.busy = true }
  return at
}
