export type ArchitectureLayerId = 'frontend' | 'backend' | 'data'

export type ArchitectureNode = {
  id: string
  label: string
  description: string
}

export type ArchitectureLayer = {
  id: ArchitectureLayerId
  title: string
  description: string
  nodes: readonly ArchitectureNode[]
}

export const architectureLayers: readonly ArchitectureLayer[] = [
  {
    id: 'frontend',
    title: 'Frontend engineering',
    description: 'Building reusable interfaces and application workflows with maintainable component structures.',
    nodes: [
      { id: 'react', label: 'React.js', description: 'Component-based interfaces and application workflows.' },
      { id: 'typescript', label: 'TypeScript', description: 'Typed component contracts and application behavior.' },
      { id: 'components', label: 'Reusable components', description: 'Consistent building blocks for enterprise interfaces.' },
      { id: 'mui', label: 'Material UI', description: 'Professional experience with component and interface systems.' },
      { id: 'prime', label: 'PrimeReact', description: 'Professional experience with enterprise UI components.' },
      { id: 'forms', label: 'Forms & dashboards', description: 'Structured application input and data presentation.' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend engineering',
    description: 'Building application APIs, handling business workflows and maintaining clear service boundaries.',
    nodes: [
      { id: 'node', label: 'Node.js', description: 'Server-side application and API development.' },
      { id: 'express', label: 'Express.js', description: 'Application routing and REST API structure.' },
      { id: 'rest', label: 'REST APIs', description: 'Predictable application operation boundaries.' },
      { id: 'jwt', label: 'JWT', description: 'Identity-carrying credentials in application flows.' },
      { id: 'rbac', label: 'RBAC', description: 'Role-aware authorization boundaries.' },
      { id: 'validation', label: 'Validation & logic', description: 'Input validation and business workflow handling.' },
    ],
  },
  {
    id: 'data',
    title: 'Data & integrations',
    description: 'Working with application data, persistence and connected-system integrations.',
    nodes: [
      { id: 'postgres', label: 'PostgreSQL', description: 'SQL application data and relationships.' },
      { id: 'mongo', label: 'MongoDB', description: 'Document-oriented application data experience.' },
      { id: 'mysql', label: 'MySQL', description: 'Relational application data experience.' },
      { id: 'database', label: 'Database integration', description: 'Application-to-persistence integration.' },
      { id: 'mqtt', label: 'MQTT', description: 'Connected-system publish/subscribe concepts.' },
      { id: 'mosquitto', label: 'Mosquitto', description: 'Broker experience in connected-system workflows.' },
    ],
  },
]

export type EngineeringDomain = {
  id: 'enterprise' | 'connected' | 'api'
  title: string
  description: string
  technologies: readonly string[]
  responsibilities: readonly string[]
  route?: string
  routeLabel?: string
}

export const engineeringDomains: readonly EngineeringDomain[] = [
  {
    id: 'enterprise',
    title: 'Enterprise Applications',
    description: 'Enterprise workflows, role-aware interfaces and database-driven application operations.',
    technologies: ['React', 'Node.js', 'TypeScript', 'SQL databases', 'JWT', 'RBAC', 'Material UI', 'PrimeReact'],
    responsibilities: ['Reusable enterprise interfaces', 'Permission-aware workflows', 'Backend and database integration'],
    route: '/projects/hrms-erp',
    routeLabel: 'View HRMS & ERP case study',
  },
  {
    id: 'connected',
    title: 'Connected Systems',
    description: 'Monitoring applications and connected-system workflows across device communication, backend processing and dashboards.',
    technologies: ['React', 'Node.js', 'MQTT', 'Mosquitto', 'Database integration'],
    responsibilities: ['Conceptual device-to-dashboard flow', 'Messaging and backend boundaries', 'Operational interfaces'],
    route: '/projects/scada-iot',
    routeLabel: 'View SCADA & IoT case study',
  },
  {
    id: 'api',
    title: 'Backend & Data Engineering',
    description: 'API-oriented application development, validation, tenant-aware workflows and data persistence.',
    technologies: ['Node.js', 'Express.js', 'TypeScript', 'PostgreSQL', 'MongoDB', 'Prisma', 'Zod', 'Decimal.js'],
    responsibilities: ['REST API boundaries', 'Validation and domain operations', 'Persistent application data'],
    route: '/projects/mini-invoice-hub',
    routeLabel: 'View Mini Invoice Hub',
  },
]
