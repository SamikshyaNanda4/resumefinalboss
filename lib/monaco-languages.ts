import type { Monaco } from '@monaco-editor/react';
import type { languages } from 'monaco-editor';

// LaTeX language configuration
export const latexLanguageConfig: languages.LanguageConfiguration = {
  comments: {
    lineComment: '%',
  },
  brackets: [
    ['{', '}'],
    ['[', ']'],
    ['(', ')'],
  ],
  autoClosingPairs: [
    { open: '{', close: '}' },
    { open: '[', close: ']' },
    { open: '(', close: ')' },
    { open: '$', close: '$' },
    { open: '$$', close: '$$' },
  ],
  surroundingPairs: [
    { open: '{', close: '}' },
    { open: '[', close: ']' },
    { open: '(', close: ')' },
    { open: '$', close: '$' },
  ],
};

// LaTeX syntax highlighting
export const latexTokensProvider: languages.IMonarchLanguage = {
  defaultToken: '',
  tokenPostfix: '.latex',

  // Keywords and commands
  keywords: [
    'begin',
    'end',
    'document',
    'documentclass',
    'usepackage',
    'section',
    'subsection',
    'subsubsection',
    'paragraph',
    'subparagraph',
    'chapter',
    'part',
    'title',
    'author',
    'date',
    'maketitle',
    'tableofcontents',
    'abstract',
    'include',
    'input',
    'bibliography',
    'bibliographystyle',
    'cite',
    'ref',
    'label',
    'item',
    'textbf',
    'textit',
    'emph',
    'texttt',
    'underline',
    'newcommand',
    'renewcommand',
    'newenvironment',
    'centering',
    'includegraphics',
    'caption',
    'href',
    'url',
  ],

  environments: [
    'equation',
    'align',
    'enumerate',
    'itemize',
    'figure',
    'table',
    'center',
    'quote',
    'verbatim',
    'array',
    'matrix',
  ],

  tokenizer: {
    root: [
      // Comments
      [/%.*$/, 'comment'],

      // Display math
      [/\$\$/, { token: 'string.math', next: '@displayMath' }],

      // Inline math
      [/\$/, { token: 'string.math', next: '@inlineMath' }],

      // Commands
      [/\\[a-zA-Z@]+/, {
        cases: {
          '@keywords': 'keyword',
          '@default': 'type'
        }
      }],

      // Environment names
      [/\\(begin|end)\{([a-zA-Z]+)\}/, ['keyword', 'string.environment']],

      // Brackets and delimiters
      [/[{}[\]()]/, '@brackets'],

      // Special characters
      [/[&~^_]/, 'operator'],
    ],

    inlineMath: [
      [/[^$\\]+/, 'string.math'],
      [/\\./, 'string.escape'],
      [/\$/, { token: 'string.math', next: '@pop' }],
    ],

    displayMath: [
      [/[^$\\]+/, 'string.math'],
      [/\\./, 'string.escape'],
      [/\$\$/, { token: 'string.math', next: '@pop' }],
    ],
  },
};

// BibTeX language configuration
export const bibtexLanguageConfig: languages.LanguageConfiguration = {
  comments: {
    lineComment: '%',
  },
  brackets: [
    ['{', '}'],
  ],
  autoClosingPairs: [
    { open: '{', close: '}' },
    { open: '"', close: '"' },
  ],
  surroundingPairs: [
    { open: '{', close: '}' },
    { open: '"', close: '"' },
  ],
};

// BibTeX syntax highlighting
export const bibtexTokensProvider: languages.IMonarchLanguage = {
  defaultToken: '',
  tokenPostfix: '.bibtex',

  entryTypes: [
    'article',
    'book',
    'booklet',
    'conference',
    'inbook',
    'incollection',
    'inproceedings',
    'manual',
    'mastersthesis',
    'misc',
    'phdthesis',
    'proceedings',
    'techreport',
    'unpublished',
  ],

  fields: [
    'author',
    'title',
    'journal',
    'year',
    'volume',
    'number',
    'pages',
    'month',
    'note',
    'publisher',
    'editor',
    'booktitle',
    'chapter',
    'address',
    'edition',
    'howpublished',
    'institution',
    'organization',
    'school',
    'series',
    'type',
    'url',
    'doi',
    'isbn',
    'issn',
  ],

  tokenizer: {
    root: [
      // Comments
      [/%.*$/, 'comment'],

      // Entry type
      [/@([a-zA-Z]+)/, {
        cases: {
          '@entryTypes': 'keyword',
          '@default': 'keyword'
        }
      }],

      // Citation key
      [/\{([^,\s}]+),/, ['delimiter', 'variable']],

      // Field names
      [/([a-zA-Z]+)(\s*)(=)/, {
        cases: {
          '$1@fields': ['type', 'white', 'operator'],
          '@default': ['identifier', 'white', 'operator']
        }
      }],

      // String values
      [/"([^"\\]|\\.)*$/, 'string.invalid'],  // non-terminated string
      [/"/, { token: 'string.quote', next: '@string' }],

      // Braced values
      [/\{/, { token: 'delimiter', next: '@braced' }],

      // Delimiters
      [/[{}(),]/, 'delimiter'],

      // Numbers
      [/\d+/, 'number'],
    ],

    string: [
      [/[^\\"]+/, 'string'],
      [/"/, { token: 'string.quote', next: '@pop' }],
    ],

    braced: [
      [/[^{}]+/, 'string'],
      [/\{/, { token: 'delimiter', next: '@braced' }],
      [/\}/, { token: 'delimiter', next: '@pop' }],
    ],
  },
};

// Function to register languages with Monaco
export function registerLatexLanguages(monaco: Monaco) {
  // Register LaTeX
  monaco.languages.register({ id: 'latex' });
  monaco.languages.setLanguageConfiguration('latex', latexLanguageConfig);
  monaco.languages.setMonarchTokensProvider('latex', latexTokensProvider);

  // Register BibTeX
  monaco.languages.register({ id: 'bibtex' });
  monaco.languages.setLanguageConfiguration('bibtex', bibtexLanguageConfig);
  monaco.languages.setMonarchTokensProvider('bibtex', bibtexTokensProvider);
}
