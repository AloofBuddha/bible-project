export interface Verse {
  verse: number;
  text: string;
}

export interface Selection {
  verse: number;
  text: string;
  selectedOption: number | null;
  imagePath: string | null;
}

export interface SelectionsData {
  chapter: string;
  selections: Selection[];
}
