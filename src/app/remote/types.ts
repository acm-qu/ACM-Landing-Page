export interface IMood {
  face: 'idle' | 'surprised' | 'sad' | 'happy' | 'angry' | 'passionate' | 'annoyed' | 'excited';
  name: string;
  line: string; // what ACMO says when you pick it
}
