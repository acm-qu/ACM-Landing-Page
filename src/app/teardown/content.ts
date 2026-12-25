import type { IPart, IStop } from "./types";

export const TITLE = "Let's take\nACMO apart."
export const LINE = "Wait, what?"

// The real parts, from the robot's own README: https://github.com/acm-qu/mascot-robot
export const PARTS: readonly IPart[] = [
  { part: "Screen", name: "Redmi Pad 2" },
  { part: "Servo", name: "Hitec servo" },
  { part: "Driver", name: "Motor driver", side: "left" },
  { part: "Buck", name: "Voltage converter", side: "left" },
  { part: "Board", name: "Arduino UNO R4" },
  { part: "Battery", name: "14.8 V battery" },
  { part: "MotorR", name: "12 V motor", side: "up" },
]

// From his head down to his treads. Same order as RIDE in teardown.jsx
export const STOPS: readonly IStop[] = [
  { title: "The face is a tablet.", text: "It has 8 moods and speaks 4 languages. Say \"hey ACMO\" and it listens." },
  { title: "A servo turns the head.", text: "A servo is a small motor. It turns the head fast when ACMO is angry, and a little sideways when ACMO is annoyed." },
  { title: "An Arduino picks the move.", text: "An Arduino is a small computer. The tablet sends it one word, like happy, and the Arduino turns it into a roll, a hop, or a spin." },
  { title: "Two motors do the rest.", text: "One for each tread. That is how ACMO turns on the spot." },
]
