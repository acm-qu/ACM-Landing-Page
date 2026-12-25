import type { TEAMS } from "./content"

export interface IMember {
  readonly name: string; // the first word goes in big letters
  readonly role: string;
  readonly team: keyof typeof TEAMS;
  readonly photo?: string;
  readonly quote?: string;
}

export interface IBoard {
  readonly year: number;
  readonly members: readonly IMember[];
}
