import type { IWindow } from "./types"

export const TITLE = ["About us"] as const
// The same words on phones, one per line
export const TITLE_NARROW = ["About", "us"] as const

export const WINDOWS: readonly IWindow[] = [
  { image: "/about-us/about-left-img.webp", width: 1280, height: 851, focus: "24% 50%", alt: "Students work on laptops at a long table. Another one stands next to them and helps." },
  { image: "/about-us/about-right-img.webp", width: 1280, height: 960, focus: "62% 50%", alt: "Four students sit side by side at a table with laptops" },
]

// Words marked with colored: show up in teal
export const ABOUT_US = `
The Qatar University ACM Chapter is a colored:student-led group 
focused on advancing computer science and technology. We 
host colored:workshops, colored:seminars, and colored:competitions to offer colored:hands-on 
experience and colored:networking for students passionate about technology.`
