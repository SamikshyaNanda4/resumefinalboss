'use client';

import { useState, useEffect } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import { Button } from '@/components/ui/button';
import { ZoomIn, ZoomOut, RotateCw, Download, Loader2 } from 'lucide-react';

interface PDFViewerProps {
  pdfUrl: string | null;
  isCompiling?: boolean;
}

export function PDFViewer({ pdfUrl, isCompiling = false }: PDFViewerProps) {
  const [numPages, setNumPages] = useState<number>(0);
  const [pageNumber, setPageNumber] = useState<number>(1);
  const [scale, setScale] = useState<number>(1.0);
  const [rotation, setRotation] = useState<number>(0);

  // Configure PDF.js worker
  useEffect(() => {
    pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;
  }, []);

  function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
    setNumPages(numPages);
    setPageNumber(1);
  }

  const zoomIn = () => setScale((prev) => Math.min(prev + 0.2, 3.0));
  const zoomOut = () => setScale((prev) => Math.max(prev - 0.2, 0.4));
  const rotate = () => setRotation((prev) => (prev + 90) % 360);

  const downloadPDF = () => {
    if (pdfUrl) {
      const link = document.createElement('a');
      link.href = pdfUrl;
      link.download = 'resume.pdf';
      link.click();
    }
  };

  return (
    <div className="h-full flex flex-col bg-zinc-50 dark:bg-zinc-950">
      <div className="px-4 py-2 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex items-center justify-between">
        <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          PDF Preview
        </span>
        <div className="flex items-center gap-2">
          {numPages > 0 && (
            <span className="text-xs text-zinc-600 dark:text-zinc-400">
              Page {pageNumber} of {numPages}
            </span>
          )}
          <Button variant="ghost" size="icon" onClick={zoomOut} disabled={!pdfUrl || isCompiling}>
            <ZoomOut className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={zoomIn} disabled={!pdfUrl || isCompiling}>
            <ZoomIn className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={rotate} disabled={!pdfUrl || isCompiling}>
            <RotateCw className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={downloadPDF} disabled={!pdfUrl || isCompiling}>
            <Download className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-4">
        {isCompiling ? (
          <div className="h-full flex items-center justify-center">
            <div className="text-center">
              <Loader2 className="h-8 w-8 animate-spin text-amber-600 mx-auto mb-2" />
              <p className="text-sm text-zinc-600 dark:text-zinc-400">Compiling LaTeX...</p>
            </div>
          </div>
        ) : pdfUrl ? (
          <div className="flex justify-center">
            <Document
              file={pdfUrl}
              onLoadSuccess={onDocumentLoadSuccess}
              loading={
                <div className="flex items-center justify-center p-8">
                  <Loader2 className="h-8 w-8 animate-spin text-amber-600" />
                </div>
              }
              error={
                <div className="text-center p-8 text-red-600 dark:text-red-400">
                  Failed to load PDF
                </div>
              }
            >
              {Array.from(new Array(numPages), (el, index) => (
                <Page
                  key={`page_${index + 1}`}
                  pageNumber={index + 1}
                  scale={scale}
                  rotate={rotation}
                  className="mb-4 shadow-lg"
                />
              ))}
            </Document>
          </div>
        ) : (
          <div className="h-full flex items-center justify-center">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              No PDF available. Start editing to generate your resume.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
