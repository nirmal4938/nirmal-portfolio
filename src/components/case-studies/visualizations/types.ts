export type VisualizationNode = {
  id: string
  label: string
  detail: string
  x: number
  y: number
  width?: number
  height?: number
  technologies?: readonly string[]
}

export type VisualizationEdge = {
  id: string
  from: string
  to: string
  label?: string
  kind?: 'request' | 'integration' | 'data'
}

export type VisualizationConfig = {
  nodes: readonly VisualizationNode[]
  edges: readonly VisualizationEdge[]
  initialSelectedId?: string
}

