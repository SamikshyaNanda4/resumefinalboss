import 'server-only';
import { FileNode } from '@/types/latex';
import puppeteer from 'puppeteer';
import { parse, HtmlGenerator } from 'latex.js';

/**
 * Convert HTML to PDF using Puppeteer
 */
export async function htmlToPdf(html: string): Promise<Buffer> {
  let browser;
  try {
    browser = await puppeteer.launch({
      headless: true,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-gpu'
      ]
    });

    const page = await browser.newPage();

    // Set content with proper styling for LaTeX output
    await page.setContent(html, {
      waitUntil: 'networkidle0'
    });

    // Generate PDF
    const pdfBytes = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: {
        top: '20mm',
        right: '20mm',
        bottom: '20mm',
        left: '20mm'
      }
    });

    // Convert Uint8Array to Buffer
    return Buffer.from(pdfBytes);
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}

/**
 * LaTeX compiler using latex.js and Puppeteer
 *
 * Compiles LaTeX to HTML using latex.js, then converts to PDF using Puppeteer
 */
export async function compileLatex(
  files: FileNode[],
  mainFile: string
): Promise<string | null> {
  try {
    // Find the main file content
    const mainFileNode = findFileByPath(files, mainFile);
    if (!mainFileNode || !mainFileNode.content) {
      throw new Error(`Main file ${mainFile} not found or has no content`);
    }

    // Parse LaTeX to HTML using latex.js
    const generator = parse(mainFileNode.content, {
      generator: new HtmlGenerator({ hyphenate: false })
    });

    // Get the HTML output
    const { htmlDocument } = generator;
    const htmlContent = htmlDocument.documentElement.outerHTML;

    // Convert HTML to PDF
    const pdfBuffer = await htmlToPdf(htmlContent);

    // Convert to base64 data URL
    const pdfBase64 = pdfBuffer.toString('base64');
    return `data:application/pdf;base64,${pdfBase64}`;

  } catch (error) {
    console.error('LaTeX compilation error:', error);
    throw error;
  }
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
