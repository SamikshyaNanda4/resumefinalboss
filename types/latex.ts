export interface FileNode {
  id: string;
  name: string;
  type: 'file' | 'folder';
  content?: string;
  children?: FileNode[];
  path: string;
}

export interface LatexProject {
  files: FileNode[];
  mainFile: string;
}
