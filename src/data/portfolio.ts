import type { ExperienceItem, Profile, ProjectItem, SkillCategory } from '../types/portfolio'

const configuredGithubUrl = 'https://github.com/PrabeersarkarGitHub2001'

export const profile: Profile = {
  name: 'Prabeer Sarkar',
  initials: 'PS',
  role: 'Full-Stack Developer | React.js | Node.js | TypeScript | GenAI & LLM Applications',
  location: 'Hyderabad, India (open to relocation)',
  email: 'prabeersarkar098@gmail.com',
  phone: '+91 6303161925',
  phoneHref: 'tel:+916303161925',
  linkedinUrl: 'https://www.linkedin.com/in/prabeer-sarkar-705b56240/',
  githubUrl: configuredGithubUrl,
  experienceLabel: '2.7 years',
  focusLabel: 'React.js, Node.js, TypeScript, and AI-powered interfaces',
}

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
] as const

export type SectionId = (typeof navItems)[number]['id']

export const heroContent = {
  eyebrow: 'Full-Stack Developer · Hyderabad, India · Open to relocation',
  greeting: "Hi, I'm Prabeer Sarkar",
  headline:
    'Full-Stack Developer building responsive web applications and AI-powered digital experiences.',
  intro:
    'I build responsive interfaces with React.js and TypeScript, and connect them to Node.js, Express.js, and PostgreSQL through REST APIs. My recent work includes LLM- and RAG-powered conversational booking experiences.',
}

export const aboutParagraphs = [
  'I am a full-stack developer based in Hyderabad, with 2.7 years of experience and open to relocation. I build responsive React interfaces and backend services, including REST APIs with Node.js, Express.js, and PostgreSQL.',
  'At FastCollab System I am building an AI-powered conversational interface for business travel and expense management (since September 2025). The work includes reusable responsive components, chat-based booking flows, and integration with AI orchestration APIs and backend REST services for inventory, pricing, and booking confirmations.',
  'I collaborate with backend developers on API integration, validation, and error handling. I also take part in Agile delivery, including code reviews and releases, with attention to performance and maintainable UI code.',
  'Before FastCollab, I developed full-stack web applications at GenAmplify Solutions Hub using React.js, Node.js, Express.js, and PostgreSQL, and built Credentialing Streamline across GenAmplify and a freelance engagement. I also build AI-assisted products like Cleao AI (cleoai.io) and freelance apps such as Creators.app.',
]

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    icon: 'frontend',
    skills: ['React.js', 'JavaScript', 'TypeScript', 'HTML5 and CSS3', 'Tailwind CSS', 'Material UI', 'Responsive Design'],
  },
  {
    id: 'backend',
    title: 'Backend',
    icon: 'backend',
    skills: ['Node.js', 'Express.js', 'REST API Design', 'JWT Authentication', 'Core Java', 'Spring Boot (working knowledge)'],
  },
  {
    id: 'database',
    title: 'Database',
    icon: 'database',
    skills: ['PostgreSQL', 'pgvector', 'Sequelize ORM', 'MongoDB (working knowledge)'],
  },
  {
    id: 'ai',
    title: 'AI and GenAI',
    icon: 'ai',
    skills: [
      'LLMs',
      'Retrieval-Augmented Generation (RAG)',
      'Vector Embeddings',
      'Semantic Search',
      'Prompt Engineering',
      'AI Orchestration APIs',
      'Conversational UI',
    ],
  },
  {
    id: 'ai-tools',
    title: 'AI development tools',
    icon: 'aiTools',
    skills: ['Claude', 'Cursor', 'OpenAI Codex'],
  },
  {
    id: 'cloud',
    title: 'Cloud',
    icon: 'cloud',
    skills: ['AWS Lambda', 'Amazon S3', 'API Gateway', 'CloudWatch'],
  },
  {
    id: 'tools',
    title: 'Tools and practices',
    icon: 'tools',
    skills: ['Git', 'Postman', 'Figma', 'Jira', 'Agile/Scrum'],
  },
]

