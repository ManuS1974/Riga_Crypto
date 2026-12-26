export type SectionId =
  | 'coperta'
  | 'introducere'
  | 'text'
  | 'analiza'
  | 'crt-lit'
  | 'structura'
  | 'titlul'
  | 'tema'
  | 'specia'
  | 'limbaj'
  | 'opinii'
  | 'opozitii'
  | 'recurenta'
  | 'conceptia'
  | 'concepte'
  | 'incheiere'
  | 'dictionar'
  | 'eseu'
  | 'teste';

export interface PoemStanza {
  number: number;
  lines: Array<{
    text: string;
    bold?: boolean;
  }>;
  romanEnd?: 'I' | 'II' | 'III' | 'IV' | 'V';
  asteriskAfter?: boolean;
}

export interface FooterPlate {
  id:
    | 'solar'
    | 'forest'
    | 'aurora'
    | 'dual'
    | 'prism'
    | 'couples'
    | 'tema'
    | 'minstrel'
    | 'seals'
    | 'salon'
    | 'geometry';
  src: string;
  alt: string;
  caption: string;
}

export type DictionaryCategory =
  | 'arhaisme și regionalisme'
  | 'elemente din natură'
  | 'cuv. cu sens figurat';

export interface DictionaryEntry {
  term: string;
  category: DictionaryCategory;
  definition: string;
  context?: string;
}

export interface LiteraryConceptEntry {
  term: string;
  definition: string;
  application: string;
}

export interface LiteraryOpinion {
  critic: string;
  workWithYear: string;
  summary: string;
  quote?: string;
}

export interface QuizQuestion {
  id: string;
  category: 'lectura' | 'teorie';
  question: string;
  options: [string, string, string, string, string];
  correctIndices: number[]; // 1 or max 2 indices (0..4)
  explanation: string;
}

export interface SearchHit {
  id: string;
  section: SectionId;
  sectionLabel: string;
  title: string;
  snippet: string;
}
