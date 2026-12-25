/// <reference types="vite/client" />
import type { IBoard } from "./types"
import abdelhakim from "./photos/abdelhakim.webp"
import anas2024 from "./photos/anas-2024.webp"
import anas2025 from "./photos/anas-2025.webp"
import dana from "./photos/dana.webp"
import fatima from "./photos/fatima.webp"
import lana from "./photos/lana.webp"
import moaz from "./photos/moaz.webp"
import mohamed from "./photos/mohamed.webp"
import omair from "./photos/omair.webp"

export const TITLE = "The board"
export const TEXT = "The students who run the club."
export const PAST = "Past board members"

// Every team has its own colour
export const TEAMS = {
  presidents: "#3ae4d1",
  events: "#67fa4d",
  technical: "#fa4d4d",
  creative: "#84e0fa",
  relations: "#e803fc",
} as const

// A new year? Add the new board at the top, the others move down to the past board members.
// The order here is the order on the page: president, vice president, secretary, then the team leads.
// Photos: cut the person out first, so the background is transparent. On an iPhone, press and hold
// on the person in the photo and tap Share. Then crop it like the others in the photos folder, so that
// all heads are equally big and equally high. The site turns them black and white.
// A president without a photo gets a crown on top of the quote instead, if that has 4 characters at most.
export const BOARDS: readonly IBoard[] = [
  {
    year: 2026,
    members: [
      { name: "Noor Soueid", role: "President", team: "presidents", quote: "<3" },
      { name: "Dana Hommos", role: "Vice President", team: "presidents", photo: dana, quote: "Urgent calls only" },
      { name: "Lana Alkasiy", role: "Secretary", team: "presidents", photo: lana, quote: "404: quote not found" },
      { name: "Omair Nawaz", role: "Lead of the Events Team", team: "events", photo: omair, quote: "With clear communication comes swift execution" },
      { name: "Abdelhakim Akhadkhou", role: "Lead of the Technical Team", team: "technical", photo: abdelhakim, quote: "Claude make me cool quote make no mistakes" },
      { name: "Fatima Salama", role: "Lead of the Creative Team", team: "creative", photo: fatima, quote: "I cant think of a creative quote" },
    ],
  },
  {
    year: 2025,
    members: [
      { name: "Anas Rustom", role: "President", team: "presidents", photo: anas2025, quote: "Alhamdulillah, it was a memorable experience, but I wish the ACs in our meetings had Vora.qa" },
      { name: "Noor Soueid", role: "Vice President", team: "presidents" },
      { name: "Sifna Nasar", role: "Lead of the Public Relations Team", team: "relations" },
      { name: "Amna Bushra", role: "Lead of the Creative Team", team: "creative" },
      { name: "Sham Alkhais", role: "Lead of the Event Planning Team", team: "events" },
      { name: "Moaz Jemmieh", role: "Lead of the Event Planning Team", team: "events", photo: moaz },
      { name: "Mohamed Al-Ansary", role: "Lead of the Technical Team", team: "technical", photo: mohamed },
    ],
  },
  {
    year: 2024,
    members: [
      { name: "Muhammad Khan", role: "President", team: "presidents" },
      { name: "Anas Rustom", role: "Vice President", team: "presidents", photo: anas2024 },
      { name: "Sara Metwaly", role: "Vice President", team: "presidents" },
      { name: "Dania Al-Batany", role: "Secretary", team: "presidents" },
      { name: "Mohamed Ali", role: "Treasurer", team: "presidents" },
      { name: "Faseeh Nawaz", role: "Lead of the Creative Team", team: "creative" },
      { name: "Abdullah Mahran", role: "Lead of the Events Team", team: "events" },
      { name: "Hunzalah Hassan", role: "Lead of the Technical Team", team: "technical" },
    ],
  },
]
