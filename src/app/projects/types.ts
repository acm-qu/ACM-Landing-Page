export interface IImage {
  /** Served from /public. Never cropped on /projects */
  readonly src: string;
  /** The size of the file, so the page doesn't jump while it loads */
  readonly width: number;
  readonly height: number;
  /** What the picture shows, for people who can't see it */
  readonly alt: string;
}

export interface IProject {
  readonly name: string;
  /** One or two short sentences. The home page shows them too */
  readonly description: string;
  /** One of GROUPS in content.ts */
  readonly group: string;
  /** e.g. "Fall 2026" */
  readonly semester: string;
  /** The first one is also what ACMO shows on his screen on the home page */
  readonly images: readonly [IImage, IImage];
  /** Live link. Routes of this site start with "/" */
  readonly link?: string;
  /** What the button says when OPEN is not right */
  readonly action?: string;
  /** Says UNFINISHED in place of the live link */
  readonly underDevelopment?: boolean;
  /** Leave it out if the code is not public */
  readonly repo?: string;
  readonly devs?: readonly { readonly name: string, readonly linkedin?: string }[];
}
