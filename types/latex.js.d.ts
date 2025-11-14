declare module 'latex.js' {
  export interface HtmlGeneratorOptions {
    hyphenate?: boolean;
    languagePatterns?: any;
    styles?: string[];
  }

  export class HtmlGenerator {
    constructor(options?: HtmlGeneratorOptions);
    htmlDocument: Document;
  }

  export interface ParseOptions {
    generator?: HtmlGenerator;
  }

  export interface ParseResult {
    htmlDocument: Document;
  }

  export function parse(latex: string, options?: ParseOptions): ParseResult;
}
