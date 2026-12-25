export const site = {
  name: 'Revanth Raj Nunna',
  email: 'revanthrajnunna@gmail.com',
  github: 'https://github.com/revanthrajnunna',
  linkedin: 'https://linkedin.com/in/revanthrajnunna',
  location: 'Bengaluru, India',
  intro: 'I turn curiosity into intelligent, useful things.',
};

export const projects = [
  {
    number: '01', title: 'DSU AI Assistant', category: 'AI / RAG', type: 'ai',
    description: 'I built a study assistant that searches 10,000+ passages from DSU course materials and cites the sources behind its answers. It also checks the university portal for new assignments and deadlines.',
    stack: ['Python', 'FastAPI', 'React', 'Playwright', 'ChromaDB', 'Ollama'],
    visual: 'dsu', accent: '#81e6dc', status: 'In progress',
  },
  {
    number: '02', title: 'SICAS', category: 'AGENTIC AI', type: 'ai',
    description: 'Can a coding agent learn from failed attempts without breaking what already works? SICAS proposes changes to its coding strategy, tests them in a sandbox and checks for regressions and test tampering before accepting an update.',
    stack: ['Python', 'Docker', 'Ollama', 'LLM evaluation'],
    link: 'https://github.com/revanthrajnunna/Self-Improving-Agentic-Coding-System-with-a-Verified-Sandbox',
    visual: 'sicas', accent: '#ffc680',
  },
  {
    number: '03', title: 'AI Interview Assistant', category: 'AI / FULL-STACK', type: 'ai',
    description: 'An AI-powered interview preparation platform designed to make practice more personal, structured and actionable.',
    stack: ['Python', 'FastAPI', 'React', 'OpenAI API'],
    link: 'https://github.com/revanthrajnunna/Mock-interview-platform',
    visual: 'interview', accent: '#c7ff5e',
  },
  {
    number: '04', title: 'Lecture Notes Generator', category: 'GENERATIVE AI', type: 'ai',
    description: 'Transforms lecture recordings and visual content into organized, easy-to-revise notes using transcription and OCR.',
    stack: ['Python', 'Whisper', 'OpenCV', 'Tesseract OCR'],
    link: 'https://github.com/revanthrajnunna/lecturenotes',
    visual: 'notes', accent: '#a78bfa',
  },
  {
    number: '05', title: 'Sales Analytics', category: 'DATA / BI', type: 'data',
    description: 'A business intelligence dashboard for exploring sales performance, revenue trends and regional insights.',
    stack: ['Power BI', 'SQL', 'Excel', 'Python'],
    link: 'https://github.com/revanthrajnunna',
    visual: 'analytics', accent: '#ff9b71',
  },
];

export const skills = [
  { group: 'LANGUAGES', items: ['Python', 'SQL', 'C', 'Java', 'JavaScript'] },
  { group: 'AI & DATA', items: ['Machine Learning', 'EDA', 'Feature Engineering', 'Pandas', 'NumPy', 'Scikit-learn', 'Statistics'] },
  { group: 'BUILD', items: ['React', 'FastAPI', 'Flask', 'HTML', 'CSS', 'REST APIs'] },
  { group: 'TOOLS', items: ['Git & GitHub', 'Power BI', 'Tableau', 'Jupyter', 'VS Code', 'Docker'] },
];
