export const PROFILE = {
  name: 'Alex Carter',
  roles: [
    'Computer Science Student',
    'Frontend Developer',
    'React Developer',
    'Problem Solver',
    'Software Engineer',
  ],
  tagline: 'Building bold, fast, and accessible interfaces.',
  email: 'alex.carter.dev@gmail.com',
  github: 'https://github.com/',
  linkedin: 'https://linkedin.com/',
  facebook: 'https://facebook.com/',
  resume: '#',
};

export const ABOUT = {
  intro:
    "I'm a Computer Science & Engineering student obsessed with clean architecture, delightful UX, and the small details that make software feel alive. I turn complex problems into simple, elegant interfaces.",
  goal:
    'My goal is to build developer tools and consumer products used by millions — starting with an internship at a world-class engineering team where I can learn, ship, and grow.',
  stats: [
    { label: 'Projects', value: 24, suffix: '+' },
    { label: 'Technologies', value: 18, suffix: '+' },
    { label: 'Learning', value: 4, suffix: ' yrs' },
    { label: 'Problem Solving', value: 350, suffix: '+' },
  ],
};

export interface Skill {
  name: string;
  level: number;
  icon: string;
}
export interface SkillCategory {
  category: string;
  color: 'accent' | 'accent2' | 'highlight';
  skills: Skill[];
}

export const SKILLS: SkillCategory[] = [
  {
    category: 'Programming',
    color: 'accent',
    skills: [
      { name: 'JavaScript', level: 92, icon: 'SiJavascript' },
      { name: 'TypeScript', level: 88, icon: 'SiTypescript' },
      { name: 'Python', level: 84, icon: 'SiPython' },
      { name: 'C++', level: 78, icon: 'SiCplusplus' },
      { name: 'Java', level: 75, icon: 'SiOpenjdk' },
    ],
  },
  {
    category: 'Frontend',
    color: 'accent2',
    skills: [
      { name: 'React', level: 94, icon: 'SiReact' },
      { name: 'Next.js', level: 85, icon: 'SiNextdotjs' },
      { name: 'Tailwind CSS', level: 90, icon: 'SiTailwindcss' },
      { name: 'Framer Motion', level: 82, icon: 'SiFramer' },
      { name: 'HTML5', level: 96, icon: 'SiHtml5' },
      { name: 'CSS3', level: 90, icon: 'SiCss3' },
    ],
  },
  {
    category: 'Backend',
    color: 'highlight',
    skills: [
      { name: 'Node.js', level: 86, icon: 'SiNodedotjs' },
      { name: 'Express', level: 82, icon: 'SiExpress' },
      { name: 'REST APIs', level: 88, icon: 'SiFastapi' },
      { name: 'GraphQL', level: 72, icon: 'SiGraphql' },
      { name: 'Deno', level: 70, icon: 'SiDeno' },
    ],
  },
  {
    category: 'Database',
    color: 'accent',
    skills: [
      { name: 'PostgreSQL', level: 84, icon: 'SiPostgresql' },
      { name: 'Supabase', level: 88, icon: 'SiSupabase' },
      { name: 'MongoDB', level: 80, icon: 'SiMongodb' },
      { name: 'Firebase', level: 82, icon: 'SiFirebase' },
      { name: 'Redis', level: 68, icon: 'DiRedis' },
    ],
  },
  {
    category: 'Tools',
    color: 'accent2',
    skills: [
      { name: 'Git', level: 92, icon: 'SiGit' },
      { name: 'GitHub', level: 90, icon: 'SiGithub' },
      { name: 'Docker', level: 74, icon: 'SiDocker' },
      { name: 'Figma', level: 80, icon: 'SiFigma' },
      { name: 'Vite', level: 86, icon: 'SiVite' },
      { name: 'Vercel', level: 84, icon: 'SiVercel' },
    ],
  },
];

export interface Project {
  title: string;
  category: 'Frontend' | 'Backend' | 'Full Stack';
  description: string;
  tech: string[];
  image: string;
  github: string;
  demo: string;
}

