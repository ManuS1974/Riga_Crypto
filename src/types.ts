export type SectionId =
  | 'coperta'
  | 'introducere'
  | 'text'
  | 'analiza'
  | 'crt-lit-general'
  | 'crt-lit-arg'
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
  | 'teste'
  | 'joaca';

export type GameId = 'vama' | 'detectiv' | 'menestrel' | 'cronologic' | 'fuga';

export interface NavTarget {
  section: SectionId;
  stanza?: number;
  highlight?: string;
  key?: number;
}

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
  | 'cuv. cu sens figurat'
  | 'neologisme';

export interface DictionaryEntry {
  term: string;
  category: DictionaryCategory;
  definition: string;
  context?: string;
  linkTarget: {
    section: SectionId;
    stanza?: number;
    highlight?: string;
  };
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

export type QuizLinkTarget = Omit<NavTarget, 'key'>;

export interface QuizQuestion {
  id: string;
  category: 'lectura' | 'teorie';
  question: string;
  options: [string, string, string, string, string];
  correctIndices: number[]; // 1 or max 2 indices (0..4)
  correctLinks: Record<number, QuizLinkTarget>;
  explanation: string;
}

export interface SearchHit {
  id: string;
  section: SectionId;
  sectionLabel: string;
  title: string;
  snippet: string;
}
