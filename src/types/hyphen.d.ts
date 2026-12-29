declare module 'hyphen/ro' {
  export interface HyphenateOptions {
    hyphenChar?: string;
    minWordLength?: number;
  }

  export function hyphenateSync(text: string, options?: HyphenateOptions): string;
}
