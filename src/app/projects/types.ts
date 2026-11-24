export interface IProject {
  readonly name:string;
  readonly description:string;
  /** Two or more screenshots, served from /public/projects. The card swipes from the first to the second on hover or tap */
  readonly images:readonly string[];
  /** Live link. Internal routes start with "/" and use the router. Omit for no "Check it out" button */
  readonly link?:string;
  /** Shows an "Under Development" badge in place of the live link */
  readonly underDevelopment?:boolean;
  readonly repo:string;
}
