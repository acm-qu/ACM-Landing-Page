import type { IProject } from "./types";

export const TITLE = "Our Projects";
export const DESCRIPTION = "Tools built by our members for QU students. Open source and open to contributions.";

export const PROJECTS: IProject[] = [
  {
    name: "ACMO",
    semester: "Fall 2026",
    description: "Our mascot robot. A tablet face, an AI voice, and a body built by our members. Type a line in the remote and ACMO says it, with the face to match.",
    images: ["/hero/hero-acmo.webp", "/projects/acmo-2.webp"],
    repo: "https://github.com/acm-qu/mascot-robot-software",
    devs: [{
      name: "Abdelhakim Akhadkhou", linkedin: "https://www.linkedin.com/in/abdelhakim-akhadkhou/",
    }, {
      name: "Abdelrahman Moursi", linkedin: "https://www.linkedin.com/in/abdelrahman-moursi-43a95237b"
    },
    {
      name: "Hafsa M. Hafez", linkedin: "https://www.linkedin.com/in/hafsah-nur-5ab8b7401/"
    }]
  },
  {
    name: "Swarm.System",
    semester: "Fall 2026",
    description: "A team of robots that carry objects one robot can't lift alone. A scout scans the object, a hub plans the job, and the swarm lifts together.",
    images: ["/projects/swarm-system.webp", "/projects/swarm-system-2.webp"],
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
    semester: "Fall 2026",
    description: "ACM Media's home for photos and videos from our events. Browse by year and relive every booth, talk, and workshop.",
    images: ["/projects/library.webp", "/projects/library-2.webp"],
    link: "https://library.qu.acm.org",
    repo: "https://github.com/acm-qu/library",
    devs: [{
      name: "Abdelhakim Akhadkhou", linkedin: "https://www.linkedin.com/in/abdelhakim-akhadkhou/"
    }]
  },
  {
    name: "CertCraft",
    semester: "Fall 2026",
    description: "Make certificates for a whole event in one go. Upload a template, add the names, and download every certificate as a PDF or PNG. It even drafts the follow-up emails. Nothing leaves your browser.",
    images: ["/projects/certcraft.webp", "/projects/certcraft-2.webp"],
    link: "https://certcraft.qu.acm.org",
    devs: [{
      name: "Asmaa Mohammad", linkedin: "https://www.linkedin.com/in/asmaa-mohammad-142497335/"
    }]
  },
  {
    name: "Link.Shortener",
    semester: "Fall 2026",
    description: "Short, shareable links for our events, posters, and resources. Easy to read out loud and easy to type.",
    images: ["/projects/link-shortener.webp", "/projects/link-shortener-2.webp"],
    link: "https://link.qu.acm.org",
    repo: "https://github.com/acm-qu/quacm-shortener",
    devs: [{
      name: "Nusrat Naurin", linkedin: "https://www.linkedin.com/in/nusrat-j-naurin/"
    }]
  },
  {
    name: "Better.Schedule",
    semester: "Fall 2026",
    description: "Paste your schedule text from myQU or myBanner and get a clean weekly timetable. Customize it, then export it as a PDF or JPEG.",
    images: ["/projects/better-schedule.webp", "/projects/better-schedule-2.webp"],
    link: "https://better-schedule.qu.acm.org",
    repo: "https://github.com/acm-qu/better-schedule",
    devs: [{
      name: "Abdelhakim Akhadkhou", linkedin: "https://www.linkedin.com/in/abdelhakim-akhadkhou/"
    }]
  },
  {
    name: "Banner.Redesign",
    semester: "Fall 2026",
    description: "A browser extension that improves the usability of the myBanner portal. It adds a dark mode, improved ui, and different themes.",
    images: ["/projects/banner-redesign.webp", "/projects/banner-redesign-2.webp"],
    link: "https://chromewebstore.google.com/detail/jlkacmjcffobfchlhmeeifpgefkaifcn?authuser=1&hl=en",
    repo: "https://github.com/acm-qu/ACM-Banner-Ui-Extension",
    devs: [{
      name: "Omar Elmokadem", linkedin: "https://www.linkedin.com/in/oelmokadem/"
    }]
  },
  {
    name: "Minigames",
    semester: "Fall 2026",
    description: "Games made by our members, all in one hub. Pick one and play it right in your browser.",
    images: ["/projects/minigames.webp", "/projects/minigames-2.webp"],
    link: "https://minigames.qu.acm.org",
    repo: "https://github.com/acm-qu/minigames",
    devs: [{
      name: "Noor Al Huda Soueid", linkedin: "https://www.linkedin.com/in/noorsoueid/"
    },
    {
      name: "Omar Elmokadem", linkedin: "https://www.linkedin.com/in/oelmokadem/"
    }, {
      name: "Ammar Shoeb", linkedin: "https://www.linkedin.com/in/vertex99/"
    }]
  },
  {
    name: "Worbit",
    semester: "Fall 2026",
    description: "A low-poly retro shooter starring ACMO. Shoot bugs, collect bits, and spell words before time runs out.",
    images: ["/projects/worbit.webp", "/projects/worbit-2.webp"],
    underDevelopment: true,
    repo: "https://github.com/acm-qu/acmo-shooting-game",
    devs: [{
      name: "Mariam Mahmoud", linkedin: "https://www.linkedin.com/in/mariam-mahmoud-76377b2a6/"
    }, {
      name: "Rawan Samy", linkedin: "https://www.linkedin.com/in/rawan-samy-403608371/"
    }]
  },
  {
    name: "CSEWiki",
    semester: "Spring 2026",
    description: "A community wiki for Computer Science and Engineering students at Qatar University. Course guides, study resources, and advice, all in one place.",
    images: ["/projects/csewiki.webp", "/projects/csewiki-2.webp"],
    link: "https://csewiki.qu.acm.org",
    repo: "https://github.com/acm-qu/Enhanced-CSE",
    devs: [{
      name: "Ahmad Adam", linkedin: "https://www.linkedin.com/in/ahmed-mahjoub-adam/"
    }]
  },
  {
    name: "Masdar",
    semester: "Fall 2026",
    description: "Helpful resources for QU courses, in English and Arabic. Search a course code and download in one click, no account needed.",
    images: ["/projects/masdar.webp", "/projects/masdar-2.webp"],
    link: "https://masdar.qu.acm.org",
    repo: "https://github.com/acm-qu/masdar",
    devs: [{
      name: "Ahmed Elsheshtawy", linkedin: "https://www.linkedin.com/in/ahmedk-elsheshtawy/"
    }]
  },
]
