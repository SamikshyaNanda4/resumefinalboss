'use client';

import Editor, { type Monaco } from '@monaco-editor/react';
import { useTheme } from 'next-themes';
import { registerLatexLanguages } from '@/lib/monaco-languages';

interface CodeEditorProps {
  value: string;
  onChange: (value: string | undefined) => void;
  language?: string;
  fileName?: string;
}

export function CodeEditor({ value, onChange, language = 'latex', fileName }: CodeEditorProps) {
  const { theme } = useTheme();

  const handleEditorWillMount = (monaco: Monaco) => {
    registerLatexLanguages(monaco);
  };

  return (
    <div className="h-full flex flex-col bg-white dark:bg-zinc-900">
      {fileName && (
        <div className="px-4 py-2 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950">
          <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            {fileName}
          </span>
        </div>
      )}
      <div className="flex-1">
        <Editor
          height="100%"
          defaultLanguage={language}
          language={language}
          value={value}
          onChange={onChange}
          theme={'vs-dark'}
          beforeMount={handleEditorWillMount}
          options={{
            minimap: { enabled: true },
            fontSize: 14,
            lineNumbers: 'on',
            rulers: [80],
            wordWrap: 'on',
            automaticLayout: true,
            scrollBeyondLastLine: false,
            tabSize: 2,
            insertSpaces: true,
            formatOnPaste: true,
            formatOnType: true,
          }}
        />
      </div>
    </div>
  );
}
