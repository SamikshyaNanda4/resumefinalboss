// import { NextRequest, NextResponse } from 'next/server';
// import { FileNode } from '@/types/latex';

// /**
//  * API endpoint for compiling LaTeX to PDF
//  *
//  * In production, this should:
//  * 1. Receive the LaTeX files
//  * 2. Use a LaTeX compiler service (e.g., LaTeX.js, SwiftLaTeX, or server-side pdflatex)
//  * 3. Return the compiled PDF
//  *
//  * Options for implementation:
//  * - Use LaTeX.js: https://latex.js.org/
//  * - Use SwiftLaTeX: https://www.swiftlatex.com/
//  * - Call a containerized LaTeX service (Docker with texlive)
//  * - Use a third-party service like Overleaf API
//  */
// export async function POST(request: NextRequest) {
//   try {
//     const { files, mainFile } = await request.json();

//     if (!files || !mainFile) {
//       return NextResponse.json(
//         { error: 'Missing files or mainFile' },
//         { status: 400 }
//       );
//     }

//     // TODO: Implement actual LaTeX compilation
//     // For now, this is a placeholder that returns an error
//     // You'll need to integrate with a LaTeX compilation service

//     // Example implementation options:

//     // Option 1: Use a Docker container with LaTeX
//     // const pdfBuffer = await compileWithDocker(files, mainFile);

//     // Option 2: Use LaTeX.js (client-side or server-side)
//     // const pdfBlob = await compileWithLatexJS(files, mainFile);

//     // Option 3: Use an external API
//     // const pdfUrl = await compileWithExternalService(files, mainFile);

//     return NextResponse.json(
//       {
//         error: 'LaTeX compilation not implemented yet. Please integrate a compilation service.',
//         message: 'See comments in app/api/compile/route.ts for implementation options'
//       },
//       { status: 501 }
//     );

//   } catch (error) {
//     console.error('Compilation error:', error);
//     return NextResponse.json(
//       { error: 'Compilation failed' },
//       { status: 500 }
//     );
//   }
// }

// // Example helper function for Docker-based compilation
// // async function compileWithDocker(files: FileNode[], mainFile: string): Promise<Buffer> {
// //   // 1. Create a temporary directory
// //   // 2. Write all files to the directory
// //   // 3. Run pdflatex in a Docker container
// //   // 4. Read the output PDF
// //   // 5. Clean up temporary files
// //   // 6. Return the PDF buffer
// // }
import { NextRequest, NextResponse } from 'next/server';
import { compileLatex, htmlToPdf } from '@/lib/latex-compiler';

export async function POST(request: NextRequest) {
  try {
    const { files, mainFile } = await request.json();

    if (!files || !mainFile) {
      return NextResponse.json(
        { error: 'Missing files or mainFile' },
        { status: 400 }
      );
    }

    try {
      // Compile LaTeX to PDF using latex.js + puppeteer
      const pdfDataUrl = await compileLatex(files, mainFile);

      if (!pdfDataUrl) {
        return NextResponse.json(
          { error: 'Failed to generate PDF' },
          { status: 500 }
        );
      }

      return NextResponse.json({
        success: true,
        pdfUrl: pdfDataUrl,
        message: 'LaTeX compiled successfully to PDF'
      });

    } catch (compileError) {
      console.error('LaTeX compilation error:', compileError);
      return NextResponse.json(
        {
          error: 'LaTeX compilation failed',
          details: compileError instanceof Error ? compileError.message : String(compileError)
        },
        { status: 422 }
      );
    }

  } catch (error) {
    console.error('Compilation error:', error);
    return NextResponse.json(
      {
        error: 'Compilation failed',
        details: error instanceof Error ? error.message : String(error)
      },
      { status: 500 }
    );
  }
}

// Optional: Endpoint to convert HTML to PDF directly
export async function PUT(request: NextRequest) {
  try {
    const { html } = await request.json();

    if (!html) {
      return NextResponse.json(
        { error: 'Missing HTML content' },
        { status: 400 }
      );
    }

    const pdfBuffer = await htmlToPdf(html);
    const pdfBase64 = pdfBuffer.toString('base64');

    return NextResponse.json({
      success: true,
      pdfUrl: `data:application/pdf;base64,${pdfBase64}`,
      message: 'HTML converted to PDF successfully'
    });

  } catch (error) {
    console.error('HTML to PDF conversion error:', error);
    return NextResponse.json(
      {
        error: 'HTML to PDF conversion failed',
        details: error instanceof Error ? error.message : String(error)
      },
      { status: 500 }
    );
  }
}