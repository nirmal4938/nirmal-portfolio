export interface DiagramNode {
  id: string
  layer: string
  title: string
  shortLabel: string
  x: number
  y: number
  responsibility: string
  technologies: readonly string[]
  panelSummary: string
}

export interface DiagramConnection {
  id: string
  from: string
  to: string
  label: string
}

export interface DiagramInformationPanel {
  nodeId: string
  title: string
  responsibility: string
  technologies: readonly string[]
  summary: string
}

export const engineeringCaseStudyNodes: readonly DiagramNode[] = [
  {
    id: 'field',
    layer: '01 / Field',
    title: 'Field devices & sensors',
    shortLabel: 'Field devices',
    x: 18,
    y: 112,
    responsibility: 'Represent connected equipment and sensor sources that provide operational signals.',
    technologies: ['IoT workflows', 'SCADA concepts'],
    panelSummary: 'Field devices are shown as the source of operational signals. This is a conceptual illustration, not a specific deployed hardware map.',
  },
  {
    id: 'communication',
    layer: '02 / Transport',
    title: 'Communication',
    shortLabel: 'Communication',
    x: 194,
    y: 112,
    responsibility: 'Move device messages through a communications layer to application processing.',
    technologies: ['MQTT', 'Mosquitto'],
    panelSummary: 'The communication layer separates device transport from application behavior and is represented using MQTT/Mosquitto experience.',
  },
  {
    id: 'processing',
    layer: '03 / Application',
    title: 'Backend processing',
    shortLabel: 'Backend',
    x: 370,
    y: 112,
    responsibility: 'Validate, integrate and route incoming operational data for application use.',
    technologies: ['Node.js', 'REST API concepts'],
    panelSummary: 'Backend responsibilities include application integration and dependable handling of data received by monitoring workflows.',
  },
  {
    id: 'persistence',
    layer: '04 / Storage',
    title: 'Data persistence',
    shortLabel: 'Persistence',
    x: 546,
    y: 112,
    responsibility: 'Store application and monitoring information for later retrieval and presentation.',
    technologies: ['Database integration', 'SQL concepts'],
    panelSummary: 'Persistence is shown as a distinct responsibility for retaining and retrieving application data; no specific production database is implied.',
  },
  {
    id: 'dashboard',
    layer: '05 / Experience',
    title: 'React monitoring dashboard',
    shortLabel: 'React dashboard',
    x: 722,
    y: 112,
    responsibility: 'Present operational information through understandable React interfaces.',
    technologies: ['React', 'Custom frontend components'],
    panelSummary: 'The React monitoring dashboard turns application data into accessible views and custom operational interfaces.',
  },
]

export const engineeringCaseStudyConnections: readonly DiagramConnection[] = [
  { id: 'field-communication', from: 'field', to: 'communication', label: 'signals' },
  { id: 'communication-processing', from: 'communication', to: 'processing', label: 'messages' },
  { id: 'processing-persistence', from: 'processing', to: 'persistence', label: 'structured data' },
  { id: 'persistence-dashboard', from: 'persistence', to: 'dashboard', label: 'queries' },
]

export const engineeringCaseStudyPanels: readonly DiagramInformationPanel[] =
  engineeringCaseStudyNodes.map((node) => ({
    nodeId: node.id,
    title: node.title,
    responsibility: node.responsibility,
    technologies: node.technologies,
    summary: node.panelSummary,
  }))
