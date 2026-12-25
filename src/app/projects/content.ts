import type { IProject } from "./types";

// Home page and /projects
export const TITLE = ["Our", "projects"] as const // two lines on phones on the home page, one line everywhere else
export const DESCRIPTION = "Tools built by our members for QU students. Open source and open to contributions."
export const BUILDERS = "Built by"
export const OPEN = "Open it"
export const CODE = "Code"
export const UNFINISHED = "In development"

// Home page only
export const MEMBERS = "members" // on phones, when more than one person built it: Built by 6 members
export const ALL = "See all projects"

// /projects only
export const PAGE_TITLE = "Projects | ACM QU" // in the tab of the browser

// The order on both pages. Within a group, projects keep the order of the list below
export const GROUPS = ["For students", "Games", "Robots", "For the club"] as const

export const PROJECTS: readonly IProject[] = [
  {
    name: "Better.Schedule",
    group: "For students",
    semester: "Fall 2026",
    description: "Paste your schedule from myQU or myBanner and get a clean weekly timetable. Save it as a PDF or JPEG.",
    images: [
      { src: "/projects/better-schedule-2.webp", width: 1200, height: 1060, alt: "A Fall 2026 week in Better.Schedule. Every course has its own colour, the breaks are marked." },
      { src: "/projects/better-schedule.webp", width: 714, height: 544, alt: "A Spring 2026 week in the teal theme, with the room and the time of every class." }
    ],
    link: "https://better-schedule.qu.acm.org",
    repo: "https://github.com/acm-qu/better-schedule",
    devs: [{
      name: "Abdelhakim Akhadkhou", linkedin: "https://www.linkedin.com/in/abdelhakim-akhadkhou/"
    }]
  },
  {
    name: "Masdar",
    group: "For students",
    semester: "Fall 2026",
    description: "Resources for QU courses, in English and Arabic. Search a course code and download. No account needed.",
    images: [
      { src: "/projects/masdar.webp", width: 800, height: 446, alt: "The start page of Masdar: a search box for course codes, the most downloaded files, and popular courses." },
      { src: "/projects/masdar-2.webp", width: 800, height: 446, alt: "The page of one course, Operating Systems, with five files to download." }
    ],
    link: "https://masdar.qu.acm.org",
    repo: "https://github.com/acm-qu/masdar",
    devs: [{
      name: "Ahmed Elsheshtawy", linkedin: "https://www.linkedin.com/in/ahmedk-elsheshtawy/"
    }]
  },
  {
    name: "CSEWiki",
    group: "For students",
    semester: "Spring 2026",
    description: "A wiki for Computer Science and Engineering students at QU. Course guides, study resources, and advice.",
    images: [
      { src: "/projects/csewiki.webp", width: 800, height: 446, alt: "The home page of CSEWiki, with links to student services and senior projects." },
      { src: "/projects/csewiki-2.webp", width: 1200, height: 750, alt: "The electives offered in Fall 2026 and Spring 2027, for computer science and for computer engineering." }
    ],
    link: "https://csewiki.qu.acm.org",
    repo: "https://github.com/acm-qu/Enhanced-CSE",
    devs: [{
      name: "Ahmad Adam", linkedin: "https://www.linkedin.com/in/ahmed-mahjoub-adam/"
    }]
  },
  {
    name: "Banner.Redesign",
    group: "For students",
    semester: "Fall 2026",
    description: "A browser extension that makes myBanner easier to use: a cleaner layout, a dark mode, and themes.",
    images: [
      { src: "/projects/banner-redesign.webp", width: 800, height: 530, alt: "Student services on myBanner with the extension on: a grid of cards in English and Arabic, in the teal theme." },
      { src: "/projects/banner-redesign-2.webp", width: 1157, height: 844, alt: "The start page of myBanner in the maroon theme, with five cards and a search box." }
    ],
    link: "https://chromewebstore.google.com/detail/jlkacmjcffobfchlhmeeifpgefkaifcn",
    action: "Get it for Chrome",
    repo: "https://github.com/acm-qu/ACM-Banner-Ui-Extension",
    devs: [{
      name: "Omar Elmokadem", linkedin: "https://www.linkedin.com/in/oelmokadem/"
    }]
  },
  {
    name: "Minigames",
    group: "Games",
    semester: "Fall 2026",
    description: "Games made by our members, all in one place. Pick one and play it in your browser.",
    images: [
      { src: "/projects/minigames.webp", width: 1200, height: 750, alt: "The front page of Minigames, laid out like a magazine cover." },
      { src: "/projects/minigames-2.webp", width: 1200, height: 750, alt: "Two games to pick from: Who Wants to Be a Millionaire, and Pixel Me." }
    ],
    link: "https://minigames.qu.acm.org",
    repo: "https://github.com/acm-qu/minigames",
    devs: [{
      name: "Noor Al Huda Soueid", linkedin: "https://www.linkedin.com/in/noorsoueid/"
    }, {
      name: "Omar Elmokadem", linkedin: "https://www.linkedin.com/in/oelmokadem/"
    }, {
      name: "Ammar Shoeb", linkedin: "https://www.linkedin.com/in/vertex99/"
    }]
  },
  {
    name: "Worbit",
    group: "Games",
    semester: "Fall 2026",
    description: "A retro shooter with our mascot, ACMO. Shoot bugs, collect bits, and spell words before the time runs out.",
    images: [
      { src: "/projects/worbit.webp", width: 1200, height: 896, alt: "ACMO shoots a beam of light at robot bugs in a server room. Every bug carries a letter or a number." },
      { src: "/projects/worbit-2.webp", width: 1200, height: 670, alt: "The game over screen, with a field for your name and a leaderboard." }
    ],
    underDevelopment: true,
    repo: "https://github.com/acm-qu/acmo-shooting-game",
    devs: [{
      name: "Mariam Mahmoud", linkedin: "https://www.linkedin.com/in/mariam-mahmoud-76377b2a6/"
    }, {
      name: "Rawan Samy", linkedin: "https://www.linkedin.com/in/rawan-samy-403608371/"
    }]
  },
  {
    name: "ACMO",
    group: "Robots",
    semester: "Fall 2026",
    description: "Our mascot, a robot our members built. We type a line and ACMO says it, with the face to match.",
    images: [
      { src: "/hero/hero-acmo.webp", width: 1000, height: 960, alt: "ACMO on the floor: a tablet with two big blue eyes, on a small black body with two tank treads." },
      { src: "/projects/acmo-2.webp", width: 840, height: 526, alt: "The remote: one button for each of the eight moods, and a field for what ACMO should say." }
    ],
    link: "/projects/acmo", // the page about ACMO finds the project by this link, so keep it
    action: "How we built ACMO",
    repo: "https://github.com/acm-qu/mascot-robot",
    devs: [{
      name: "Abdelhakim Akhadkhou", linkedin: "https://www.linkedin.com/in/abdelhakim-akhadkhou/",
    }, {
      name: "Abdelrahman Moursi", linkedin: "https://www.linkedin.com/in/abdelrahman-moursi-43a95237b"
    }, {
      name: "Hafsa M. Hafez", linkedin: "https://www.linkedin.com/in/hafsah-nur-5ab8b7401/"
    }]
  },
  {
    name: "Swarm.System",
    group: "Robots",
    semester: "Fall 2026",
    description: "The goal: a team of robots that carry what one robot can't lift alone. We are starting with one.",
    images: [
      { src: "/projects/swarm-system.webp", width: 850, height: 478, alt: "A small robot with four orange wheels on a table, next to two laptops. Somebody is typing on one of them." },
      { src: "/projects/swarm-system-2.webp", width: 1200, height: 750, alt: "The control panel: what the robot's camera sees, and buttons to drive it." }
    ],
    underDevelopment: true,
    repo: "https://github.com/acm-qu/swarm-system",
    devs: [{
      name: "Abdelrahman Moursi", linkedin: "https://www.linkedin.com/in/abdelrahman-moursi-43a95237b"
    }, {
      name: "Najeeb Abdi", linkedin: "https://www.linkedin.com/in/najeeb-abdi/"
    }, {
      name: "Asmaa Aoun", linkedin: "https://www.linkedin.com/in/asmaa-aoun-54a99a384/"
    }, {
      name: "Razan Abouelhassan", linkedin: "https://www.linkedin.com/in/razan-abouelhassan-88a099307/"
    }, {
      name: "Hafsa M. Hafez", linkedin: "https://www.linkedin.com/in/hafsah-nur-5ab8b7401/"
    }, {
      name: "Rawan Samy", linkedin: "https://www.linkedin.com/in/rawan-samy-403608371/"
    }]
  },
  {
    name: "Library",
    group: "For the club",
    semester: "Fall 2026",
    description: "Photos and videos from our booths, talks, and workshops. Browse them by year.",
    images: [
      { src: "/projects/library.webp", width: 1200, height: 1040, alt: "The page of the Gamers Week booth, with 12 photos and 4 videos." },
      { src: "/projects/library-2.webp", width: 1200, height: 750, alt: "The events of 2026: From Code to Console, The Last Generation of Programmers, and the Gamers Week booth." }
    ],
    link: "https://library.qu.acm.org",
    repo: "https://github.com/acm-qu/library",
    devs: [{
      name: "Abdelhakim Akhadkhou", linkedin: "https://www.linkedin.com/in/abdelhakim-akhadkhou/"
    }]
  },
  {
    name: "CertCraft",
    group: "For the club",
    semester: "Fall 2026",
    description: "Makes the certificates for a whole event in one go, and drafts the emails too. Nothing leaves your browser.",
    images: [
      { src: "/projects/certcraft.webp", width: 1200, height: 750, alt: "A certificate template in CertCraft, with the name of the person in the middle." },
      { src: "/projects/certcraft-2.webp", width: 1200, height: 750, alt: "The follow-up email: the message on the left, what the person will get on the right." }
    ],
    link: "https://certcraft.qu.acm.org",
    devs: [{
      name: "Asmaa Mohammad", linkedin: "https://www.linkedin.com/in/asmaa-mohammad-142497335/"
    }]
  },
  {
    name: "Link.Shortener",
    group: "For the club",
    semester: "Fall 2026",
    description: "Short links for our events and posters. Easy to say out loud, easy to type.",
    images: [
      { src: "/projects/link-shortener.webp", width: 1200, height: 926, alt: "A short link in big letters, ready for a projector: link.qu.acm.org/your-event." },
      { src: "/projects/link-shortener-2.webp", width: 1200, height: 750, alt: "The start page of the link shortener." }
    ],
    link: "https://link.qu.acm.org",
    repo: "https://github.com/acm-qu/quacm-shortener",
    devs: [{
      name: "Nusrat Naurin", linkedin: "https://www.linkedin.com/in/nusrat-j-naurin/"
    }]
  },
]
