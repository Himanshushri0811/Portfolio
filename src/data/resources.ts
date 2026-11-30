
/* ============================================================
   SKILLS DATA
============================================================ */

export interface SkillCategory {
  name: string;
  icon: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    name: 'Frontend',
    icon: '◈',
    skills: [
      'React',
      'TypeScript',
      'JavaScript',
      'Tailwind CSS',
      'Framer Motion',
      'HTML/CSS',
    ],
  },
  {
    name: 'Backend',
    icon: '◉',
    skills: [
      'Node.js',
      'Express',
      'Python',
      'FastAPI',
      'Django REST Framework',
      'REST APIs',
    ],
  },
  {
    name: 'Database',
    icon: '◫',
    skills: [
      'MongoDB',
      'PostgreSQL',
      'SQL',
      'Mongoose',
      'Prisma',
    ],
  },
  {
    name: 'AI & ML',
    icon: '◎',
    skills: [
      'LLM APIs',
      'Gemini API',
      'OpenAI API',
      'Voice AI',
      'Prompt Engineering',
      'NLP',
      'scikit-learn',
    ],
  },
  {
    name: 'Tools & DevOps',
    icon: '◧',
    skills: [
      'Git',
      'GitHub',
      'Docker',
      'Postman',
      'Netlify',
      'Render',
      'Vite',
    ],
  },
];


/* ============================================================
   RESOURCES DATA
============================================================ */

export interface Resource {
  id: string;
  title: string;
  description: string;
  type: 'PDF' | 'Article' | 'Video' | 'Tool';
  category: string;
  available: boolean;
  downloadUrl?: string;
  previewUrl?: string;
  tags: string[];
  comingSoon?: boolean;
}

export const resources: Resource[] = [
  {
    id: 'web-dev-roadmap',
    title: 'Web Development Roadmap',
    description:
      'A comprehensive roadmap for becoming a modern web developer, from HTML and CSS fundamentals to full-stack development and production-ready systems.',
    type: 'PDF',
    category: 'Development',
    available: true,
    downloadUrl: '/resources/web-development-roadmap.pdf',
    tags: [
      'HTML',
      'CSS',
      'JavaScript',
      'React',
      'Node.js',
      'Full Stack',
    ],
    comingSoon: false,
  },

  {
    id: 'js-roadmap',
    title: 'JavaScript Mastery Roadmap',
    description:
      'A structured guide to mastering JavaScript, covering fundamentals, modern ES6+ features, asynchronous programming, and practical development patterns.',
    type: 'PDF',
    category: 'Development',
    available: true,
    downloadUrl: '/resources/javascript-roadmap.pdf',
    tags: [
      'JavaScript',
      'ES6+',
      'Async',
      'Patterns',
    ],
    comingSoon: false,
  },

  {
    id: 'ai-engineering-roadmap',
    title: 'AI Engineering Roadmap',
    description:
      'A practical roadmap for building AI-powered products using LLMs, APIs, AI agents, and production-ready AI systems.',
    type: 'PDF',
    category: 'AI',
    available: true,
    downloadUrl: '/resources/ai-engineering-roadmap.pdf',
    tags: [
      'AI',
      'LLMs',
      'Python',
      'APIs',
      'Agents',
    ],
    comingSoon: false,
  },

  {
    id: 'react-roadmap',
    title: 'React Ecosystem Roadmap',
    description:
      'A guide to building production-ready React applications, covering TypeScript, state management, routing, testing, and performance optimization.',
    type: 'PDF',
    category: 'Frontend',
    available: true,
    downloadUrl: '/resources/react-roadmap.pdf',
    tags: [
      'React',
      'TypeScript',
      'State Management',
      'Testing',
    ],
    comingSoon: false,
  },

  {
    id: 'full-stack-roadmap',
    title: 'Full Stack Development Roadmap',
    description:
      'A structured learning guide covering frontend development, backend APIs, databases, authentication, deployment, and complete full-stack projects.',
    type: 'PDF',
    category: 'Development',
    available: true,
    downloadUrl: '/resources/full-stack-roadmap.pdf',
    tags: [
      'Frontend',
      'Backend',
      'Database',
      'Deployment',
      'Full Stack',
    ],
    comingSoon: false,
  },

  {
    id: 'developer-interview-preparation',
    title: 'Developer Interview Preparation',
    description:
      'A practical preparation guide covering programming fundamentals, problem-solving, technical interviews, web development concepts, and career preparation.',
    type: 'PDF',
    category: 'Career',
    available: true,
    downloadUrl: '/resources/developer-interview-preparation.pdf',
    tags: [
      'Interviews',
      'DSA',
      'JavaScript',
      'Career',
    ],
    comingSoon: false,
  },
];
