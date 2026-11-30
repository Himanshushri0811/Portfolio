// ============================================================
// CENTRAL PROFILE CONFIGURATION
// Update this file to change all portfolio content
// ============================================================

export const profile = {
  name: 'Himanshu Shrivastava',
  nameShort: 'Himanshu',
  initials: 'HS',
  headline: 'Ideas deserve intelligent software.',
  subheadline: 'I engineer AI-powered products, full-stack platforms, and scalable digital experiences — turning ambitious ideas into tools that actually work.',
  roles: ['AI Engineer', 'Full Stack Developer', 'SaaS Product Builder', 'AI Product Developer'],
  bio: [
    "I'm a BCA student and self-taught developer with a deep focus on AI engineering and full-stack product development. I build software that solves real problems — whether that's an AI voice assistant, a SaaS platform, or a production-ready web application.",
    "My approach is straightforward: understand the problem thoroughly, then build the simplest, most robust solution. I care about the quality of what I ship — clean architecture, thoughtful UX, and AI capabilities that genuinely add value.",
    "I'm drawn to projects at the intersection of AI and product development. I enjoy the entire lifecycle — from initial architecture to shipping something real that people can use.",
  ],
  currentFocus: 'Building AI-native products and deepening my expertise in LLM application development.',
  location: 'India',
  availableForWork: true,

  // ---- LINKS — replace with real URLs ----
  email: 'hshrivastava1108@gmail.com',         // TODO: Replace with your real email
  github: 'https://github.com/Himanshushri0811', // TODO: Replace with your GitHub URL
  linkedin: 'https://www.linkedin.com/in/himanshu-shrivastava-dev/', // TODO: Replace with your LinkedIn URL
  twitter: '',                               // Optional: add your Twitter/X URL
  resume: '/Himanshu-Shrivastava-Resume.pdf',                     // TODO: Place your resume PDF in /public/resume.pdf
  photo: '/profile.jpg', // Professional photo
};

export type Profile = typeof profile;
