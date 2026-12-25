// What happens when you pick ACMO up and let go. Lengths are in viewport heights, y grows downwards.
const SPRING = 180, DRAG = 18, GRAVITY = 4.2, BOUNCE = .34, FASTEST = 2.8

/**
 * Moves f = { x, y, vx, vy } by one step. hand is where he is being pulled to, null once he is let go.
 * Returns how hard he hit the floor, 0 when he did not. f.down is true once he lies still.
 */
export function fly(f, hand, floor, dt) {
  if (hand) {
    f.vx += ((hand[0] - f.x) * SPRING - f.vx * DRAG) * dt
    f.vy += ((hand[1] - f.y) * SPRING - f.vy * DRAG) * dt
  } else f.vy += GRAVITY * dt
  const slow = Math.min(1, FASTEST / Math.hypot(f.vx, f.vy, 1e-6))
  f.x += (f.vx *= slow) * dt; f.y += (f.vy *= slow) * dt
  f.down = false
  if (f.y < floor) return 0
  const hit = f.vy
  f.y = floor
  if (hand) { f.vy = Math.min(0, f.vy); return 0 }
  f.vy *= -BOUNCE; f.vx *= .55
  if (f.vy > -.2) { f.vx = f.vy = 0; f.down = true }
  return hit
}
