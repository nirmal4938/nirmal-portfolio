export type ProjectCategory = 'Full Stack' | 'Backend' | 'Enterprise' | 'IoT'

export type Project = {
  slug: string
  number: string
  title: string
  category: ProjectCategory
  categories: readonly ProjectCategory[]
  summary: string
  contribution: string
  role: string
  team: string
  technologies: readonly string[]
  availability: string
  evidence: string
  reviewedSource?: { url: string; note: string }
  evidenceClassification?: readonly { feature: string; status: 'Unverified' }[]
  problem: string
  experience: string
  architecture: readonly { label: string; detail: string }[]
  engineeringNotes: readonly { title: string; detail: string }[]
  validation: string
  limitations: readonly string[]
  nextSteps: readonly string[]
}

export const navigation = [
  { number: '01', label: 'Home', to: '/' },
  { number: '02', label: 'About', to: '/about' },
  { number: '03', label: 'Projects', to: '/projects' },
  { number: '04', label: 'Certs', to: '/certifications' },
  { number: '05', label: 'Contact', to: '/contact' },
] as const

export const experience = [
  {
    employer: 'PragmaApps',
    period: 'February 2022 – September 2022',
    title: 'Software Engineer',
    summary: 'Application development in a privacy-focused software context.',
    technologies: ['React', 'Node.js', 'TypeScript', 'PostgreSQL'],
  },
  {
    employer: 'Code Buster',
    period: 'September 2022 – December 2023',
    title: 'Software Engineer',
    summary: 'ERP application and business workflow development across the MERN stack.',
    technologies: ['MERN stack', 'ERP workflows'],
  },
  {
    employer: 'Qpaix',
    period: 'January 2024 – February 2025',
    title: 'Software Engineer',
    summary: 'Monitoring applications for solar, water-pump and IoT-oriented workflows.',
    technologies: ['MERN stack', 'SCADA', 'IoT'],
  },
  {
    employer: 'KayJayGlobal Solutions',
    period: 'March 2025 – January 2026',
    title: 'Software Engineer',
    summary: 'HRMS application capabilities across frontend, backend and enterprise workflows.',
    technologies: ['React', 'Node.js', 'TypeScript', 'HRMS'],
  },
] as const

export const skillGroups = [
  {
    name: 'Frontend',
    items: ['React', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'Material UI', 'PrimeReact', 'Styled Components', 'Formik', 'Yup'],
  },
  {
    name: 'Backend',
    items: ['Node.js', 'Express.js', 'REST APIs', 'GraphQL', 'JWT', 'Role-based access control'],
  },
  {
    name: 'Databases',
    items: ['MongoDB', 'PostgreSQL', 'MySQL', 'Sequelize'],
  },
  {
    name: 'Integrations',
    items: ['MQTT', 'Mosquitto', 'API integration', 'React-Konva', 'Konva.js'],
  },
  {
    name: 'Engineering tools',
    items: ['Git', 'Validation', 'Database modelling', 'Debugging', 'Documentation'],
  },
] as const

export const engineeringDomains = [
  {
    number: '01',
    title: 'Frontend engineering',
    summary: 'Reusable React interfaces, forms, tables and dashboards for real application workflows.',
    note: 'I focus on component boundaries, accessible interaction states and interfaces that stay consistent as workflows grow.',
  },
  {
    number: '02',
    title: 'Backend engineering',
    summary: 'Node.js services, REST APIs, authentication, authorization and business logic.',
    note: 'Clear request validation, predictable API behavior and role-aware operations are central to maintainable services.',
  },
  {
    number: '03',
    title: 'Enterprise applications',
    summary: 'HRMS, ERP and data-driven application workflows.',
    note: 'Enterprise interfaces need to make complex operations understandable without obscuring permissions or data context.',
  },
  {
    number: '04',
    title: 'Connected systems',
    summary: 'SCADA, IoT monitoring and MQTT-based communication workflows.',
    note: 'I have worked around monitoring interfaces and connected-system workflows; specific production architectures are not claimed here.',
  },
] as const

