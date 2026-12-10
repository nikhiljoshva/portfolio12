import crunchSpotImage from '../assets/images/project_crunch_spot_1796277103168.jpg';
import internTrackImage from '../assets/images/project_interntrack_1796277103285.jpg';
import leafDiseaseImage from '../assets/images/project_leaf_disease_1796277105262.jpg';

export interface SkillItem {
  id: string;
  name: string;
  category: 'Programming' | 'Frontend' | 'Database' | 'Tools';
  stage: 'Foundational' | 'Core Focus' | 'Building Projects' | 'Daily Toolkit';
  progress: number;
  summary: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  features?: string[];
  image: string;
  accentColor: string;
  githubUrl: string;
  liveUrl: string;
  isPlaceholderLinks: boolean;
}

export interface EducationEntry {
  id: string;
  period: string;
  degree: string;
  department: string;
  institution: string;
  status: string;
  highlights: string[];
}

export const PORTFOLIO_PROFILE = {
  brandLogo: 'NIKHIL JOSHVA T.',
  fullName: 'Nikhil Joshva T',
  shortName: 'Nikhil',
  professionalTitle:
    'Computer Science Engineering Student | Artificial Intelligence and Machine Learning',
  degree: 'Bachelor of Tech (B.Tech.)',
  department: 'Computer Science (AI&ML)',
  college: 'Reva University',
  expectedGraduation: '2029',
  email: 'nikhiljoshva@gmail.com',
  // Replace with your live GitHub profile URL
  githubUrl: 'https://github.com/nikhiljoshva-placeholder',
  githubHandle: 'github.com/nikhiljoshva (Placeholder)',
  // Replace with '/Nikhil_Joshva_T_Resume.pdf' once placed inside /public
  resumePdfUrl: '',
  portraitImage: `${import.meta.env.BASE_URL}assets/aistudio/WhatsApp_Image_2026-12-02_at_11.57.55_PM_66a7d963.jpeg`,
};

export const HERO_ROLES = [
  'Computer Science Student',
  'Aspiring Software Developer',
  'Frontend Developer',
  'Creative Problem Solver',
];

export const HERO_CONTENT = {
  heading: "HEY, I'M NIKHIL.",
  description:
    'Turning ideas into interactive digital experiences through code, creativity and continuous learning.',
};

export const ABOUT_CONTENT = {
  heading: 'A LITTLE ABOUT ME',
  bio: "Hello! I'm Nikhil, a Computer Science Engineering student passionate about technology, programming and building meaningful digital experiences. I enjoy exploring new technologies, developing websites and solving programming challenges. I am continuously improving my technical skills and transforming my ideas into practical projects. My goal is to become a skilled software developer and create innovative solutions that make a difference.",
  journey:
    'Starting from core programming fundamentals in C and Python, I transitioned into crafting interactive interfaces with HTML, CSS, JavaScript, and React—pairing logical problem-solving with visual design.',
  careerGoal:
    'To grow into a versatile software developer who builds reliable, human-centered web applications and intelligent systems that solve everyday challenges.',
  interests: [
    'Web Development',
    'Software Development',
    'Programming',
    'Problem Solving',
    'Learning New Technologies',
    'Building Creative Projects',
  ],
  infoCards: [
    {
      title: 'Computer Science Student',
      detail: 'B.Tech. in Computer Science (AI&ML) at Reva University',
    },
    {
      title: '2029 Graduation',
      detail: 'Building a strong engineering foundation year by year',
    },
    {
      title: 'Project Enthusiast',
      detail: 'Turning real student and everyday ideas into working web apps',
    },
    {
      title: 'Continuous Learner',
      detail: 'Exploring modern frontend architecture, databases, and AI',
    },
  ],
};

export const EDUCATION_TIMELINE: EducationEntry[] = [
  {
    id: 'btech-reva',
    period: '2025 – 2029 (Expected)',
    degree: 'Bachelor of Tech (B.Tech.)',
    department: 'Computer Science (AI&ML)',
    institution: 'Reva University',
    status: 'Currently Pursuing',
    highlights: [
      'Studying core computer science fundamentals, data structures, and programming paradigms.',
      'Specializing in Artificial Intelligence and Machine Learning alongside modern web development.',
      'Applying coursework concepts directly into hands-on full-stack and frontend projects.',
    ],
  },
  {
    id: 'self-driven-dev',
    period: 'Ongoing',
    degree: 'Independent Software & Web Practice',
    department: 'Frontend Engineering · Problem Solving',
    institution: 'Personal Projects & Open Learning',
    status: 'Active Learning Track',
    highlights: [
      'Building interactive web applications with React, JavaScript, HTML, and modern CSS.',
      'Practicing structured programming in C and Python while organizing workflows with Git and GitHub.',
    ],
  },
];

