/// <reference types="vite/client" />
import type { IEvent } from "./types";
import trainer from "./assets/ctf-trainer.webp";
import audience from "./assets/fctc-audience.webp";
import table from "./assets/itcp-table.webp";
import stage from "./assets/tlgop-stage.webp";
import camp from "./assets/winterbyte-tables.webp";

export const TITLE = ["Latest", "events"] as const; // one line on a wide screen, broken here on a phone
export const CTA = "See more on Instagram";

// Newest first
export const EVENTS: readonly IEvent[] = [
  {
    title: ["Intro to Competitive", "Programming"],
    date: "12 Nov 2026",
    day: "2026-11-12",
    description: "Competitive programming means solving small coding problems in a limited time. This was a workshop for beginners.",
    photos: [
      { src: table, width: 950, height: 525, focus: "22% 50%", alt: "Five students work at a long table with laptops and paper. A helper stands behind them and looks on." },
      { src: "/events/itcp/itcp-codeforces.webp", width: 1000, height: 750, alt: "A speaker explains a slide on a big screen" },
      { src: "/events/itcp/itcp-cheatsheet.webp", width: 750, height: 1000, focus: "50% 80%", alt: "Hands on a laptop in the sun, next to a notebook and a printed sheet with Python and Java commands" },
    ],
    bullets: [
      "The basics: What it is, and why it still matters when AI can write code.",
      "First problems: We solved one together, then everybody solved one alone.",
      "At the end: A small contest with a timer, to try it for real.",
    ],
    link: "https://www.instagram.com/p/Dffpp4ZA6H4/",
    layout: "side",
  },
  {
    title: ["From Code", "to Console"],
    date: "22 Oct 2026",
    day: "2026-10-22",
    description: "A talk with the developers of Tmtam Studio, about how a real game gets from a first prototype to PS5 and Steam. We hosted it with the QU Esports Club.",
    photos: [
      { src: audience, width: 1800, height: 1338, focus: "50% 12%", alt: "Students in a lecture hall listen to the talk, some with a hand on their chin" },
      { src: "/events/fctc/fctc-panel.webp", width: 750, height: 1000, alt: "Four people in armchairs on a stage. One of the guests answers a question into a microphone." },
      { src: "/events/fctc/fctc-final.webp", width: 1000, height: 750, focus: "100% 50%", alt: "The two guests hold their certificates, with the hosts next to them, in front of the slide of the event" },
    ],
    bullets: [
      "The studio: How it started in Qatar, and got its game Nature Minds from an idea to a demo.",
      "How a game is made: The teamwork, the tools, how to test if it is fun, and how to release it on PlayStation.",
      "Advice for students: How to start your first game, and which skills help in a small team.",
    ],
    link: "https://www.instagram.com/p/DewRNyfAwLO/",
    layout: "wide",
  },
  {
    title: ["The Last Generation", "of Programmers?"],
    date: "20 Oct 2026",
    day: "2026-10-20",
    description: "If AI can write the code, what is still worth learning? We asked professors and researchers from QU.",
    photos: [
      { src: stage, width: 1500, height: 1370, focus: "50% 100%", alt: "Four people in red armchairs talk on a stage, under a slide with the title of the event" },
      { src: "/events/tlgop/tlgop-tamer.webp", width: 1000, height: 750, alt: "A speaker answers a question while the moderator listens, notes in hand" },
      { src: "/events/tlgop/tlgop-junaid.webp", width: 1000, height: 750, alt: "Another speaker makes a point into a microphone" },
    ],
    bullets: [
      "Your degree: What an engineering degree is worth in the time of AI.",
      "Trust: Can you trust code from an AI, and who is responsible when it breaks?",
      "Advice for students: Check what AI tells you, think for yourself, and learn to work with people.",
    ],
    link: "https://www.instagram.com/p/DefFR2wA66g/",
    layout: "tall",
  },
  {
    title: ["Introduction", "to CTF"],
    date: "19 & 25 Nov 2025",
    day: "2025-11-19",
    description: "CTF means Capture the Flag: you hack test systems to find hidden codes, the flags. Two workshops for beginners, with a trainer from CamelCode.",
    photos: [
      { src: trainer, width: 1600, height: 1352, focus: "20% 60%", alt: "The trainer from CamelCode explains something in front of a big slide" },
      { src: "/events/ctf/ctf-screen.webp", width: 1000, height: 640, alt: "A practice exercise on the big screen, next to the banners of ACM and CamelCode" },
    ],
    bullets: [
      "Two sessions: The first one was about the basics, the second one went further.",
      "The topics: Websites, networks, secret codes, digital traces, and Linux.",
      "Practice: We solved exercises like in a real CTF, with some help from Python.",
    ],
    link: "https://www.instagram.com/acm.qu/",
    layout: "beside",
  },
  {
    title: ["Winterbyte"],
    date: "5-16 Jan 2025",
    day: "2025-01-05",
    description: "Our winter camp: two weeks of programming, for complete beginners and for people who wanted more.",
    photos: [
      { src: camp, width: 1280, height: 1111, focus: "50% 62%", alt: "Students sit around long tables with their laptops open and think about a problem" },
      { src: "/events/winterbyte/events-pointing.webp", width: 1000, height: 665, alt: "A student points at an example on a big screen, with code next to it" },
      { src: "/events/winterbyte/events-teaching.webp", width: 1000, height: 665, alt: "A student works something out on a whiteboard with a red marker" },
    ],
    bullets: [
      "Three levels: From beginner to advanced, so everybody could start at their own level.",
      "Mentors: Software engineers and experienced programmers were there to help.",
      "Practice: Workshops, and sessions where we solved exercises together.",
    ],
    link: "https://www.instagram.com/p/DD2SHf7ggZj/?img_index=1",
    layout: "wide",
  },
];
