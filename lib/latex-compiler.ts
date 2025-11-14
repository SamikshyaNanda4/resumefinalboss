import { FileNode } from '@/types/latex';

/**
 * Placeholder LaTeX compiler
 *
 * This is a mock implementation that returns null to show "no PDF available" message.
 *
 * To implement real LaTeX compilation, you can:
 * 1. Create a backend API with Docker + pdflatex
 * 2. Use a third-party service (Overleaf API, LaTeX.Online)
 * 3. Use SwiftLaTeX (WebAssembly) for client-side compilation
 */
export async function compileLatex(
  files: FileNode[],
  mainFile: string
): Promise<string | null> {
  // Simulate compilation delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  // For now, return null to show "no PDF available" message
  // This allows you to see the editor working without actual compilation
  console.log('LaTeX compilation not implemented yet');
  console.log('Files:', files);
  console.log('Main file:', mainFile);

  return null;
}

/**
 * Helper function to find a file by path in the file tree
 */
export function findFileByPath(files: FileNode[], path: string): FileNode | null {
  for (const file of files) {
    if (file.path === path) {
      return file;
    }
    if (file.children) {
      const found = findFileByPath(file.children, path);
      if (found) return found;
    }
  }
  return null;
}

/**
 * Helper function to get all files with their content as a flat map
 */
export function flattenFiles(files: FileNode[]): Map<string, string> {
  const fileMap = new Map<string, string>();

  function traverse(nodes: FileNode[]) {
    for (const node of nodes) {
      if (node.type === 'file' && node.content) {
        fileMap.set(node.path, node.content);
      }
      if (node.children) {
        traverse(node.children);
      }
    }
  }

  traverse(files);
  return fileMap;
}
