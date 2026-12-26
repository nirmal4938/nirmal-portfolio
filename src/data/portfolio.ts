export const navigationItems = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'experience' },
  { label: 'Projects', id: 'projects' },
  { label: 'Vision', id: 'vision' },
  { label: 'Contact', id: 'contact' },
] as const

export type ExperienceEntry = {
  employer: string
  period: string
  designation: string
  areas: readonly string[]
  description: string
}

export type SkillCategory = {
  name: string
  skills: readonly string[]
}

export const experienceEntries: readonly ExperienceEntry[] = [
  {
    employer: 'PragmaApps',
    period: 'February 2022 – September 2022',
    designation: 'Software Engineer',
    areas: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'Privacy-focused application development'],
    description: 'Worked across application development in a privacy-focused software context.',
  },
  {
    employer: 'Code Buster',
    period: 'September 2022 – December 2023',
    designation: 'Software Engineer',
    areas: ['MERN stack', 'ERP application development', 'Frontend and backend integration', 'Business workflow development'],
    description: 'Contributed to ERP application and business workflow development across the MERN stack.',
  },
  {
    employer: 'Qpaix',
    period: 'January 2024 – February 2025',
    designation: 'Software Engineer',
    areas: ['MERN stack', 'SCADA applications', 'Solar monitoring', 'Water-pump monitoring', 'IoT integration', 'AI-related application exposure'],
    description: 'Worked on monitoring applications spanning solar, water-pump and IoT-oriented workflows.',
  },
  {
    employer: 'KayJayGlobal Solutions',
    period: 'March 2025 – January 2026',
    designation: 'Software Engineer',
    areas: ['HRMS application development', 'React', 'Node.js', 'TypeScript', 'Enterprise workflows', 'Frontend and backend development'],
    description: 'Built HRMS application capabilities across frontend, backend and enterprise workflows.',
  },
] 

export const engineeringSkillCategories: readonly SkillCategory[] = [
  {
    name: 'Frontend Engineering',
    skills: ['React.js', 'JavaScript', 'TypeScript', 'Material UI', 'PrimeReact', 'Styled Components', 'Formik', 'Yup', 'React-Konva / Konva.js'],
  },
  {
    name: 'Backend Engineering',
    skills: ['Node.js', 'Express.js', 'REST API development', 'GraphQL', 'JWT authentication', 'Role-Based Access Control'],
  },
  {
    name: 'Database Engineering',
    skills: ['MongoDB', 'PostgreSQL', 'MySQL', 'Prisma', 'Sequelize'],
  },
  {
    name: 'Real-time and Integration',
    skills: ['MQTT', 'Mosquitto', 'IoT integration', 'API integration', 'Data-driven interfaces'],
  },
  {
    name: 'Software Engineering Practices',
    skills: ['Component-based architecture', 'API design', 'Database modelling', 'Authentication and authorization', 'Validation and error handling', 'Maintainable code', 'Git version control', 'Debugging and documentation'],
  },
]

export const engineeringPrinciples = [
  'Understand the problem before coding.',
  'Design clear application architecture.',
  'Build reusable and maintainable components.',
  'Keep APIs predictable and secure.',
  'Design databases carefully.',
  'Validate inputs and handle errors.',
  'Consider performance and accessibility.',
  'Test and document important functionality.',
] as const

export type VisionDomain = {
  title: string
  theme: string
  areas: readonly string[]
  considerations: readonly string[]
  icon: 'culture' | 'healthcare' | 'education'
}

export const visionDomains: readonly VisionDomain[] = [
  {
    title: 'Culture & Heritage Technology',
    theme: 'Making cultural knowledge and heritage more accessible through technology.',
    areas: [
      'Digital cultural archives and knowledge platforms',
      'Interactive maps and location-based heritage experiences',
      'Digital storytelling and multimedia experiences',
      'Searchable collections and structured cultural information',
      'Accessible interfaces for discovering local history and traditions',
    ],
    considerations: [
      'Structured information architecture',
      'Search and discovery',
      'Multimedia handling',
      'Localization and multilingual experiences',
      'Accessibility and preservation of context',
    ],
    icon: 'culture',
  },
  {
    title: 'Healthcare Technology',
    theme: 'Exploring software that can make healthcare information and digital workflows easier to access and understand.',
    areas: [
      'Patient-facing information platforms',
      'Healthcare workflow and administrative tools',
      'Appointment and information management',
      'Accessible health information interfaces',
      'Secure data-driven applications',
    ],
    considerations: [
      'Data privacy and security',
      'Role-based access control',
      'Reliable data handling',
      'Accessible user experiences',
      'Responsible handling of sensitive information',
    ],
    icon: 'healthcare',
  },
  {
    title: 'Education Technology',
    theme: 'Exploring technology that can support better learning experiences and access to educational resources.',
    areas: [
      'Learning management and progress-tracking platforms',
      'Interactive learning experiences',
      'Assessment and practice tools',
      'Educational content discovery',
      'Teacher and student workflow applications',
    ],
    considerations: [
      'Responsive and accessible learning interfaces',
      'Progress and content management',
      'Reliable assessment workflows',
      'Scalable application architecture',
      'Clear data visualization',
    ],
    icon: 'education',
  },
]

export const technologyCategories = [
  {
    label: 'Frontend',
    technologies: ['React', 'JavaScript', 'TypeScript', 'Material UI', 'PrimeReact', 'Styled Components'],
  },
  {
    label: 'Backend',
    technologies: ['Node.js', 'Express.js', 'REST APIs', 'GraphQL'],
  },
  {
    label: 'Database',
    technologies: ['MongoDB', 'PostgreSQL', 'MySQL', 'Prisma', 'Sequelize'],
  },
  {
    label: 'Engineering',
    technologies: ['JWT', 'RBAC', 'MQTT', 'Git', 'API integration', 'React-Konva'],
  },
] as const

export const projects = [
  {
    slug: 'mini-invoice-hub',
    name: 'Mini Invoice Hub',
    type: 'Independent project',
    description:
      'A multi-tenant invoice management API built using Node.js, TypeScript, Express, PostgreSQL and Prisma.',
    technologies: ['Node.js', 'TypeScript', 'Express', 'PostgreSQL', 'Prisma'],
    highlights: [
      'Multi-tenant architecture',
      'Customer and invoice management',
      'API-key authentication',
      'Server-side invoice calculations',
      'Validation and webhook workflows',
    ],
  },
  {
    slug: 'hrms-erp',
    name: 'Enterprise HRMS / ERP',
    type: 'Professional work',
    description:
      'Professional experience building enterprise HRMS and ERP applications using React, Node.js, TypeScript and SQL databases.',
    technologies: ['React', 'Node.js', 'TypeScript', 'SQL databases'],
    highlights: [
      'Enterprise workflows',
      'Role-based access control',
      'Employee management',
      'Dashboard interfaces',
      'API and database integration',
    ],
  },
  {
    slug: 'scada-iot',
    name: 'SCADA / IoT Monitoring',
    type: 'Professional work',
    description:
      'Professional experience with monitoring applications involving React, Node.js, MQTT and IoT data workflows.',
    technologies: ['React', 'Node.js', 'MQTT', 'IoT workflows'],
    highlights: [
      'Monitoring dashboards',
      'Device communication concepts',
      'Data-driven interfaces',
      'Operational visibility',
    ],
  },
] as const