export const experience: ExperienceItem[] = [
  {
    id: 'fastcollab',
    role: 'Software Engineer',
    company: 'FastCollab System',
    location: 'Hyderabad, India',
    dates: 'June 2025 – Present',
    highlights: [
      'Built an AI-powered conversational booking interface in React.js for a business travel and expense management platform, reducing flight-booking steps by 40%.',
      'Developed responsive, reusable frontend components for web and mobile and worked with the backend team on API integration, data validation, and error handling.',
      'Optimized UI performance, improving page load time and responsiveness.',
    ],
  },
  {
    id: 'genamplify',
    role: 'Software Engineer',
    company: 'GenAmplify Solutions Hub',
    location: 'Hyderabad, India',
    dates: 'December 2023 – December 2024',
    highlights: [
      'Developed and maintained full-stack web applications using React.js, Node.js, Express.js, and PostgreSQL.',
      'Designed and implemented REST APIs for frontend–backend communication and built responsive UI screens that improved user experience across devices.',
      'Worked in Agile/Scrum processes, including sprint planning, code reviews, and releases.',
    ],
  },
]

export const projects: ProjectItem[] = [
  {
    id: 'fastcollab-ai',
    title: 'FastCollab AI — Conversational Travel & Expense Booking',
    dates: 'Sep 2025 – Present',
    description:
      'An AI-powered business travel and expense management platform where employees book flights, raise travel requests, and manage travel expenses through an LLM- and RAG-powered chat assistant.',
    technologies: [
      'React.js',
      'JavaScript',
      'Node.js',
      'REST APIs',
      'AI Orchestration APIs',
      'LLMs',
      'RAG',
      'Conversational UI',
    ],
    highlights: [
      'Implemented multi-step conversational flows for source, destination, date, and class selection.',
      'Integrated the frontend with AI orchestration APIs and backend REST services for flight inventory, pricing, and booking confirmations.',
      'Built responsive, reusable chat components for web and mobile, reducing flight-booking steps by 40%.',
    ],
    visual: 'travel',
  },
  {
    id: 'cleao-ai',
    title: 'Cleao AI — Jira-Style Project Management Application',
    dates: 'Jun 2025 – Jul 2026',
    liveUrl: 'https://cleoai.io/login',
    liveLabel: 'cleoai.io',
    description:
      'A Jira-style project and issue-tracking application with AI features that understand a project’s code and issues, built end-to-end with React.js and Node.js.',
    technologies: [
      'React.js',
      'Node.js',
      'PostgreSQL (pgvector)',
      'LLMs',
      'RAG',
      'GitHub Integration',
      'Claude',
      'Cursor',
      'Codex',
    ],
    highlights: [
      'Built the UI in React.js and implemented server-side application logic in Node.js.',
      'Added AI features using LLMs and RAG, with embeddings stored in PostgreSQL pgvector for semantic search.',
      'Integrated GitHub so the assistant can understand a project’s code and issues and suggest fixes, using Claude, Cursor, and Codex for AI-assisted development and debugging.',
    ],
    visual: 'board',
  },
  {
    id: 'credentialing-streamline',
    title: 'Credentialing Streamline — Healthcare Provider Credentialing Platform',
    subtitle: 'GenAmplify Solutions Hub + Freelance',
    dates: 'Mar 2024 – Apr 2025',
    description:
      'A web platform designed to streamline healthcare provider credentialing workflows in the US healthcare industry.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'REST APIs', 'Figma'],
    highlights: [
      'Designed screens in Figma, implemented responsive UI in React.js, and built Node.js/Express.js REST APIs.',
      'Improved UI performance and process efficiency for healthcare provider credentialing.',
    ],
    visual: 'health',
  },
  {
    id: 'creators-app',
    title: 'Creators.app — Creator Profile Platform',
    subtitle: 'Freelance',
    liveUrl: 'https://creators-app-assignment-ecru.vercel.app/profile',
    liveLabel: 'creators-app-assignment-ecru.vercel.app/profile',
    description:
      'A responsive creator profile experience where creators complete their public profile and preview how fans will see them.',
    technologies: ['React.js', 'TypeScript', 'Vite'],
    highlights: [
      'Built the profile setup flow and fan-facing profile preview.',
      'Implemented responsive layouts with React.js and TypeScript.',
    ],
    visual: 'profile',
  },
]
