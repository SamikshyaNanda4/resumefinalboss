'use client';

import dynamic from 'next/dynamic';
import { FileNode } from '@/types/latex';

// Dynamically import ResumeEditor with SSR disabled to avoid issues with Monaco and PDF.js
const ResumeEditor = dynamic(
  () => import('@/components/resume-editor/resume-editor').then(mod => ({ default: mod.ResumeEditor })),
  { ssr: false }
);

// Sample LaTeX resume structure with organized file tree
const sampleFiles: FileNode[] = [
  {
    id: '1',
    name: 'main.tex',
    type: 'file',
    path: 'main.tex',
    content: `\\documentclass[11pt,a4paper]{article}

\\usepackage[margin=1in]{geometry}
\\usepackage{enumitem}
\\usepackage{titlesec}

% Include custom packages
\\input{config/packages}
\\input{config/formatting}

\\begin{document}

% Personal Information
\\input{sections/header}

% Resume Sections
\\input{sections/education}
\\input{sections/experience}
\\input{sections/projects}
\\input{sections/skills}

\\end{document}`,
  },
  {
    id: '2',
    name: 'config',
    type: 'folder',
    path: 'config',
    children: [
      {
        id: '3',
        name: 'packages.tex',
        type: 'file',
        path: 'config/packages.tex',
        content: `% Additional packages can be added here
\\usepackage{hyperref}
\\usepackage{fontawesome}
\\usepackage{xcolor}`,
      },
      {
        id: '4',
        name: 'formatting.tex',
        type: 'file',
        path: 'config/formatting.tex',
        content: `% Document formatting
\\pagestyle{empty}
\\setlength{\\parindent}{0pt}

% Section formatting
\\titleformat{\\section}{\\large\\bfseries}{}{0em}{}[\\titlerule]
\\titlespacing{\\section}{0pt}{12pt}{6pt}

% Custom colors
\\definecolor{linkcolor}{RGB}{0, 102, 204}
\\hypersetup{
    colorlinks=true,
    urlcolor=linkcolor
}`,
      },
      {
        id: '5',
        name: 'personal-info.tex',
        type: 'file',
        path: 'config/personal-info.tex',
        content: `% Personal Information Variables
\\newcommand{\\myname}{John Doe}
\\newcommand{\\myemail}{john@email.com}
\\newcommand{\\myphone}{123-456-7890}
\\newcommand{\\mylinkedin}{linkedin.com/in/johndoe}
\\newcommand{\\mygithub}{github.com/johndoe}`,
      },
    ],
  },
  {
    id: '6',
    name: 'sections',
    type: 'folder',
    path: 'sections',
    children: [
      {
        id: '7',
        name: 'header.tex',
        type: 'file',
        path: 'sections/header.tex',
        content: `% Header Section
\\begin{center}
    {\\LARGE \\textbf{John Doe}} \\\\
    \\vspace{4pt}
    \\href{mailto:john@email.com}{john@email.com} |
    123-456-7890 \\\\
    \\href{https://linkedin.com/in/johndoe}{LinkedIn} |
    \\href{https://github.com/johndoe}{GitHub}
\\end{center}

\\vspace{10pt}`,
      },
      {
        id: '8',
        name: 'education.tex',
        type: 'file',
        path: 'sections/education.tex',
        content: `% Education Section
\\section*{Education}

\\textbf{University Name} \\hfill City, State \\\\
Bachelor of Science in Computer Science \\hfill Sep 2018 -- May 2022
\\begin{itemize}[leftmargin=20pt, itemsep=2pt]
    \\item GPA: 3.8/4.0
    \\item Relevant Coursework: Data Structures, Algorithms, Database Systems
    \\item Dean's List: Fall 2020, Spring 2021
\\end{itemize}

\\vspace{8pt}`,
      },
      {
        id: '9',
        name: 'experience.tex',
        type: 'file',
        path: 'sections/experience.tex',
        content: `% Experience Section
\\section*{Experience}

\\textbf{Software Engineer} \\hfill Jun 2022 -- Present \\\\
\\textit{Tech Company Inc.} \\hfill San Francisco, CA
\\begin{itemize}[leftmargin=20pt, itemsep=2pt]
    \\item Developed and maintained scalable web applications serving 100K+ users
    \\item Collaborated with cross-functional teams to deliver features on time
    \\item Implemented CI/CD pipelines reducing deployment time by 50\\%
    \\item Mentored 3 junior developers on best practices and code review
\\end{itemize}

\\vspace{8pt}

\\textbf{Software Engineering Intern} \\hfill May 2021 -- Aug 2021 \\\\
\\textit{Startup Co.} \\hfill Remote
\\begin{itemize}[leftmargin=20pt, itemsep=2pt]
    \\item Built RESTful APIs using Node.js and Express
    \\item Designed and implemented database schemas in PostgreSQL
    \\item Improved API response time by 30\\% through optimization
\\end{itemize}

\\vspace{8pt}`,
      },
      {
        id: '10',
        name: 'projects.tex',
        type: 'file',
        path: 'sections/projects.tex',
        content: `% Projects Section
\\section*{Projects}

\\textbf{E-Commerce Platform} \\hfill \\href{https://github.com/johndoe/ecommerce}{github.com/johndoe/ecommerce}
\\begin{itemize}[leftmargin=20pt, itemsep=2pt]
    \\item Built full-stack e-commerce app using React, Node.js, and MongoDB
    \\item Implemented secure payment processing with Stripe API
    \\item Deployed on AWS with Docker and Kubernetes
\\end{itemize}

\\vspace{6pt}

\\textbf{Task Management App} \\hfill \\href{https://github.com/johndoe/taskapp}{github.com/johndoe/taskapp}
\\begin{itemize}[leftmargin=20pt, itemsep=2pt]
    \\item Created collaborative task management tool with real-time updates
    \\item Utilized WebSockets for live collaboration features
    \\item Implemented user authentication with JWT
\\end{itemize}

\\vspace{8pt}`,
      },
      {
        id: '11',
        name: 'skills.tex',
        type: 'file',
        path: 'sections/skills.tex',
        content: `% Skills Section
\\section*{Technical Skills}

\\textbf{Languages:} JavaScript, TypeScript, Python, Java, C++, SQL \\\\
\\textbf{Frontend:} React, Next.js, Vue.js, HTML/CSS, Tailwind CSS \\\\
\\textbf{Backend:} Node.js, Express, Django, Flask, RESTful APIs \\\\
\\textbf{Databases:} PostgreSQL, MongoDB, MySQL, Redis \\\\
\\textbf{DevOps:} Docker, Kubernetes, AWS, CI/CD, Git, GitHub Actions \\\\
\\textbf{Tools:} VS Code, Postman, Jira, Figma`,
      },
    ],
  },
  {
    id: '12',
    name: 'assets',
    type: 'folder',
    path: 'assets',
    children: [
      {
        id: '13',
        name: 'custom-commands.tex',
        type: 'file',
        path: 'assets/custom-commands.tex',
        content: `% Custom LaTeX commands
\\newcommand{\\resumeItem}[1]{
    \\item \\small{#1}
}

\\newcommand{\\resumeSubheading}[4]{
    \\textbf{#1} \\hfill #2 \\\\
    \\textit{#3} \\hfill \\textit{#4}
}`,
      },
      {
        id: '14',
        name: 'references.bib',
        type: 'file',
        path: 'assets/references.bib',
        content: `% Bibliography entries (if needed)
@article{example2024,
    title={Example Article},
    author={Doe, John},
    journal={Tech Journal},
    year={2024}
}`,
      },
    ],
  },
  {
    id: '15',
    name: 'README.md',
    type: 'file',
    path: 'README.md',
    content: `# Professional Resume Template

A well-structured LaTeX resume template with modular sections.

## Project Structure

\`\`\`
├── main.tex              # Main document file
├── config/               # Configuration files
│   ├── packages.tex      # Package imports
│   ├── formatting.tex    # Document formatting
│   └── personal-info.tex # Personal information variables
├── sections/             # Resume sections
│   ├── header.tex        # Contact information
│   ├── education.tex     # Education details
│   ├── experience.tex    # Work experience
│   ├── projects.tex      # Projects
│   └── skills.tex        # Technical skills
└── assets/               # Additional resources
    ├── custom-commands.tex
    └── references.bib
\`\`\`

## Features

- ✨ Modular structure for easy maintenance
- 📝 Clean and professional layout
- 🎨 Customizable formatting
- 🔗 Hyperlinked contact information
- 📦 Organized by sections

## How to Use

1. Edit personal information in \`config/personal-info.tex\`
2. Update individual sections in the \`sections/\` folder
3. Modify formatting in \`config/formatting.tex\`
4. Click "Compile" to generate PDF

## Customization

- Change colors in \`config/formatting.tex\`
- Add new sections by creating files in \`sections/\`
- Include new packages in \`config/packages.tex\`

## Tips

- Keep each section concise and focused
- Use bullet points for easy readability
- Highlight quantifiable achievements
- Proofread carefully before final compilation`,
  },
  {
    id: '16',
    name: '.gitignore',
    type: 'file',
    path: '.gitignore',
    content: `# LaTeX auxiliary files
*.aux
*.log
*.out
*.toc
*.fdb_latexmk
*.fls
*.synctex.gz

# Generated PDFs (optional)
# *.pdf

# OS files
.DS_Store
Thumbs.db`,
  },
];

export default function EditorPage() {
  const handleCompile = async (files: FileNode[], mainFile: string) => {
    try {
      // Call the backend API to compile LaTeX
      const response = await fetch('/api/compile', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ files, mainFile }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Compilation failed');
      }

      const data = await response.json();
      return data.pdfUrl;
    } catch (error) {
      console.error('Compilation error:', error);
      throw error;
    }
  };

  const handleSave = async (files: FileNode[]) => {
    // In production, this would save to your backend
    console.log('Saving files:', files);
    // You would typically call an API endpoint here:
    // await fetch('/api/save-resume', { method: 'POST', body: JSON.stringify(files) })
  };

  return (
    <ResumeEditor
      initialFiles={sampleFiles}
      initialMainFile="main.tex"
      onCompile={handleCompile}
      onSave={handleSave}
    />
  );
}
