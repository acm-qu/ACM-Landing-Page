/** Height from the treads to the top of the tablet, in model units */
export const ACMO_HEIGHT = 1.7

/** What the robot is doing right now. A frame loop mutates it, ACMO reads it every frame. */
export const createRig = () => ({
  ready: false, // his shaders are built, he can be shown
  x: 0, y: 0, z: 0, scale: 1, yaw: 0, pitch: 0, roll: 0, hidden: false, shadow: 1,
  tilt: [0, 0], // our viewing angle on his floor, down and sideways. The studio lights belong to the floor
  open: 0, // 1 is taken apart, every part floating in its own place
  labels: 0, // how visible the names on his parts are
  inside: false, // his glass covers the screen, so the canvas is not needed
  gloss: 1, // how much of the studio the glass reflects
  headYaw: 0, headPitch: 0, headRoll: 0,
  left: 0, right: 0, // distance each tread has rolled, forward is positive
  face: 'idle', look: null, voice: 0, asleep: false, still: false,
  paint: null, // (ctx, w, h, now) => true when something else owns the screen
})

// Where each part goes when he is taken apart, in model units: x, y, z, how late it
// leaves (0 to .4), how far it tips towards us and how much closer it comes
export const PARTS = {
  Neck: [0, 3.33, 0, 0], Head: [0, 1.25, 0, 0], Screen: [0, 0, .45, .1], UsbCable: [-.1, -.72, .3, .05], Plug: [-.1, -.72, .3, .05],
  Turntable: [0, 3.11, 0, .05], TurntableTop: [0, 3.2, 0, .03], Servo: [0, 2.88, 0, .1], Lid: [0, 2.18, 0, .15],
  Board: [.1, 1.8, .3, .25, .75, 1.5], Driver: [-.16, 1.8, .2, .25, .75, 1.4], Buck: [-.16, 1.52, .5, .28, .75, 1.4],
  Battery: [0, 1.03, 0, .35, .3, 1.1], MotorL: [.44, 0, 0, .1], MotorR: [-.44, 0, 0, .1], TrackL: [.62, 0, 0, 0], TrackR: [-.62, 0, 0, 0],
}
export const BELT = .4 // how much further out the belts slide, off their wheels
