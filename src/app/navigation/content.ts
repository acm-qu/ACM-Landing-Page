import type { INavigationLink } from "./types";

export const MENU = "Menu"

export const LINKS:INavigationLink[] = [
  { name: "Home", href: "/#hero" }, // not just "/", so it glides up like the others
  { name: "About us", href: "/#mission" },
  { name: "Events", href: "/#events" },
  { name: "Projects", href: "/projects" },
  // { name: "Internship", href: "/#internship" }, // Disabled until implementation. It needs a colour in the stylesheet then
  { name: "Board", href: "/#team" },
]
