export interface IWindow {
  readonly image: string;
  readonly width: number;
  readonly height: number;
  /** object-position: which part of the photo to look at */
  readonly focus: string;
  readonly alt: string;
}
