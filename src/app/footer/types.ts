export interface ILink {
  readonly name: string;
  readonly href: string;
  readonly note?: string; // a few quiet words that say what is there
}

export interface IGroup {
  readonly title: string;
  readonly links: readonly ILink[];
}
