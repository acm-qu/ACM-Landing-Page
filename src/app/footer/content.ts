import type { IGroup } from "./types"

export const WHY = "Follow us on Instagram for events, photos, and news."

// As wide as the screen. HANDLE_LABEL is what a screen reader says instead
export const HANDLE = "@acm.qu"
export const HANDLE_LABEL = "ACM QU on Instagram"
export const HANDLE_LINK = "https://www.instagram.com/acm.qu/"

// The two buttons are the ones from hero/content

// Addresses that start with / stay on this site, the others open in a new tab
export const GROUPS: readonly IGroup[] = [
  {
    title: "Links",
    links: [
      { name: "LinkedIn", href: "https://www.linkedin.com/company/acm-qu/" },
      { name: "GitHub", href: "https://github.com/acm-qu" },
      { name: "QU ENGAGE", href: "https://quqa.campuslabs.com/engage/organization/acm" },
      { name: "Library", note: "photos of our events", href: "https://library.qu.acm.org" },
    ],
  },
  {
    title: "Site",
    links: [
      { name: "About us", href: "/#mission" },
      { name: "Events", href: "/#events" },
      { name: "Projects", href: "/projects" },
      { name: "The board", href: "/#team" },
      { name: "Got an idea?", href: "/#suggestion" },
    ],
  },
  {
    title: "Part of",
    links: [
      { name: "QU Student Affairs", href: "https://www.qu.edu.qa/en-us/Colleges/engineering/students/Pages/default.aspx" },
      { name: "ACM", href: "https://www.acm.org/" },
    ],
  },
]

export const LOGO = "ACM Qatar University, home page"
