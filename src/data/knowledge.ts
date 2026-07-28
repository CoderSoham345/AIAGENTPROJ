import { Project, SkillCategory, ExperienceItem } from '../types';

export const PORTFOLIO_INFO = {
  name: 'Soham Gonbhare',
  role: 'Electronics & Computer Science Engineering Student | AI Builder',
  tagline: 'An AI-powered assistant that knows my projects, skills, experience, resume and can answer questions instantly.',
  about: `I am Soham Gonbhare, an Electronics and Computer Science Engineering student passionate about Artificial Intelligence, Machine Learning, Python, React, FastAPI, and OpenAI Agents SDK. I focus on building real-world AI products that solve practical problems with high-impact software design.`,
  contact: {
    email: 'sohamgonbhare13@gmail.com',
    github: 'https://github.com/CoderSoham345',
    linkedin: 'https://linkedin.com/in/soham-gonbhare',
    location: 'India',
  },
  resume: {
    education: 'B.E. Electronics and Computer Science Engineering',
    skills: ['Python', 'React', 'FastAPI', 'OpenAI Agents SDK', 'Machine Learning', 'Tailwind CSS'],
    projects: ['RailGuard AI', 'BrandGuard AI', 'Weather App'],
  },
};

export const PROJECTS_DATA: Project[] = [
  {
    id: 'railguard-ai',
    name: 'RailGuard AI',
    tagline: 'AI-powered railway safety inspection assistant',
    description: 'Autonomous safety inspection platform leveraging artificial intelligence for track hazard detection and automated risk reporting.',
    features: [
      'Automatic hazard detection across railway track infrastructure',
      'Instant AI-generated inspection reports and safety risk scoring',
      'Automated risk assessments with actionable maintenance advice',
      'Real-time image classification and track anomaly visualizer',
    ],
    tags: ['AI Inspection', 'Python', 'FastAPI', 'Computer Vision', 'Safety'],
    category: 'AI',
    iconName: 'ShieldAlert',
    githubUrl: 'https://github.com/CoderSoham345/railguard-ai',
    liveDemoUrl: 'https://railguard-ai.demo.app',
    imageBg: 'from-blue-900/40 via-indigo-900/30 to-slate-900',
  },
  {
    id: 'brandguard-ai',
    name: 'BrandGuard AI',
    tagline: 'AI-powered Brand Compliance Validator',
    description: 'Automated brand compliance platform evaluating marketing images and PDF guidelines against brand standards.',
    features: [
      'Upload and inspect official PDF brand guidelines',
      'Upload and analyze marketing campaign imagery',
      'AI-driven brand compliance score with violation highlights',
      'Tailored actionable improvement recommendations',
    ],
    tags: ['Brand Analytics', 'PDF Analysis', 'React', 'FastAPI', 'AI Vision'],
    category: 'AI',
    iconName: 'CheckCircle2',
    githubUrl: 'https://github.com/CoderSoham345/brandguard-ai',
    liveDemoUrl: 'https://brandguard-ai.demo.app',
    imageBg: 'from-sky-900/40 via-slate-900 to-indigo-900/20',
  },
  {
    id: 'weather-app',
    name: 'Weather App',
    tagline: 'Professional weather forecasting application',
    description: 'Feature-rich weather intelligence application with interactive Google Maps integration, city search, and air quality indices.',
    features: [
      'Current real-time weather metrics and temperature trends',
      'Detailed hourly and 7-day extended forecasts',
      'Air Quality Index (AQI) environmental health monitoring',
      'Interactive Google Maps location selector & search',
    ],
    tags: ['Weather API', 'React', 'Google Maps', 'Tailwind', 'JavaScript'],
    category: 'React',
    iconName: 'CloudSun',
    githubUrl: 'https://github.com/CoderSoham345/weather-app',
    liveDemoUrl: 'https://weather-app.demo.app',
    imageBg: 'from-cyan-900/40 via-slate-900 to-blue-950',
  },
];

export const SKILLS_CATEGORIES: SkillCategory[] = [
  {
    category: 'AI & Machine Learning',
    skills: [
      { name: 'OpenAI Agents SDK', level: 92, experience: 'Advanced AI Agent Workflows' },
      { name: 'Machine Learning', level: 85, experience: 'Supervised Learning & Vision' },
      { name: 'Artificial Intelligence', level: 90, experience: 'LLM Function Calling & Prompts' },
      { name: 'Python', level: 95, experience: 'Core Backend & Data Engineering' },
    ],
  },
  {
    category: 'Backend & APIs',
    skills: [
      { name: 'FastAPI', level: 90, experience: 'REST APIs & Async Routers' },
      { name: 'Node.js & Express', level: 88, experience: 'Server Middleware & API Services' },
      { name: 'Supabase', level: 82, experience: 'PostgreSQL & Realtime Auth' },
    ],
  },
  {
    category: 'Frontend & Web',
    skills: [
      { name: 'React 19', level: 92, experience: 'Component Architecture & Custom Hooks' },
      { name: 'Next.js 15', level: 88, experience: 'App Router & Server Actions' },
      { name: 'Tailwind CSS', level: 95, experience: 'Responsive SaaS & Custom Themes' },
      { name: 'TypeScript', level: 90, experience: 'Strict Typing & Interface Design' },
    ],
  },
  {
    category: 'Cloud & Tools',
    skills: [
      { name: 'Git & GitHub', level: 92, experience: 'CI/CD Pipelines & Version Control' },
      { name: 'Docker / Cloud Run', level: 80, experience: 'Containerized Deployment' },
    ],
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: 'exp-1',
    title: 'Bachelor of Engineering in Electronics & Computer Science',
    organization: 'Engineering Institute',
    period: 'Present',
    type: 'education',
    description: 'Focusing on Computer Networks, Embedded Systems, Machine Learning algorithms, Data Structures, and Software Engineering principles.',
    highlights: [
      'High academic standing with focus on AI Systems',
      'Leader in Engineering AI & Coding Projects Club',
    ],
  },
  {
    id: 'exp-2',
    title: 'AI Product Builder - RailGuard AI & BrandGuard AI',
    organization: 'Independent Development',
    period: '2024 - Present',
    type: 'achievement',
    description: 'Designed and deployed multi-modal AI agents using Python, OpenAI Agents SDK, FastAPI, and React for industrial safety and brand governance.',
    highlights: [
      'Integrated LLM function calling and vision capabilities',
      'Engineered production-ready full-stack applications with dark modern SaaS UI',
    ],
  },
  {
    id: 'exp-3',
    title: 'Open Source AI & Web Developer',
    organization: 'GitHub Ecosystem',
    period: '2023 - Present',
    type: 'certification',
    description: 'Building modern web applications, REST API integrations, and contributing open source code across Python and TypeScript.',
    highlights: [
      'Built Weather Intelligence App with Google Maps Platform',
      'Developed custom Portfolio AI Agent with function-declaration tools',
    ],
  },
];

export const QUICK_PROMPTS = [
  'Tell me about Soham Gonbhare',
  'What projects has Soham built?',
  'List Soham\'s technical skills',
  'Summarize Soham\'s resume',
  'How does RailGuard AI work?',
  'Calculate (125 * 4) + 350',
];

