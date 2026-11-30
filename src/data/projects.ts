// ============================================================
// PROJECTS DATA
// Update this file to manage all project entries
// ============================================================

export type ProjectPreviewType =
  | 'fitty-ai'
  | 'fitty-call-agent'
  | 'aarohi'
  | 'learnova'
  | 'supportpulse'
  | 'instant-mechanic';

export interface SubProject {
  id: string;
  name: string;
  tagline: string;
  description: string;
  tech: string[];
  status: 'live' | 'in-development' | 'completed' | 'prototype';
  demo: string;
  github?: string;
  image?: string;
  accentColor: string;
  previewType?: ProjectPreviewType;
}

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
  github?: string;
  demo?: string;
  caseStudy?: string;
  image?: string;
  accentColor?: string;
  previewType?: ProjectPreviewType;
  subProjects?: SubProject[];
}

export const projects: Project[] = [
  {
    id: 'fitmitra',
    name: 'Fitty AI — AI Fitness & Gym Management SaaS',
    tagline: 'AI Fitness & Gym Management Platform',
    description:
      'An AI-powered fitness platform combining personalized workout guidance, diet planning, health tracking, and gym management capabilities.',
    problem:
      'Generic fitness apps offer one-size-fits-all plans that fail to adapt to individual progress, goals, or constraints.',
    contribution:
      'Designed the product architecture, built the AI recommendation engine, and developed the full-stack application.',
    tags: ['AI', 'Health Tech', 'SaaS'],
    tech: ['React', 'TypeScript', 'Django', 'Gemini AI', 'MongoDB'],
    status: 'live',
    featured: true,
    year: '2024',
    github: '',
    demo: 'https://fitty-ai.netlify.app/dashboard',
    image: '/projects/fitty-ai.jpg',
    accentColor: '#22c55e',
    previewType: 'fitty-ai',
    subProjects: [
      {
        id: 'fitty-call-agent',
        name: 'Fitty Call Agent — AI Voice Fitness Assistant',
        tagline: 'Voice Calling Experience (Fitty AI Ecosystem)',
        description:
          'An AI-powered voice calling experience built as part of the Fitty AI ecosystem, enabling conversational fitness assistance through a dedicated calling interface.',
        tech: ['AI Voice Agent', 'FastAPI', 'Gemini', 'Deepgram', 'Telephony Integration'],
        status: 'live',
        demo: 'https://fitty-call-agent.netlify.app/',
        github: '',
        image: '/projects/fitty-call-agent.jpg',
        accentColor: '#10b981',
        previewType: 'fitty-call-agent',
      },
    ],
  },
  {
    id: 'aarohi',
    name: 'Aarohi Recruiter — AI Recruitment Platform',
    tagline: 'Autonomous AI-powered recruitment assistant',
    description:
      'An AI-powered recruitment platform designed to streamline hiring workflows, candidate management, resume processing, and interview operations.',
    problem:
      'Early-stage recruitment is time-consuming and inconsistent. AI can handle initial screening at scale without compromising quality.',
    contribution:
      'Designed the conversational AI flow, built the candidate evaluation pipeline, and developed the recruiter dashboard.',
    tags: ['AI', 'HR Tech', 'Automation'],
    tech: ['React', 'TypeScript', 'Express', 'Prisma', 'PostgreSQL'],
    status: 'live',
    featured: true,
    year: '2024',
    github: '',
    demo: 'https://aarohi-recruiter-camd.vercel.app/',
    image: '/projects/aarohi-recruiter.svg',
    accentColor: '#f59e0b',
    previewType: 'aarohi',
  },
  {
    id: 'learnova',
    name: 'Learnova — Tuition Management & EdTech SaaS',
    tagline: 'SaaS platform for tuition management',
    description:
      'A tuition management platform focused on personalized learning, student progress tracking, homework monitoring, regular tests, and parent updates.',
    problem:
      'Tuition centers rely on paper-based systems or generic tools that are not built for educational operations at scale.',
    contribution:
      'Designed and built the entire platform — database schema, REST APIs, frontend dashboard, and parent/student workflows.',
    tags: ['SaaS', 'EdTech', 'Full Stack'],
    tech: ['React', 'TypeScript', 'Express', 'MongoDB', 'Tailwind CSS'],
    status: 'live',
    featured: true,
    year: '2024',
    github: '',
    demo: 'https://learnova-edai.netlify.app/',
    image: '/projects/learnova.jpg',
    accentColor: '#3b82f6',
    previewType: 'learnova',
  },
  {
    id: 'supportpulse',
    name: 'SupportPulse — Customer Support & Ticket Management',
    tagline: 'CRM and ticket management system',
    description:
      'A customer support platform designed to organize support tickets, manage customer issues, and provide a structured support workflow.',
    problem:
      'Small teams need a simple, affordable alternative to complex CRM tools without sacrificing essential capabilities.',
    contribution:
      'Architected the full application, designed the ticket management flow, and built the reporting dashboard.',
    tags: ['SaaS', 'CRM', 'Full Stack'],
    tech: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    status: 'live',
    featured: true,
    year: '2024',
    github: '',
    demo: 'https://support-pulse-frontend.vercel.app/',
    image: '/projects/supportpulse.jpg',
    accentColor: '#ec4899',
    previewType: 'supportpulse',
  },
  {
    id: 'instant-mechanic',
    name: 'Instant Mechanic — On-Demand Vehicle Service',
    tagline: 'On-demand mechanic service platform',
    description:
      'A digital vehicle-service platform designed to help users access mechanic services, maintenance assistance, and convenient vehicle repair booking.',
    problem:
      'Vehicle breakdowns are stressful. Getting fast, reliable mechanic assistance should be as simple as ordering food.',
    contribution:
      'Built the booking system, mechanic dashboard, and real-time status tracking.',
    tags: ['Marketplace', 'Full Stack', 'Dashboard'],
    tech: ['React', 'JavaScript', 'Node.js', 'MongoDB'],
    status: 'live',
    featured: true,
    year: '2024',
    github: '',
    demo: 'https://instant-mechanic-46bqgfakr-code-x-52b5.vercel.app/',
    image: '/projects/instant-mechanic.svg',
    accentColor: '#f97316',
    previewType: 'instant-mechanic',
  },
  {
    id: 'leo',
    name: 'LEO — AI Voice Assistant',
    tagline: 'Intelligent voice AI for global project assistance',
    description:
      'LEO is an AI-powered voice assistant designed to handle complex queries, provide contextual responses, and streamline information retrieval through natural language voice interaction.',
    problem:
      'Teams and users need fast, hands-free access to information and assistance without navigating complex interfaces.',
    contribution:
      'Architected the voice processing pipeline, integrated LLM capabilities, and built the conversational flow engine.',
    tags: ['Voice AI', 'LLM', 'Assistants'],
    tech: ['Python', 'FastAPI', 'Voice AI', 'LLM APIs', 'WebSockets'],
    status: 'completed',
    featured: false,
    year: '2024',
    github: '',
    demo: '',
    image: '',
    accentColor: '#6366f1',
  },
  {
    id: 'chikitsaai',
    name: 'ChikitsaAI',
    tagline: 'AI-powered medical information assistant',
    description:
      'An AI assistant that helps users understand medical information, symptoms, and health queries in plain language, making medical knowledge more accessible.',
    problem:
      'Medical information is scattered, complex, and hard to interpret for non-professionals. AI can bridge this gap responsibly.',
    contribution:
      'Built the AI query pipeline, response formatting system, and the user interface.',
    tags: ['AI', 'Health Tech', 'LLM'],
    tech: ['Python', 'FastAPI', 'LLM APIs', 'React'],
    status: 'prototype',
    featured: false,
    year: '2024',
    github: '',
    demo: '',
    image: '',
    accentColor: '#14b8a6',
  },
  {
    id: 'shramsetu',
    name: 'ShramSetu',
    tagline: 'Platform connecting daily wage workers to employers',
    description:
      'A platform that bridges the gap between daily wage workers and employers, enabling fast job matching, skill verification, and transparent hiring.',
    problem:
      'Informal workers lack access to consistent opportunities. Employers lack a trusted way to hire reliable short-term labor.',
    contribution:
      'Designed the matching algorithm, built worker profiles, and developed the employer dashboard.',
    tags: ['Social Impact', 'Marketplace', 'Full Stack'],
    tech: ['React', 'Node.js', 'MongoDB', 'Express'],
    status: 'prototype',
    featured: false,
    year: '2024',
    github: '',
    demo: '',
    image: '',
    accentColor: '#84cc16',
  },
  {
    id: 'nogenai',
    name: 'NogenAI',
    tagline: 'AI content and generation platform',
    description:
      'An AI-powered platform for generating high-quality content, images, and creative outputs — built for creators, marketers, and developers.',
    problem:
      'Content creation is time-intensive. AI can accelerate the creative process while maintaining quality.',
    contribution:
      'Built the generation pipelines, API integrations, and the creator-facing dashboard.',
    tags: ['AI', 'Generative AI', 'SaaS'],
    tech: ['React', 'TypeScript', 'AI APIs', 'Node.js'],
    status: 'in-development',
    featured: false,
    year: '2024',
    github: '',
    demo: '',
    image: '',
    accentColor: '#a855f7',
  },
  {
    id: 'newsdetector',
    name: 'NewsDetector',
    tagline: 'AI-powered fake news detection',
    description:
      'A machine learning system that analyzes news articles and classifies them as credible or potentially misleading, helping users identify misinformation.',
    problem:
      'Fake news spreads faster than fact-checking. An AI-powered tool can help people quickly assess news credibility.',
    contribution:
      'Trained the classification model, built the analysis API, and developed the browser-friendly interface.',
    tags: ['AI/ML', 'NLP', 'Social Impact'],
    tech: ['Python', 'scikit-learn', 'FastAPI', 'React', 'NLP'],
    status: 'completed',
    featured: false,
    year: '2023',
    github: '',
    demo: '',
    image: '',
    accentColor: '#ef4444',
  },
];

export const featuredProjects = projects.filter(p => p.featured);
export const otherProjects = projects.filter(p => !p.featured);