export const TECH_STACK: SkillItem[] = [
  {
    id: 'c',
    name: 'C',
    category: 'Programming',
    stage: 'Foundational',
    progress: 72,
    summary: 'Learning memory concepts, control flow, and structured algorithmic thinking.',
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Programming',
    stage: 'Core Focus',
    progress: 76,
    summary: 'Practicing problem solving, scripting, and foundational AI & ML exploration.',
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'Frontend',
    stage: 'Core Focus',
    progress: 85,
    summary: 'Writing clean semantic markup and accessible document structures.',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'Frontend',
    stage: 'Core Focus',
    progress: 82,
    summary: 'Crafting responsive layouts, Flexbox/Grid systems, and smooth visual transitions.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Frontend',
    stage: 'Building Projects',
    progress: 78,
    summary: 'Implementing interactive DOM behavior, async flows, and dynamic app logic.',
  },
  {
    id: 'react',
    name: 'React',
    category: 'Frontend',
    stage: 'Building Projects',
    progress: 74,
    summary: 'Developing modular component architectures, state hooks, and rich UI motion.',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Database',
    stage: 'Foundational',
    progress: 65,
    summary: 'Learning relational schema design, queries, and structured data persistence.',
  },
  {
    id: 'git',
    name: 'Git',
    category: 'Tools',
    stage: 'Daily Toolkit',
    progress: 74,
    summary: 'Managing version history, feature branches, and clean iterative commits.',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Tools',
    stage: 'Daily Toolkit',
    progress: 76,
    summary: 'Hosting project repositories, tracking updates, and collaborating on code.',
  },
  {
    id: 'vscode',
    name: 'VS Code',
    category: 'Tools',
    stage: 'Daily Toolkit',
    progress: 86,
    summary: 'Primary development environment with linting, debugging, and extensions.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'crunch-spot',
    index: '01',
    title: 'CRUNCH SPOT',
    category: 'Food Ordering Website',
    description:
      'A modern food ordering website designed to provide users with an attractive and user-friendly food browsing and ordering experience.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React'],
    features: [
      'Clean visual food menu browsing',
      'Interactive category filtering and cart flow',
      'Responsive dark-mode layout for desktop and mobile',
    ],
    image: crunchSpotImage,
    accentColor: 'from-violet-500/20 via-purple-500/10 to-transparent',
    githubUrl: '#project-crunch-spot-github',
    liveUrl: '#project-crunch-spot-demo',
    isPlaceholderLinks: true,
  },
  {
    id: 'interntrack',
    index: '02',
    title: 'INTERNTRACK',
    category: 'Internship Finder Platform',
    description:
      'An internship discovery and application tracking platform designed to help students explore internship opportunities, save interesting positions, prepare for interviews and track their application progress.',
    technologies: ['React', 'JavaScript', 'CSS', 'HTML'],
    features: [
      'Internship discovery',
      'Save opportunities',
      'Application tracking',
      'Interview preparation',
      'Student quiz feature',
    ],
    image: internTrackImage,
    accentColor: 'from-sky-500/20 via-violet-500/10 to-transparent',
    githubUrl: '#project-interntrack-github',
    liveUrl: '#project-interntrack-demo',
    isPlaceholderLinks: true,
  },
  {
    id: 'leaf-disease',
    index: '03',
    title: 'Leaf Disease',
    category: 'Leaf Disease Detection',
    description:
      'A leaf and plants detecting which is having disease of plants which will detect.',
    technologies: ['Python', 'HTML', 'CSS', 'JavaScript'],
    features: [
      'Create tasks',
      'Read tasks',
      'Update tasks',
      'Delete tasks',
      'Mark tasks as completed',
    ],
    image: leafDiseaseImage,
    accentColor: 'from-blue-500/20 via-indigo-500/10 to-transparent',
    githubUrl: '#project-leaf-disease-github',
    liveUrl: '#project-leaf-disease-demo',
    isPlaceholderLinks: true,
  },
];

export const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Education', href: '#education', id: 'education' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Resume', href: '#resume', id: 'resume' },
];
