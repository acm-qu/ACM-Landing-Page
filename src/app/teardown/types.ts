export interface IPart {
  part: string; // the name of that part in the 3D model
  name: string;
  side?: 'left' | 'up'; // where the label goes, right if you leave it out
}

export interface IStop {
  title: string;
  text: string;
}
