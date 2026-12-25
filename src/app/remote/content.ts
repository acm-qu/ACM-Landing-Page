import type { IMood } from "./types";

export const TITLE = ["Pick a", "mood."] as const
export const TEXT = "We control the real ACMO with buttons like these."
export const CODE = "See the code"
export const CODE_LINK = "https://github.com/acm-qu/mascot-robot"
export const LINE = "Never do that again."

export const MOODS: readonly IMood[] = [
  { face: "happy", name: "Happy", line: "This is my happy roll." },
  { face: "surprised", name: "Surprised", line: "Whoa! Warn me first." },
  { face: "passionate", name: "Passionate", line: "I love computers!" },
  { face: "excited", name: "Excited", line: "Yes! Yes! Yes!" },
  { face: "annoyed", name: "Annoyed", line: "I am looking away now." },
  { face: "sad", name: "Sad", line: "I need a minute." },
  { face: "angry", name: "Angry", line: "Do not touch my treads." },
  { face: "idle", name: "Calm", line: "I am calm. Very calm." },
]
