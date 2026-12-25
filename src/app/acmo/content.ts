import type { IPoke } from "./types";

export const POKE = "Poke ACMO"

// When somebody picks him up, drops him, or throws him off the screen
export const LIFTED: IPoke = { face: "surprised", line: "Hey! Put me down." }
export const DROPPED: IPoke = { face: "annoyed", line: "Ow. Gently." }
export const THROWN: IPoke = { face: "annoyed", line: "Rude." }

// What ACMO says each time someone pokes him, in order, then from the top.
// face is one of: idle, surprised, sad, happy, angry, passionate, annoyed, excited
export const POKES: readonly IPoke[] = [
  { face: "surprised", line: "Hey! That is my face." },
  { face: "annoyed", line: "Do I poke yours?" },
  { face: "angry", line: "I have treads, you know." },
  { face: "sad", line: "Fine. Poke the robot." },
  { face: "passionate", line: "Okay. You can stay." },
]
