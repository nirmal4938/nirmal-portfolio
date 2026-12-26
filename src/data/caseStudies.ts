export type ArchitectureStep = {
  label: string
  detail: string
}

export type CaseStudyStatus = 'Repository-documented' | 'Professional experience'

export type CaseStudy = {
  slug: string
  title: string
  category: string
  status: CaseStudyStatus
  summary: string
  overview: string
  problem: string
  contribution: string
  technologies: readonly string[]
  architecture: readonly ArchitectureStep[]
  features: readonly string[]
  decisions: readonly { title: string; detail: string }[]
  challenges: readonly string[]
  learnings: readonly string[]
  evidenceNote: string
  implementationStatus: readonly { label: string; status: 'Provided in brief' | 'Repository-documented' | 'Not independently verified' }[]
  visualLabel: string
}

export const caseStudies: readonly CaseStudy[] = [
  {
    slug: 'mini-invoice-hub',
    title: 'Mini Invoice Hub',
    category: 'Multi-Tenant Invoice Management API',
    status: 'Repository-documented',
    summary: 'A tenant-isolated invoice management backend with API-key authentication, decimal-safe calculations and webhook workflows.',
    overview: 'Mini Invoice Hub is an independently developed backend for multiple companies managing customers, invoices and invoice line items through authenticated REST APIs.',
    problem: 'Invoice APIs need tenant isolation, consistent financial calculations, controlled lifecycle transitions and reliable integration workflows without exposing tenant data across boundaries.',
    contribution: 'I designed and implemented the backend-oriented project described in its repository documentation, including modular Express structure, Prisma/PostgreSQL relationships, invoice logic and integration concepts.',
    technologies: ['Node.js', 'TypeScript', 'Express.js', 'PostgreSQL', 'Prisma ORM', 'Zod', 'Decimal.js', 'Jest'],
    architecture: [
      { label: 'Client', detail: 'REST API consumer or integration' },
      { label: 'Express API', detail: 'Authentication, routing and validation' },
      { label: 'Domain services', detail: 'Tenant-scoped business logic' },
      { label: 'Prisma ORM', detail: 'Typed database access' },
      { label: 'PostgreSQL', detail: 'Tenant, invoice and integration data' },
    ],
    features: [
      'Multi-tenant company and tenant-scoped customer/invoice operations',
      'Invoice line items, pagination and status/date filtering',
      'API-key generation, hashing, listing and revocation',
      'X-API-Key authentication and invalid/revoked-key rejection',
      'Server-side Decimal.js invoice and GST calculations',
      'Zod input validation and consistent error responses',
      'Signed webhook payloads, persisted attempts and retry concepts',
    ],
    decisions: [
      { title: 'Tenant identity and isolation', detail: 'The repository derives tenant context from authenticated API-key identity and applies tenant ownership in application queries and relationships.' },
      { title: 'Financial precision', detail: 'Server-side Decimal.js calculations avoid binary floating-point arithmetic for monetary values and round line amounts before totals are composed.' },
      { title: 'Webhook reliability', detail: 'The documented design uses signed payloads and persisted PostgreSQL outbox/delivery records with a separate worker; receivers require deduplication for at-least-once delivery.' },
    ],
    challenges: [
      'Preventing cross-tenant resource access',
      'Protecting API keys while supporting revocation',
      'Keeping financial calculations decimal-safe',
      'Representing invoice relationships and lifecycle rules',
      'Handling webhook retries and delivery observability',
    ],
    learnings: [
      'Security and tenant boundaries need to be explicit in both application and database design.',
      'Financial systems benefit from server-owned calculations and precise decimal representations.',
      'Integration reliability depends on persisted state, retry semantics and clear receiver responsibilities.',
    ],
    evidenceNote: 'Implementation details are based on repository documentation and source. Docker, successful test execution and production deployment are not represented as verified by this portfolio.',
    implementationStatus: [
      { label: 'Repository modules and documentation', status: 'Repository-documented' },
      { label: 'Automated tests', status: 'Not independently verified' },
      { label: 'Docker/production deployment', status: 'Not independently verified' },
    ],
    visualLabel: 'Conceptual architecture based on repository documentation',
  },
  {
    slug: 'hrms-erp',
    title: 'Enterprise HRMS & ERP Applications',
    category: 'Enterprise Software Engineering',
    status: 'Professional experience',
    summary: 'Professional experience developing enterprise HRMS and ERP workflows across frontend and backend systems.',
    overview: 'Professional work spanning HRMS and ERP application development across React, Node.js, TypeScript and SQL-backed enterprise workflows.',
    problem: 'Enterprise teams need consistent interfaces and reliable workflows for employee, role and operational information while permissions and backend integration rules remain controlled.',
    contribution: 'I contributed to application development across frontend and backend responsibilities. Specific modules and confidential responsibilities should be confirmed before publication.',
    technologies: ['React.js', 'Node.js', 'TypeScript', 'SQL databases', 'JWT', 'RBAC', 'Material UI', 'PrimeReact'],
    architecture: [
      { label: 'User', detail: 'Role-aware application user' },
      { label: 'React application', detail: 'Enterprise dashboards and workflows' },
      { label: 'Backend APIs', detail: 'Validation and application operations' },
      { label: 'Authentication / RBAC', detail: 'Identity and permission controls' },
      { label: 'Database', detail: 'Enterprise application data' },
    ],
    features: [
      'Employee and enterprise workflow interfaces',
      'Role-based permissions and protected operations',
      'Dashboard and operational information views',
      'Reusable frontend components',
      'Frontend and backend API integration',
      'Database-backed application operations',
    ],
    decisions: [
      { title: 'Permission-aware interfaces', detail: 'Authorization should be enforced on the backend while the interface presents role-appropriate actions and information.' },
      { title: 'Reusable workflow components', detail: 'Consistent enterprise workflows benefit from reusable forms, tables, navigation and validation patterns.' },
      { title: 'Clear API boundaries', detail: 'Frontend integration is easier to maintain when application operations are represented through predictable API contracts.' },
    ],
    challenges: [
      'Keeping workflows consistent across modules',
      'Coordinating frontend state with backend operations',
      'Applying role-based access consistently',
      'Handling enterprise validation and error states',
    ],
    learnings: [
      'Enterprise software quality depends heavily on workflow clarity and permission boundaries.',
      'Reusable components are most useful when built around stable domain patterns rather than visual similarity alone.',
    ],
    evidenceNote: 'This is professional experience, not an independently owned product. No client, module, screenshot or business outcome is claimed without user confirmation.',
    implementationStatus: [
      { label: 'Professional experience', status: 'Provided in brief' },
      { label: 'Confidential implementation details', status: 'Not independently verified' },
    ],
    visualLabel: 'Illustrative recreated concept; not a confidential or real employer screenshot',
  },
  {
    slug: 'scada-iot',
    title: 'SCADA & IoT Monitoring Applications',
    category: 'Industrial Monitoring and Connected Systems',
    status: 'Professional experience',
    summary: 'Professional experience with monitoring applications involving React, Node.js, MQTT and connected-system workflows.',
    overview: 'Professional work on SCADA-related applications for solar monitoring and water-pump monitoring contexts.',
    problem: 'Operational users need a clear view of changing device and monitoring information while connected-system messages move between devices, messaging infrastructure and backend services.',
    contribution: 'I gained experience working across monitoring application interfaces and integration workflows. Specific personal responsibilities, protocols and operating systems require confirmation.',
    technologies: ['React.js', 'Node.js', 'MQTT', 'Mosquitto', 'Database integration', 'IoT communication workflows'],
    architecture: [
      { label: 'Connected devices', detail: 'Device information sources' },
      { label: 'MQTT broker', detail: 'Messaging transport concept' },
      { label: 'Backend processing', detail: 'Message handling and application processing' },
      { label: 'Database', detail: 'Monitoring/application data' },
      { label: 'Monitoring dashboard', detail: 'React-based operational interface' },
    ],
    features: [
      'Monitoring dashboards',
      'Device communication workflows',
      'MQTT-based messaging concepts',
      'Data-driven interfaces',
      'Frontend and backend integration',
      'Operational visibility',
    ],
    decisions: [
      { title: 'Separate transport and presentation', detail: 'MQTT transport, backend processing and dashboard presentation should remain distinguishable for maintainability.' },
      { title: 'Data freshness', detail: 'Interfaces should communicate changing device information in a clear and controlled way based on the available update model.' },
      { title: 'Operational context', detail: 'Monitoring data is most useful when presented alongside the relevant state and workflow context.' },
    ],
    challenges: [
      'Mapping connected-system messages into application data',
      'Presenting changing monitoring information clearly',
      'Separating transport concerns from interface behaviour',
      'Handling incomplete or changing device information',
    ],
    learnings: [
      'Connected-system applications require careful boundaries between messaging, processing and presentation.',
      'Monitoring interfaces benefit from explicit data status and clear handling of changing information.',
    ],
    evidenceNote: 'Architecture and device flow are conceptual and informed by the stated professional experience. They are not production infrastructure or verified deployment claims.',
    implementationStatus: [
      { label: 'Professional experience', status: 'Provided in brief' },
      { label: 'Production architecture and metrics', status: 'Not independently verified' },
    ],
    visualLabel: 'Conceptual IoT/SCADA workflow; not a verified production infrastructure diagram',
  },
]

export function getCaseStudy(slug: string | undefined) {
  return caseStudies.find((caseStudy) => caseStudy.slug === slug)
}
