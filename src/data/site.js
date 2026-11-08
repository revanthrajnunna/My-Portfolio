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
    number: '01', title: 'AI Interview Assistant', category: 'AI / FULL-STACK', type: 'ai',
    description: 'An AI-powered interview preparation platform designed to make practice more personal, structured and actionable.',
    stack: ['Python', 'FastAPI', 'React', 'OpenAI API'],
    link: 'https://github.com/revanthrajnunna/Mock-interview-platform',
    visual: 'interview', accent: '#c7ff5e',
  },
  {
    number: '02', title: 'Lecture Notes Generator', category: 'GENERATIVE AI', type: 'ai',
    description: 'Transforms lecture recordings and visual content into organized, easy-to-revise notes using transcription and OCR.',
    stack: ['Python', 'Whisper', 'OpenCV', 'Tesseract OCR'],
    link: 'https://github.com/revanthrajnunna/lecturenotes',
    visual: 'notes', accent: '#a78bfa',
  },
  {
    number: '03', title: 'Sales Analytics', category: 'DATA / BI', type: 'data',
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