export const PROJECTS: Project[] = [
  {
    title: 'NeoDash Analytics',
    category: 'Full Stack',
    description:
      'A real-time analytics dashboard with live charts, custom date ranges, and team collaboration. Built with React, Supabase, and WebSockets.',
    tech: ['React', 'TypeScript', 'Supabase', 'Tailwind', 'Recharts'],
    image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=900',
    github: '#',
    demo: '#',
  },
  {
    title: 'DevForge CLI',
    category: 'Backend',
    description:
      'A developer tooling CLI that scaffolds production-ready full-stack apps from templates. Ships with auth, tests, and CI preconfigured.',
    tech: ['Node.js', 'TypeScript', 'Commander', 'Jest'],
    image: 'https://images.pexels.com/photos/1181271/pexels-photo-1181271.jpeg?auto=compress&cs=tinysrgb&w=900',
    github: '#',
    demo: '#',
  },
  {
    title: 'Pixel Portfolio Kit',
    category: 'Frontend',
    description:
      'An open-source, themeable portfolio component kit with Neo-brutalist styling, animations, and a11y baked in. 1.2k+ stars on GitHub.',
    tech: ['React', 'Framer Motion', 'GSAP', 'Tailwind'],
    image: 'https://images.pexels.com/photos/196645/pexels-photo-196645.jpeg?auto=compress&cs=tinysrgb&w=900',
    github: '#',
    demo: '#',
  },
  {
    title: 'StudyStream',
    category: 'Full Stack',
    description:
      'A focus timer + study planner with streaks, spaced-repetition flashcards, and social accountability rooms. Used by 500+ students.',
    tech: ['Next.js', 'PostgreSQL', 'Prisma', 'tRPC'],
    image: 'https://images.pexels.com/photos/256541/pexels-photo-256541.jpeg?auto=compress&cs=tinysrgb&w=900',
    github: '#',
    demo: '#',
  },
  {
    title: 'API Forge',
    category: 'Backend',
    description:
      'A no-code REST API builder. Define schemas visually, get typed endpoints, auth, and OpenAPI docs instantly. Self-hostable.',
    tech: ['Node.js', 'Express', 'PostgreSQL', 'Swagger'],
    image: 'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=900',
    github: '#',
    demo: '#',
  },
  {
    title: 'Aurora UI Lab',
    category: 'Frontend',
    description:
      'A playground for experimental React components — magnetic buttons, tilt cards, scroll-linked animations. Live docs site included.',
    tech: ['React', 'GSAP', 'Lenis', 'Tailwind'],
    image: 'https://images.pexels.com/photos/719833/pexels-photo-719833.jpeg?auto=compress&cs=tinysrgb&w=900',
    github: '#',
    demo: '#',
  },
];

export const EDUCATION = [
  {
    period: '2022 — 2026',
    title: 'B.Tech in Computer Science & Engineering',
    place: 'State Institute of Technology',
    detail:
      'CGPA 8.9 / 10. Coursework in Data Structures, Algorithms, Operating Systems, DBMS, Distributed Systems, and Machine Learning.',
  },
  {
    period: '2020 — 2022',
    title: 'Higher Secondary (PCM + CS)',
    place: 'Central Academy',
    detail: 'Graduated with distinction — 94.2%. Founded the school coding club and led the robotics team.',
  },
  {
    period: '2018 — 2020',
    title: 'Secondary School',
    place: 'Central Academy',
    detail: '96.4%. Started learning Python and built my first web app in Class 9.',
  },
];

export const EXPERIENCE: {
  role: string;
  company: string;
  period: string;
  points: string[];
}[] = [];

export const CERTIFICATIONS = [
  {
    title: 'Meta Front-End Developer',
    issuer: 'Coursera · Meta',
    year: '2024',
    color: 'accent',
    image: '/certs/meta-frontend.png',
  },
  {
    title: 'AWS Cloud Practitioner',
    issuer: 'Amazon Web Services',
    year: '2024',
    color: 'accent2',
    image: '/certs/aws-cloud-practitioner.png',
  },
  {
    title: 'JavaScript Algorithms & DS',
    issuer: 'freeCodeCamp',
    year: '2023',
    color: 'highlight',
    image: '/certs/js-algorithms-ds.png',
  },
  {
    title: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
    year: '2023',
    color: 'accent',
    image: '/certs/responsive-web-design.png',
  },
  {
    title: 'Node.js & Express',
    issuer: 'Coursera',
    year: '2023',
    color: 'accent2',
    image: '/certs/nodejs-express.png',
  },
  {
    title: 'Supabase Developer',
    issuer: 'Supabase',
    year: '2024',
    color: 'highlight',
    image: '/certs/supabase-developer.png',
  },
];
export const ACHIEVEMENTS = [
  { label: 'LeetCode Problems Solved', value: 350, suffix: '+', color: 'accent' },
  { label: 'Hackathon Wins', value: 3, suffix: '', color: 'accent2' },
  { label: 'GitHub Stars', value: 1200, suffix: '+', color: 'highlight' },
  { label: 'Open Source PRs', value: 42, suffix: '', color: 'accent' },
];
