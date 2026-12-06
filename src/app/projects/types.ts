export interface IProject {
  readonly name:string;
  readonly description:string;
  /** e.g. "Fall 2026". The page groups cards under one heading per semester, in the order they first appear here */
  readonly semester:string;
  /** Two or more screenshots, served from /public/projects. The card swipes from the first to the second on hover or tap */
  readonly images:readonly string[];
  /** Live link. Internal routes start with "/" and use the router. Omit for no "Check it out" button */
  readonly link?:string;
  /** Shows an "Under Development" badge in place of the live link */
  readonly underDevelopment?:boolean;
  /** Omit to hide the GitHub button */
  readonly repo?:string;
  /** List of developers involved in the project */
  readonly devs?:readonly { name:string, linkedin?:string }[];
}