export const projects: readonly Project[] = [
  {
    slug: 'mini-invoice-hub',
    number: '01',
    title: 'Mini Invoice Hub',
    category: 'Backend',
    categories: ['Backend'],
    summary: 'An independent invoice-management project recorded in the existing portfolio; implementation details are not yet independently verified.',
    contribution: 'The current portfolio materials identify this as an independent project, but do not provide verifiable implementation evidence or a confirmed source repository.',
    role: 'Independent project; specific contribution unverified',
    team: 'Not documented',
    technologies: [],
    availability: 'Implementation not independently verified',
    evidence: 'The supplied eParchi repository contains a separate-looking billing and inventory application. Its public structure does not establish that it is Mini Invoice Hub, so its code and claims are not attributed to this project.',
    reviewedSource: {
      url: 'https://github.com/nirmal4938/eParchi-',
      note: 'Public repository reviewed read-only; its relationship to Mini Invoice Hub is unverified.',
    },
    evidenceClassification: [
      { feature: 'Source repository identity', status: 'Unverified' },
      { feature: 'Frontend and application interface', status: 'Unverified' },
      { feature: 'Backend routes and invoice workflows', status: 'Unverified' },
      { feature: 'Database and invoice calculations', status: 'Unverified' },
      { feature: 'Authentication, authorization and tenant isolation', status: 'Unverified' },
      { feature: 'Webhooks and external integrations', status: 'Unverified' },
      { feature: 'Automated tests and deployment', status: 'Unverified' },
    ],
    problem: 'Invoice workflows depend on accurate records and dependable handling of business data. The specific problem statement and project objectives have not been verified from source materials.',
    experience: 'This project is listed in the existing portfolio data. No user interface, workflow, API behavior or deployment has been verified for publication.',
    architecture: [],
    engineeringNotes: [],
    validation: 'The public eParchi repository was reviewed read-only. Its package manifest and server describe an Express/Mongoose billing and inventory application, but do not establish that it is Mini Invoice Hub. No Mini Invoice Hub source, test results or deployment evidence was established.',
    limitations: [
      'The relationship between Mini Invoice Hub and the public eParchi repository is unverified.',
      'Features, technologies, authorship, tests and deployment are not independently confirmed.',
    ],
    nextSteps: ['Confirm the correct source repository and project scope before publishing implementation details.'],
  },
  {
    slug: 'hrms-erp',
    number: '02',
    title: 'HRMS & ERP applications',
    category: 'Enterprise',
    categories: ['Full Stack', 'Enterprise'],
    summary: 'Professional experience across HRMS and ERP application workflows, frontend engineering and backend integration.',
    contribution: 'Contributed to enterprise application development in Software Engineer roles. Specific modules, employer-to-project mapping and client details are intentionally not disclosed.',
    role: 'Software Engineer',
    team: 'Professional team; team size not documented',
    technologies: ['React', 'Node.js', 'TypeScript', 'SQL databases'],
    availability: 'Professional experience; implementation details private',
    evidence: 'Existing portfolio records describe ERP work at Code Buster and HRMS work at KayJayGlobal Solutions. This case study is a general account of that experience, not a claim about one shared product.',
    problem: 'Enterprise workflows must present operational information clearly while integrating frontend actions with backend rules, data and role-aware access.',
    experience: 'Experience includes frontend and backend development, enterprise workflows, and application/API/database integration. Specific product behavior is not publicly documented.',
    architecture: [
      { label: 'Role-aware interface', detail: 'Conceptual presentation layer based on general enterprise application experience.' },
      { label: 'Application services', detail: 'Frontend-to-backend workflow boundary; not a diagram of a specific employer system.' },
      { label: 'Data layer', detail: 'Database-backed enterprise application context; exact schema and services are private.' },
    ],
    engineeringNotes: [
      { title: 'Workflow clarity', detail: 'Keep user actions and operational status legible across data-heavy screens.' },
      { title: 'Permission boundaries', detail: 'Authorization belongs in backend operations; interfaces should present role-appropriate actions.' },
      { title: 'Reusable patterns', detail: 'Forms, tables and validation patterns benefit from consistency across related workflows.' },
    ],
    validation: 'Professional experience is based on the existing portfolio records. No client systems, source code, test results or production metrics are published or independently verified; no project-specific test results are available.',
    limitations: ['Employer-specific implementation details are not included.', 'No business outcomes or system architecture are claimed.'],
    nextSteps: ['Add sanitized, project-specific examples only when they can be shared and verified.'],
  },
  {
    slug: 'scada-iot',
    number: '03',
    title: 'SCADA & IoT monitoring',
    category: 'IoT',
    categories: ['Full Stack', 'IoT'],
    summary: 'Professional experience with monitoring applications involving solar, water-pump and connected-system workflows.',
    contribution: 'Worked on monitoring application interfaces and IoT-oriented workflows as a Software Engineer. Specific device responsibilities and production infrastructure are not documented.',
    role: 'Software Engineer',
    team: 'Professional team; team size not documented',
    technologies: ['React', 'Node.js', 'MQTT', 'Mosquitto', 'IoT workflows'],
    availability: 'Professional experience; implementation details private',
    evidence: 'Existing portfolio records associate SCADA, solar monitoring, water-pump monitoring and IoT integration experience with Qpaix.',
    problem: 'Monitoring interfaces need to organize changing device information so operational users can understand the information available to them.',
    experience: 'Experience spans monitoring interfaces and connected-system workflows. The flow below is conceptual and does not describe a verified deployed system.',
    architecture: [
      { label: 'Connected devices', detail: 'Conceptual source of operational information.' },
      { label: 'Messaging', detail: 'MQTT/Mosquitto experience; no specific broker setup is claimed.' },
      { label: 'Application interface', detail: 'Data-driven monitoring views informed by professional experience.' },
    ],
    engineeringNotes: [
      { title: 'Separate concerns', detail: 'Keep device communication, application processing and interface presentation understandable as distinct responsibilities.' },
      { title: 'Operational context', detail: 'Present available information with enough context to make its meaning clear.' },
      { title: 'Honest system boundaries', detail: 'A conceptual flow should not be mistaken for a specific production architecture or telemetry record.' },
    ],
    validation: 'Professional experience is based on existing portfolio records. No telemetry values, device counts, project-specific test results, client details or deployment claims are published.',
    limitations: ['Specific protocols beyond MQTT/Mosquitto and exact system boundaries are not verified.', 'No live telemetry or production metrics are shown.'],
    nextSteps: ['Document a sanitized, verified workflow diagram if shareable project evidence becomes available.'],
  },
]

export const principles = [
  'Understand the workflow before implementation.',
  'Design clear component and service boundaries.',
  'Build reusable systems around real patterns.',
  'Validate behavior, edge cases and data handling.',
  'Keep engineering decisions understandable.',
] as const

export const githubProfile = 'https://github.com/nirmal4938'
