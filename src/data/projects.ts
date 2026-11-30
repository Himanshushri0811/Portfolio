// ============================================================
// PROJECTS DATA
// Update this file to manage all project entries
// ============================================================

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  problem: string;
  contribution: string;
  tags: string[];
  tech: string[];
  status: 'live' | 'in-development' | 'completed' | 'prototype';
  featured: boolean;
  year: string;
  github?: string;   // TODO: Add real GitHub links
  demo?: string;     // TODO: Add real demo links
  caseStudy?: string;
  image?: string;    // TODO: Add real screenshot paths e.g. '/projects/fitmitra.png'
  accentColor?: string;
}

export const projects: Project[] = [
  {
    id: 'fitmitra',
    name: 'FitMitra / Fitty AI',
    tagline: 'Your AI-powered fitness companion',
    description: 'An intelligent fitness platform that provides personalized workout plans, nutrition guidance, and progress tracking through AI-driven insights.',
    problem: 'Generic fitness apps offer one-size-fits-all plans that fail to adapt to individual progress, goals, or constraints.',
    contribution: 'Designed the product architecture, built the AI recommendation engine, and developed the full-stack application.',
    tags: ['AI', 'Health Tech', 'SaaS'],
    tech: ['React', 'Django', 'TypeScript', 'AI/LLM APIs', 'MongoDB'],
    status: 'in-development',
    featured: true,
    year: '2024',
    github: '', // TODO: Add GitHub link
    demo: '',   // TODO: Add demo link
    image: '',  // TODO: Add screenshot
    accentColor: '#22c55e',
  },
  {
    id: 'leo',
    name: 'LEO — AI Voice Assistant',
    tagline: 'Intelligent voice AI for global project assistance',
    description: 'LEO is an AI-powered voice assistant designed to handle complex queries, provide contextual responses, and streamline information retrieval through natural language voice interaction.',
    problem: 'Teams and users need fast, hands-free access to information and assistance without navigating complex interfaces.',
    contribution: 'Architected the voice processing pipeline, integrated LLM capabilities, and built the conversational flow engine.',
    tags: ['Voice AI', 'LLM', 'Assistants'],
    tech: ['Python', 'FastAPI', 'Voice AI', 'LLM APIs', 'WebSockets'],
    status: 'completed',
    featured: true,
    year: '2024',
    github: '', // TODO: Add GitHub link
    demo: '',   // TODO: Add demo link
    image: '',  // TODO: Add screenshot
    accentColor: '#6366f1',
  },
  {
    id: 'aarohi',
    name: 'Aarohi — AI Recruiter',
    tagline: 'Autonomous AI-powered recruitment assistant',
    description: 'Aarohi automates the recruitment pipeline — from candidate screening to interview scheduling — using conversational AI to evaluate candidates and streamline hiring workflows.',
    problem: 'Early-stage recruitment is time-consuming and inconsistent. AI can handle initial screening at scale without compromising quality.',
    contribution: 'Designed the conversational AI flow, built the candidate evaluation pipeline, and developed the recruiter dashboard.',
    tags: ['AI', 'HR Tech', 'Automation'],
    tech: ['React', 'Python', 'FastAPI', 'LLM APIs', 'PostgreSQL'],
    status: 'in-development',
    featured: true,
    year: '2024',
    github: '', // TODO: Add GitHub link
    demo: '',   // TODO: Add demo link
    image: '',  // TODO: Add screenshot
    accentColor: '#f59e0b',
  },
  {
    id: 'learnova',
    name: 'Learnova',
    tagline: 'SaaS platform for tuition management',
    description: 'A comprehensive SaaS platform for tuition centers — handling student enrollments, attendance, fee management, batch scheduling, and progress reporting.',
    problem: 'Tuition centers rely on paper-based systems or generic tools that are not built for educational operations at scale.',
    contribution: 'Designed and built the entire platform — database schema, REST APIs, frontend dashboard, and payment flow.',
    tags: ['SaaS', 'EdTech', 'Full Stack'],
    tech: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    status: 'in-development',
    featured: true,
    year: '2024',
    github: '', // TODO: Add GitHub link
    demo: '',   // TODO: Add demo link
    image: '',  // TODO: Add screenshot
    accentColor: '#3b82f6',
  },
  {
    id: 'supportpulse',
    name: 'SupportPulse',
    tagline: 'CRM and ticket management system',
    description: 'A lightweight but powerful CRM and customer support ticketing platform, enabling teams to manage customer interactions, track issues, and measure resolution performance.',
    problem: 'Small teams need a simple, affordable alternative to complex CRM tools without sacrificing essential capabilities.',
    contribution: 'Architected the full application, designed the ticket management flow, and built the reporting dashboard.',
    tags: ['SaaS', 'CRM', 'Full Stack'],
    tech: ['React', 'Node.js', 'MongoDB', 'Express', 'TypeScript'],
    status: 'completed',
    featured: false,
    year: '2024',
    github: '', // TODO: Add GitHub link
    demo: '',   // TODO: Add demo link
    image: '',  // TODO: Add screenshot
    accentColor: '#ec4899',
  },
  {
    id: 'instant-mechanic',
    name: 'Instant Mechanic Dashboard',
    tagline: 'On-demand mechanic service platform',
    description: 'A service platform connecting vehicle owners with nearby mechanics, featuring real-time booking, service tracking, and mechanic management dashboards.',
    problem: 'Vehicle breakdowns are stressful. Getting fast, reliable mechanic assistance should be as simple as ordering food.',
    contribution: 'Built the booking system, mechanic dashboard, and real-time status tracking.',
    tags: ['Marketplace', 'Full Stack', 'Dashboard'],
    tech: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
    status: 'completed',
    featured: false,
    year: '2023',
    github: '', // TODO: Add GitHub link
    demo: '',   // TODO: Add demo link
    image: '',  // TODO: Add screenshot
    accentColor: '#f97316',
  },
  {
    id: 'chikitsaai',
    name: 'ChikitsaAI',
    tagline: 'AI-powered medical information assistant',
    description: 'An AI assistant that helps users understand medical information, symptoms, and health queries in plain language, making medical knowledge more accessible.',
    problem: 'Medical information is scattered, complex, and hard to interpret for non-professionals. AI can bridge this gap responsibly.',
    contribution: 'Built the AI query pipeline, response formatting system, and the user interface.',
    tags: ['AI', 'Health Tech', 'LLM'],
    tech: ['Python', 'FastAPI', 'LLM APIs', 'React'],
    status: 'prototype',
    featured: false,
    year: '2024',
    github: '', // TODO: Add GitHub link
    demo: '',   // TODO: Add demo link
    image: '',  // TODO: Add screenshot
    accentColor: '#14b8a6',
  },
  {
    id: 'shramsetu',
    name: 'ShramSetu',
    tagline: 'Platform connecting daily wage workers to employers',
    description: 'A platform that bridges the gap between daily wage workers and employers, enabling fast job matching, skill verification, and transparent hiring.',
    problem: 'Informal workers lack access to consistent opportunities. Employers lack a trusted way to hire reliable short-term labor.',
    contribution: 'Designed the matching algorithm, built worker profiles, and developed the employer dashboard.',
    tags: ['Social Impact', 'Marketplace', 'Full Stack'],
    tech: ['React', 'Node.js', 'MongoDB', 'Express'],
    status: 'prototype',
    featured: false,
    year: '2024',
    github: '', // TODO: Add GitHub link
    demo: '',   // TODO: Add demo link
    image: '',  // TODO: Add screenshot
    accentColor: '#84cc16',
  },
  {
    id: 'nogenai',
    name: 'NogenAI',
    tagline: 'AI content and generation platform',
    description: 'An AI-powered platform for generating high-quality content, images, and creative outputs — built for creators, marketers, and developers.',
    problem: 'Content creation is time-intensive. AI can accelerate the creative process while maintaining quality.',
    contribution: 'Built the generation pipelines, API integrations, and the creator-facing dashboard.',
    tags: ['AI', 'Generative AI', 'SaaS'],
    tech: ['React', 'TypeScript', 'AI APIs', 'Node.js'],
    status: 'in-development',
    featured: false,
    year: '2024',
    github: '', // TODO: Add GitHub link
    demo: '',   // TODO: Add demo link
    image: '',  // TODO: Add screenshot
    accentColor: '#a855f7',
  },
  {
    id: 'newsdetector',
    name: 'NewsDetector',
    tagline: 'AI-powered fake news detection',
    description: 'A machine learning system that analyzes news articles and classifies them as credible or potentially misleading, helping users identify misinformation.',
    problem: 'Fake news spreads faster than fact-checking. An AI-powered tool can help people quickly assess news credibility.',
    contribution: 'Trained the classification model, built the analysis API, and developed the browser-friendly interface.',
    tags: ['AI/ML', 'NLP', 'Social Impact'],
    tech: ['Python', 'scikit-learn', 'FastAPI', 'React', 'NLP'],
    status: 'completed',
    featured: false,
    year: '2023',
    github: '', // TODO: Add GitHub link
    demo: '',   // TODO: Add demo link
    image: '',  // TODO: Add screenshot
    accentColor: '#ef4444',
  },
];

export const featuredProjects = projects.filter(p => p.featured);
export const otherProjects = projects.filter(p => !p.featured);
