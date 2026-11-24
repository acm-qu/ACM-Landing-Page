import type { IProject } from "./types";

export const TITLE = "Our Projects";
export const DESCRIPTION = "Tools built by our members for QU students. Open source and open to contributions.";

export const PROJECTS:IProject[] = [
  {
    name: "ACMO",
    description: "Our mascot robot. A tablet face, an AI voice, and a body built by our members. Type a line in the remote and ACMO says it, with the face to match.",
    images: ["/hero/hero-acmo.webp", "/projects/acmo-2.webp"],
    repo: "https://github.com/acm-qu/mascot-robot-software"
  },
  {
    name: "Swarm.System",
    description: "A team of robots that carry objects one robot can't lift alone. A scout scans the object, a hub plans the job, and the swarm lifts together.",
    images: ["/projects/swarm-system.webp", "/projects/swarm-system-2.webp"],
    underDevelopment: true,
    repo: "https://github.com/acm-qu/swarm-system"
  },
  {
    name: "Library",
    description: "ACM Media's home for photos and videos from our events. Browse by year and relive every booth, talk, and workshop.",
    images: ["/projects/library.webp", "/projects/library-2.webp"],
    link: "https://library.qu.acm.org",
    repo: "https://github.com/acm-qu/library"
  },
  {
    name: "Link.Shortener",
    description: "Short, shareable links for our events, posters, and resources. Easy to read out loud and easy to type.",
    images: ["/projects/link-shortener.webp", "/projects/link-shortener-2.webp"],
    link: "https://link.qu.acm.org",
    repo: "https://github.com/acm-qu/quacm-shortener"
  },
  {
    name: "Better.Schedule",
    description: "Paste your schedule text from myQU or myBanner and get a clean weekly timetable. Customize it, then export it as a PDF or JPEG.",
    images: ["/projects/better-schedule.webp", "/projects/better-schedule-2.webp"],
    link: "https://better-schedule.qu.acm.org",
    repo: "https://github.com/acm-qu/better-schedule"
  },
  {
    name: "CSEWiki",
    description: "A community wiki for Computer Science and Engineering students at Qatar University. Course guides, study resources, and advice, all in one place.",
    images: ["/projects/csewiki.webp", "/projects/csewiki-2.webp"],
    link: "https://csewiki.qu.acm.org",
    repo: "https://github.com/acm-qu/Enhanced-CSE"
  },
  {
    name: "Banner.Redesign",
    description: "A browser extension that improves the usability of the myBanner portal. It adds a dark mode, improved ui, and different themes.",
    images: ["/projects/banner-redesign.webp", "/projects/banner-redesign-2.webp"],
    link: "https://chromewebstore.google.com/detail/jlkacmjcffobfchlhmeeifpgefkaifcn?authuser=1&hl=en",
    repo: "https://github.com/acm-qu/ACM-Banner-Ui-Extension"
  },
  {
    name: "Minigames",
    description: "Games made by our members, all in one hub. Pick one and play it right in your browser.",
    images: ["/projects/minigames.webp", "/projects/minigames-2.webp"],
    link: "https://minigames.qu.acm.org",
    repo: "https://github.com/acm-qu/minigames"
  },
  {
    name: "Worbit",
    description: "A low-poly retro shooter starring ACMO. Shoot bugs, collect bits, and spell words before time runs out.",
    images: ["/projects/worbit.webp", "/projects/worbit-2.webp"],
    underDevelopment: true,
    repo: "https://github.com/acm-qu/acmo-shooting-game"
  },
]
