'use client';

import { useState, useCallback } from 'react';
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '@/components/ui/resizable';
import { FileTree } from './file-tree';
import { CodeEditor } from './code-editor';
import { PDFViewer } from './pdf-viewer';
import { FileNode } from '@/types/latex';
import { Button } from '@/components/ui/button';
import { Play, Save } from 'lucide-react';

interface ResumeEditorProps {
  initialFiles: FileNode[];
  initialMainFile?: string;
  onCompile?: (files: FileNode[], mainFile: string) => Promise<string | null>;
  onSave?: (files: FileNode[]) => Promise<void>;
}

export function ResumeEditor({
  initialFiles,
  initialMainFile,
  onCompile,
  onSave,
}: ResumeEditorProps) {
  const [files, setFiles] = useState<FileNode[]>(initialFiles);
  const [selectedFile, setSelectedFile] = useState<FileNode | null>(null);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [isCompiling, setIsCompiling] = useState(false);

  const handleFileSelect = useCallback((file: FileNode) => {
    if (file.type === 'file') {
      setSelectedFile(file);
    }
  }, []);

  const handleCodeChange = useCallback(
    (value: string | undefined) => {
      if (!selectedFile || !value) return;

      const updateFileContent = (nodes: FileNode[]): FileNode[] => {
        return nodes.map((node) => {
          if (node.id === selectedFile.id) {
            return { ...node, content: value };
          }
          if (node.children) {
            return { ...node, children: updateFileContent(node.children) };
          }
          return node;
        });
      };

      setFiles((prev) => updateFileContent(prev));
      setSelectedFile((prev) => (prev ? { ...prev, content: value } : null));
    },
    [selectedFile]
  );

  const handleCompile = async () => {
    if (!onCompile) return;

    setIsCompiling(true);
    try {
      const mainFile = initialMainFile || 'main.tex';
      const pdf = await onCompile(files, mainFile);
      setPdfUrl(pdf);
    } catch (error) {
      console.error('Compilation failed:', error);
    } finally {
      setIsCompiling(false);
    }
  };

  const handleSave = async () => {
    if (!onSave) return;
    try {
      await onSave(files);
    } catch (error) {
      console.error('Save failed:', error);
    }
  };

  return (
    <div className="h-screen flex flex-col">
      {/* Toolbar */}
      <div className="h-12 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex items-center justify-between px-4">
        <h1 className="text-lg font-semibold text-zinc-800 dark:text-zinc-200">
          Resume Editor
        </h1>
        <div className="flex gap-2">
          <Button onClick={handleSave} variant="outline" size="sm">
            <Save className="h-4 w-4 mr-2" />
            Save
          </Button>
          <Button onClick={handleCompile} disabled={isCompiling} size="sm">
            <Play className="h-4 w-4 mr-2" />
            {isCompiling ? 'Compiling...' : 'Compile'}
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        <ResizablePanelGroup direction="horizontal">
          {/* Left Panel: File Tree + Editor */}
          <ResizablePanel defaultSize={50} minSize={30}>
            <ResizablePanelGroup direction="horizontal">
              {/* File Tree */}
              <ResizablePanel defaultSize={25} minSize={15} maxSize={40}>
                <FileTree
                  files={files}
                  selectedFile={selectedFile?.path || null}
                  onFileSelect={handleFileSelect}
                />
              </ResizablePanel>

              <ResizableHandle withHandle />

              {/* Code Editor */}
              <ResizablePanel defaultSize={75} minSize={60}>
                {selectedFile ? (
                  <CodeEditor
                    value={selectedFile.content || ''}
                    onChange={handleCodeChange}
                    fileName={selectedFile.name}
                    language={
                      selectedFile.name.endsWith('.tex')
                        ? 'latex'
                        : selectedFile.name.endsWith('.bib')
                        ? 'bibtex'
                        : 'plaintext'
                    }
                  />
                ) : (
                  <div className="h-full flex items-center justify-center bg-white dark:bg-zinc-900">
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                      Select a file to edit
                    </p>
                  </div>
                )}
              </ResizablePanel>
            </ResizablePanelGroup>
          </ResizablePanel>

          <ResizableHandle withHandle />

          {/* Right Panel: PDF Preview */}
          <ResizablePanel defaultSize={50} minSize={30}>
            <PDFViewer pdfUrl={pdfUrl} isCompiling={isCompiling} />
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  );
}
