import type { VisualizationConfig } from './types'

export const invoiceVisualization: VisualizationConfig = {
  initialSelectedId: 'api-key',
  nodes: [
    { id: 'consumer', label: 'API consumer', detail: 'An integration or REST API client initiates tenant operations.', x: 20, y: 220, width: 145 },
    { id: 'api-key', label: 'API key authentication', detail: 'Conceptual key handling: keys are hashed for storage, mapped to tenant identity and can be revoked. This does not describe independently verified deployment behavior.', x: 205, y: 220, width: 170 },
    { id: 'express', label: 'Express REST API', detail: 'Routes requests and coordinates authentication, validation and application operations.', x: 415, y: 220, width: 155 },
    { id: 'zod', label: 'Zod validation', detail: 'The documented design uses Zod for request/input validation and consistent error handling.', x: 610, y: 90, width: 145 },
    { id: 'domain', label: 'Tenant-scoped services', detail: 'Tenant identity and ownership boundaries should constrain domain operations and prevent cross-tenant access.', x: 610, y: 220, width: 155 },
    { id: 'decimal', label: 'Invoice calculation', detail: 'Decimal.js is used conceptually for server-side decimal-safe monetary/GST calculations rather than binary floating-point arithmetic.', x: 610, y: 350, width: 155 },
    { id: 'prisma', label: 'Prisma ORM', detail: 'Provides typed application access to the documented PostgreSQL relationships.', x: 805, y: 220, width: 135 },
    { id: 'postgres', label: 'PostgreSQL', detail: 'Conceptual relationships include tenant, customer, invoice and integration data. No deployed topology or independently verified test execution is implied.', x: 805, y: 350, width: 135 },
    { id: 'webhooks', label: 'Webhook delivery', detail: 'Repository-documented concepts include signed payloads, persisted delivery attempts and retry workflows. Receiver deduplication is required for at-least-once concepts.', x: 805, y: 90, width: 135 },
  ],
  edges: [
    { id: 'consumer-key', from: 'consumer', to: 'api-key', kind: 'request' },
    { id: 'key-express', from: 'api-key', to: 'express', kind: 'request' },
    { id: 'express-zod', from: 'express', to: 'zod', kind: 'request' },
    { id: 'express-domain', from: 'express', to: 'domain', kind: 'request' },
    { id: 'domain-decimal', from: 'domain', to: 'decimal', kind: 'request' },
    { id: 'domain-prisma', from: 'domain', to: 'prisma', kind: 'data' },
    { id: 'decimal-prisma', from: 'decimal', to: 'prisma', kind: 'data' },
    { id: 'prisma-postgres', from: 'prisma', to: 'postgres', kind: 'data' },
    { id: 'express-webhooks', from: 'express', to: 'webhooks', kind: 'integration' },
  ],
}

export const hrmsVisualization: VisualizationConfig = {
  initialSelectedId: 'user',
  nodes: [
    { id: 'user', label: 'Enterprise user', detail: 'A role-aware application user should only see and initiate operations appropriate to their assigned access.', x: 20, y: 220, width: 145 },
    { id: 'react', label: 'React application', detail: 'Reusable enterprise interfaces organize workflows, navigation and role-appropriate actions. This is a conceptual view, not a claim about a specific employer implementation.', x: 205, y: 220, width: 155 },
    { id: 'auth', label: 'Authentication', detail: 'Authentication establishes identity for application requests; this conceptual flow does not assert an employer-specific mechanism.', x: 400, y: 220, width: 155 },
    { id: 'jwt', label: 'JWT identity', detail: 'JWT is shown as an identity-carrying credential concept for protected application requests.', x: 595, y: 90, width: 145 },
    { id: 'rbac', label: 'RBAC boundary', detail: 'Backend authorization should determine whether an operation is permitted for the current role. The interface may hide actions, but authorization must remain server-enforced.', x: 595, y: 220, width: 145 },
    { id: 'api', label: 'Backend API', detail: 'APIs validate requests and coordinate protected business operations through backend services.', x: 780, y: 220, width: 145 },
    { id: 'service', label: 'Workflow services', detail: 'Business workflow/service responsibilities coordinate application rules and protected operations.', x: 780, y: 350, width: 145 },
    { id: 'database', label: 'SQL database', detail: 'Persisted enterprise application data is represented as a conceptual SQL-backed boundary.', x: 780, y: 90, width: 145 },
  ],
  edges: [
    { id: 'user-react', from: 'user', to: 'react', kind: 'request' },
    { id: 'react-auth', from: 'react', to: 'auth', kind: 'request' },
    { id: 'auth-jwt', from: 'auth', to: 'jwt', kind: 'request' },
    { id: 'jwt-rbac', from: 'jwt', to: 'rbac', kind: 'request' },
    { id: 'rbac-api', from: 'rbac', to: 'api', kind: 'request' },
    { id: 'api-service', from: 'api', to: 'service', kind: 'request' },
    { id: 'service-db', from: 'service', to: 'database', kind: 'data' },
  ],
}

export const scadaVisualization: VisualizationConfig = {
  initialSelectedId: 'devices',
  nodes: [
    { id: 'devices', label: 'Solar / water-pump devices', detail: 'Connected devices are conceptual sources of monitoring information. No exact hardware or production topology is claimed.', x: 20, y: 220, width: 175 },
    { id: 'telemetry', label: 'Device data & telemetry', detail: 'Represented device signals become application messages. Any readings shown elsewhere must be treated as simulated unless stated otherwise.', x: 235, y: 220, width: 165 },
    { id: 'mqtt', label: 'MQTT communication', detail: 'MQTT is represented as publish/subscribe messaging between connected sources and application infrastructure.', x: 440, y: 220, width: 155 },
    { id: 'broker', label: 'Mosquitto broker', detail: 'The broker conceptually routes MQTT messages according to the available topic structure. No specific production deployment is implied.', x: 635, y: 220, width: 155 },
    { id: 'backend', label: 'Node.js processing', detail: 'Backend processing conceptually handles incoming messages and maps them into application data.', x: 830, y: 220, width: 155 },
    { id: 'database', label: 'Database integration', detail: 'Application and monitoring data may be persisted for later retrieval; no specific database or verified production configuration is claimed.', x: 830, y: 90, width: 155 },
    { id: 'dashboard', label: 'React monitoring dashboard', detail: 'The React interface presents operational information clearly, including available status and change context.', x: 830, y: 350, width: 155 },
  ],
  edges: [
    { id: 'devices-telemetry', from: 'devices', to: 'telemetry', kind: 'integration' },
    { id: 'telemetry-mqtt', from: 'telemetry', to: 'mqtt', kind: 'integration' },
    { id: 'mqtt-broker', from: 'mqtt', to: 'broker', kind: 'integration' },
    { id: 'broker-backend', from: 'broker', to: 'backend', kind: 'integration' },
    { id: 'backend-database', from: 'backend', to: 'database', kind: 'data' },
    { id: 'database-dashboard', from: 'database', to: 'dashboard', kind: 'data' },
  ],
}
