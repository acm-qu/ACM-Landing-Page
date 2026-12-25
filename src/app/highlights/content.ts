import type { IBand } from "./types"

export const TITLE = "What we do"

// Top to bottom. A thing hangs into the band below it, so it has to stand out from both colours
export const BANDS: readonly IBand[] = [
  { verb: "Learn", text: "Workshops for beginners, like our introduction to ethical hacking.", thing: "laptop", colour: "green" },
  { verb: "Discuss", text: "Talks and panels with game developers, professors, and researchers.", thing: "people", colour: "yellow" },
  { verb: "Build", text: "Robots, games, and tools for QU students.", thing: "hammer", colour: "pink" },
]
