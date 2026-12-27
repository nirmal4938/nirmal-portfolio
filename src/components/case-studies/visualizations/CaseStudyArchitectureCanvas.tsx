import { useEffect, useMemo, useRef, useState } from 'react'
import { Arrow, Group, Layer, Rect, Stage, Text } from 'react-konva'
import type { VisualizationConfig, VisualizationEdge } from './types'
import './CaseStudyArchitectureCanvas.css'

type Props = {
  config: VisualizationConfig
  title: string
  description: string
  children?: React.ReactNode
}

const NODE_HEIGHT = 72
const CANVAS_HEIGHT = 520
const MIN_CANVAS_WIDTH = 1040

function canvasAvailable() {
  const canvas = document.createElement('canvas')
  return Boolean(canvas.getContext?.('2d'))
}

export function CaseStudyArchitectureCanvas({ config, title, description, children }: Props) {
  const shellRef = useRef<HTMLDivElement>(null)
  const [shellWidth, setShellWidth] = useState(MIN_CANVAS_WIDTH)
  const [selectedId, setSelectedId] = useState<string | null>(config.initialSelectedId ?? null)
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [zoom, setZoom] = useState(1)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [dashOffset, setDashOffset] = useState(0)
  const [guidedStep, setGuidedStep] = useState<number | null>(null)
  const [supported] = useState(canvasAvailable)
  const reducedMotion = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)[0]
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')
    })
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    return () => observer.disconnect()
  }, [])

  const palette = theme === 'dark'
    ? { grid: '#303948', edge: '#929daf', accent: '#93b4ff', bright: '#bdd0ff', node: '#1b2330', selectedFill: '#263653', border: '#596579', text: '#edf2f7' }
    : { grid: '#dce0e6', edge: '#64748b', accent: '#1d4ed8', bright: '#2563eb', node: '#ffffff', selectedFill: '#eef4ff', border: '#aeb5c0', text: '#172033' }

  useEffect(() => {
    const shell = shellRef.current
    if (!shell) return
    const observer = new ResizeObserver(([entry]) => {
      setShellWidth(Math.max(MIN_CANVAS_WIDTH, Math.floor(entry.contentRect.width)))
    })
    observer.observe(shell)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (reducedMotion || !supported) return
    let frame = 0
    let animationFrame = 0
    const animate = () => {
      frame += 1
      if (frame % 2 === 0) setDashOffset((current) => (current + 0.4) % 16)
      animationFrame = window.requestAnimationFrame(animate)
    }
    animationFrame = window.requestAnimationFrame(animate)
    return () => window.cancelAnimationFrame(animationFrame)
  }, [reducedMotion, supported])

  useEffect(() => {
    if (guidedStep === null) return
    if (guidedStep >= config.edges.length) {
      const timeout = window.setTimeout(() => setGuidedStep(null), 650)
      return () => window.clearTimeout(timeout)
    }
    if (reducedMotion) return
    const timeout = window.setTimeout(() => {
      setGuidedStep((current) => current === null ? null : current + 1)
    }, 1400)
    return () => window.clearTimeout(timeout)
  }, [guidedStep, config.edges.length, reducedMotion])

  const nodesById = useMemo(
    () => new Map(config.nodes.map((node) => [node.id, node])),
    [config.nodes],
  )
  const selectedNode = selectedId ? nodesById.get(selectedId) : undefined
  const guidedEdge = guidedStep !== null ? config.edges[guidedStep] : undefined

  const connectedIds = useMemo(() => {
    if (!selectedId) return new Set<string>()
    const ids = new Set([selectedId])
    config.edges.forEach((edge) => {
      if (edge.from === selectedId) ids.add(edge.to)
      if (edge.to === selectedId) ids.add(edge.from)
    })
    return ids
  }, [config.edges, selectedId])

  const resetView = () => {
    setZoom(1)
    setPosition({ x: 0, y: 0 })
  }

  const startGuidedFlow = () => {
    setGuidedStep(0)
  }

  const advanceGuidedFlow = () => {
    setGuidedStep((current) => current === null ? 0 : (current + 1) % (config.edges.length + 1))
  }

  return (
    <section className="case-architecture" aria-labelledby="case-architecture-title">
      <div className="case-architecture__header">
        <div>
          <p className="content-label">Interactive architecture</p>
          <h3 id="case-architecture-title">{title}</h3>
          <p>{description}</p>
        </div>
        <p className="case-architecture__status">Conceptual illustration — not a verified production topology</p>
      </div>

      {!supported ? (
        <div className="case-architecture__fallback">
          <p>Canvas rendering is unavailable. Use the semantic node controls below for the same architecture information.</p>
        </div>
      ) : (
        <div className="case-architecture__toolbar" aria-label="Visualization controls">
          <button type="button" onClick={() => setZoom((value) => Math.min(1.5, value + 0.15))}>Zoom in</button>
          <button type="button" onClick={() => setZoom((value) => Math.max(0.65, value - 0.15))}>Zoom out</button>
          <button type="button" onClick={resetView}>Reset view</button>
          {config.edges.length > 0 && (
            <>
              <button type="button" onClick={startGuidedFlow}>Guided flow</button>
              {guidedStep !== null && <button type="button" onClick={advanceGuidedFlow}>Next flow step</button>}
            </>
          )}
        </div>
      )}

      {supported && (
        <div className="case-architecture__canvas-shell" ref={shellRef}>
          <p className="case-architecture__mobile-note">Scroll horizontally and drag the canvas to explore the full system.</p>
          <div className="case-architecture__canvas-scroll">
            <Stage
              width={shellWidth}
              height={CANVAS_HEIGHT}
              scale={{ x: zoom, y: zoom }}
              x={position.x}
              y={position.y}
              draggable
              onDragEnd={(event) => setPosition({ x: event.target.x(), y: event.target.y() })}
              className="case-architecture__stage"
            >
              <Layer>
                {Array.from({ length: 13 }, (_, index) => (
                  <Arrow key={`v-${index}`} points={[index * 80, 0, index * 80, CANVAS_HEIGHT]} stroke={palette.grid} strokeWidth={1} opacity={0.22} pointerLength={0} pointerWidth={0} listening={false} />
                ))}
                {Array.from({ length: 7 }, (_, index) => (
                  <Arrow key={`h-${index}`} points={[0, index * 80, 1040, index * 80]} stroke={palette.grid} strokeWidth={1} opacity={0.18} pointerLength={0} pointerWidth={0} listening={false} />
                ))}
                {config.edges.map((edge: VisualizationEdge, index) => {
                  const from = nodesById.get(edge.from)!
                  const to = nodesById.get(edge.to)!
                  const fromWidth = from.width ?? 150
                  const points = [
                    from.x + fromWidth,
                    from.y + NODE_HEIGHT / 2,
                    to.x,
                    to.y + NODE_HEIGHT / 2,
                  ]
                  const guided = guidedStep !== null && guidedEdge?.id === edge.id
                  const connected = selectedId === edge.from || selectedId === edge.to
                  return (
                    <Arrow
                      key={edge.id}
                      points={points}
                      stroke={guided ? palette.bright : connected ? palette.accent : palette.edge}
                      fill={guided ? palette.bright : connected ? palette.accent : palette.edge}
                      strokeWidth={guided ? 4 : connected ? 3 : 1.5}
                      dash={guided || edge.kind === 'integration' ? [7, 7] : undefined}
                      dashOffset={reducedMotion ? 0 : dashOffset + index}
                      opacity={selectedId && !connected && !guided ? 0.32 : 0.9}
                      pointerLength={8}
                      pointerWidth={8}
                      listening={false}
                    />
                  )
                })}
                {config.nodes.map((node) => {
                  const width = node.width ?? 150
                  const selected = selectedId === node.id
                  const hovered = hoveredId === node.id
                  const connected = connectedIds.has(node.id)
                  const inactive = Boolean(selectedId) && !selected && !connected
                  return (
                    <Group
                      key={node.id}
                      x={node.x}
                      y={node.y}
                      opacity={inactive ? 0.62 : 1}
                      onClick={() => setSelectedId(node.id)}
                      onTap={() => setSelectedId(node.id)}
                      onMouseEnter={() => { setHoveredId(node.id); document.body.style.cursor = 'pointer' }}
                      onMouseLeave={() => { setHoveredId(null); document.body.style.cursor = '' }}
                    >
                      <Rect
                        width={width}
                        height={NODE_HEIGHT}
                        cornerRadius={8}
                        fill={selected ? palette.selectedFill : palette.node}
                        stroke={selected ? palette.bright : hovered ? palette.accent : palette.border}
                        strokeWidth={selected ? 3 : hovered ? 2 : 1}
                      />
                      <Text
                        x={10}
                        y={10}
                        width={width - 20}
                        height={NODE_HEIGHT - 20}
                        text={node.label}
                        align="center"
                        verticalAlign="middle"
                        fontFamily="Inter, Segoe UI, sans-serif"
                        fontSize={13}
                        fontStyle="600"
                        fill={palette.text}
                        listening={false}
                      />
                    </Group>
                  )
                })}
              </Layer>
            </Stage>
          </div>
        </div>
      )}

      <div className="case-architecture__semantic">
        <div className="case-architecture__node-controls" aria-label="Architecture node selection">
          {config.nodes.map((node) => (
            <button
              type="button"
              key={node.id}
              aria-pressed={selectedId === node.id}
              onClick={() => setSelectedId(node.id)}
            >
              {node.label}
            </button>
          ))}
          <button type="button" onClick={() => setSelectedId(null)} disabled={!selectedId}>Reset selection</button>
        </div>
        <div className="case-architecture__panel" aria-live="polite">
          {selectedNode ? (
            <>
              <p className="content-label">Selected component</p>
              <h4>{selectedNode.label}</h4>
              <p>{selectedNode.detail}</p>
              {children}
            </>
          ) : (
            <p>Select a component to view its engineering responsibility.</p>
          )}
        </div>
      </div>
    </section>
  )
}
