export interface IPhoto {
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly alt: string; // what happens in it, for people who can't see it
  readonly focus?: string; // CSS object-position, for when a crop cuts off somebody's head
}

export interface IEvent {
  readonly title: readonly string[]; // one line on a wide screen, broken here on a phone
  readonly date: string; // what people read
  readonly day: string; // the first day, year-month-day
  readonly description: string;
  readonly photos: readonly [IPhoto, IPhoto, IPhoto?]; // the first one is the big one
  readonly bullets: readonly string[]; // "Title: one easy sentence"
  readonly link: string;
  readonly layout: "side" | "wide" | "tall" | "beside"; // how the photos sit on a wide screen, see styles.module.css. beside has two, the others three
}
