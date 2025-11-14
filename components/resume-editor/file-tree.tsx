'use client';

import { FileNode } from '@/types/latex';
import { ChevronRight, ChevronDown, File, Folder, FolderOpen } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface FileTreeProps {
  files: FileNode[];
  selectedFile: string | null;
  onFileSelect: (file: FileNode) => void;
}

interface FileTreeNodeProps {
  node: FileNode;
  level: number;
  selectedFile: string | null;
  onFileSelect: (file: FileNode) => void;
}

function FileTreeNode({ node, level, selectedFile, onFileSelect }: FileTreeNodeProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const isSelected = selectedFile === node.path;

  const handleClick = () => {
    if (node.type === 'folder') {
      setIsExpanded(!isExpanded);
    } else {
      onFileSelect(node);
    }
  };

  return (
    <div>
      <div
        className={cn(
          'flex items-center gap-1 px-2 py-1 cursor-pointer hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-sm text-sm',
          isSelected && 'bg-zinc-200 dark:bg-zinc-700'
        )}
        style={{ paddingLeft: `${level * 12 + 8}px` }}
        onClick={handleClick}
      >
        {node.type === 'folder' ? (
          <>
            {isExpanded ? (
              <ChevronDown className="h-4 w-4 text-zinc-600 dark:text-zinc-400" />
            ) : (
              <ChevronRight className="h-4 w-4 text-zinc-600 dark:text-zinc-400" />
            )}
            {isExpanded ? (
              <FolderOpen className="h-4 w-4 text-amber-600 dark:text-amber-500" />
            ) : (
              <Folder className="h-4 w-4 text-amber-600 dark:text-amber-500" />
            )}
          </>
        ) : (
          <>
            <div className="w-4" />
            <File className="h-4 w-4 text-zinc-600 dark:text-zinc-400" />
          </>
        )}
        <span className="text-zinc-800 dark:text-zinc-200">{node.name}</span>
      </div>
      {node.type === 'folder' && isExpanded && node.children && (
        <div>
          {node.children.map((child) => (
            <FileTreeNode
              key={child.id}
              node={child}
              level={level + 1}
              selectedFile={selectedFile}
              onFileSelect={onFileSelect}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function FileTree({ files, selectedFile, onFileSelect }: FileTreeProps) {
  return (
    <div className="h-full overflow-auto bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800">
      <div className="p-2">
        <h3 className="text-xs font-semibold text-zinc-600 dark:text-zinc-400 px-2 py-1 mb-1">
          PROJECT FILES
        </h3>
        {files.map((node) => (
          <FileTreeNode
            key={node.id}
            node={node}
            level={0}
            selectedFile={selectedFile}
            onFileSelect={onFileSelect}
          />
        ))}
      </div>
    </div>
  );
}
