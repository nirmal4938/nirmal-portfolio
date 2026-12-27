import { useEffect, useMemo, useState } from 'react'
import { Arrow, Layer, Rect, Stage, Text } from 'react-konva'
import {
  engineeringCaseStudyConnections,
  engineeringCaseStudyNodes,
  engineeringCaseStudyPanels,
} from '../../data/engineeringCaseStudy'
import './EngineeringCaseStudy.css'

const NODE_WIDTH = 140
const NODE_HEIGHT = 96
const CANVAS_WIDTH = 880
const CANVAS_HEIGHT = 320

function useCanvasSupport() {
  const [supported] = useState(() => {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext?.('2d'))
  })

  return supported
}

function useThemeName() {
  const [theme, setTheme] = useState(() =>
    document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light',
  )

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')
    })
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })
    return () => observer.disconnect()
  }, [])

  return theme
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  return reduced
}

export function EngineeringCaseStudy() {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [dashOffset, setDashOffset] = useState(0)
  const canvasSupported = useCanvasSupport()
  const theme = useThemeName()
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion || canvasSupported !== true) return
    let frame = 0
    let animationFrame = 0
    const animate = () => {
      frame += 1
      if (frame % 2 === 0) setDashOffset((current) => (current + 0.45) % 16)
      animationFrame = window.requestAnimationFrame(animate)
    }
    animationFrame = window.requestAnimationFrame(animate)
    return () => window.cancelAnimationFrame(animationFrame)
  }, [canvasSupported, reducedMotion])

  const selectedPanel = useMemo(
    () => engineeringCaseStudyPanels.find((panel) => panel.nodeId === selectedId) ?? null,
    [selectedId],
  )

  const colors = theme === 'dark'
    ? {
        background: '#151b24',
        grid: '#303948',
        node: '#1b2330',
        nodeBorder: '#596579',
        text: '#edf2f7',
        muted: '#929daf',
        accent: '#93b4ff',
        selected: '#bdd0ff',
      }
    : {
        background: '#ffffff',
        grid: '#dce0e6',
        node: '#ffffff',
        nodeBorder: '#aeb5c0',
        text: '#172033',
        muted: '#64748b',
        accent: '#1d4ed8',
        selected: '#1d4ed8',
      }

  const resetSelection = () => setSelectedId(null)

  return (
    <section className="engineering-case-study" aria-labelledby="engineering-case-study-title">
      <div className="engineering-case-study__heading">
        <div>
          <p className="content-label">Interactive engineering case study</p>
          <h2 id="engineering-case-study-title">Engineering in Practice — From Signals to Software</h2>
        </div>
        <p className="engineering-case-study__label">Conceptual system-flow illustration</p>
      </div>

      {canvasSupported === false ? (
        <div className="engineering-case-study__fallback">
          <p>
            Canvas rendering is unavailable. The system flow is summarized below; select a layer for details.
          </p>
          <div className="engineering-case-study__fallback-grid">
            {engineeringCaseStudyNodes.map((node) => (
              <button
                type="button"
                key={node.id}
                onClick={() => setSelectedId(node.id)}
                aria-pressed={selectedId === node.id}
              >
                <span>{node.layer}</span>
                <strong>{node.title}</strong>
              </button>
            ))}
          </div>
        </div>
      ) : canvasSupported === true ? (
        <div className="engineering-case-study__canvas-shell">
          <p className="engineering-case-study__scroll-note">On smaller screens, scroll horizontally to explore the full flow.</p>
          <div className="engineering-case-study__canvas-scroll">
            <Stage width={CANVAS_WIDTH} height={CANVAS_HEIGHT} className="engineering-case-study__stage">
              <Layer>
                {Array.from({ length: 11 }, (_, index) => (
                  <Arrow
                    key={`grid-v-${index}`}
                    points={[index * 88, 0, index * 88, CANVAS_HEIGHT]}
                    stroke={colors.grid}
                    strokeWidth={1}
                    opacity={0.28}
                    pointerLength={0}
                    pointerWidth={0}
                  />
                ))}
                {Array.from({ length: 7 }, (_, index) => (
                  <Arrow
                    key={`grid-h-${index}`}
                    points={[0, index * 48, CANVAS_WIDTH, index * 48]}
                    stroke={colors.grid}
                    strokeWidth={1}
                    opacity={0.22}
                    pointerLength={0}
                    pointerWidth={0}
                  />
                ))}
                {engineeringCaseStudyConnections.map((connection) => {
                  const from = engineeringCaseStudyNodes.find((node) => node.id === connection.from)!
                  const to = engineeringCaseStudyNodes.find((node) => node.id === connection.to)!
                  const startX = from.x + NODE_WIDTH
                  const endX = to.x
                  return (
                    <Arrow
                      key={connection.id}
                      points={[startX + 6, 160, endX - 6, 160]}
                      stroke={colors.accent}
                      fill={colors.accent}
                      strokeWidth={2}
                      pointerLength={8}
                      pointerWidth={8}
                      dash={[8, 7]}
                      dashOffset={reducedMotion ? 0 : dashOffset}
                      opacity={0.78}
                    />
                  )
                })}
                {engineeringCaseStudyNodes.map((node) => {
                  const selected = selectedId === node.id
                  const hovered = hoveredId === node.id
                  return (
                    <Rect
                      key={node.id}
                      x={node.x}
                      y={node.y}
                      width={NODE_WIDTH}
                      height={NODE_HEIGHT}
                      cornerRadius={8}
                      fill={selected ? (theme === 'dark' ? '#263653' : '#eef4ff') : colors.node}
                      stroke={selected ? colors.selected : hovered ? colors.accent : colors.nodeBorder}
                      strokeWidth={selected ? 3 : hovered ? 2 : 1}
                      onClick={() => setSelectedId(node.id)}
                      onTap={() => setSelectedId(node.id)}
                      onMouseEnter={() => {
                        setHoveredId(node.id)
                        document.body.style.cursor = 'pointer'
                      }}
                      onMouseLeave={() => {
                        setHoveredId(null)
                        document.body.style.cursor = ''
                      }}
                    />
                  )
                })}
                {engineeringCaseStudyNodes.map((node) => (
                  <Text
                    key={`${node.id}-text`}
                    x={node.x + 10}
                    y={node.y + 18}
                    width={NODE_WIDTH - 20}
                    height={NODE_HEIGHT - 28}
                    text={`${node.layer}\n\n${node.shortLabel}`}
                    align="center"
                    verticalAlign="middle"
                    fontFamily="Inter, Segoe UI, sans-serif"
                    fontSize={13}
                    fontStyle="600"
                    fill={colors.text}
                    listening={false}
                  />
                ))}
              </Layer>
            </Stage>
          </div>
        </div>
      ) : (
        <div className="engineering-case-study__loading" aria-live="polite">Preparing visualization…</div>
      )}

      <div className="engineering-case-study__controls" aria-label="Engineering case study layers">
        {engineeringCaseStudyNodes.map((node) => (
          <button
            type="button"
            key={node.id}
            className={selectedId === node.id ? 'is-selected' : ''}
            aria-pressed={selectedId === node.id}
            onClick={() => setSelectedId(node.id)}
          >
            {node.shortLabel}
          </button>
        ))}
        <button type="button" className="engineering-case-study__reset" onClick={resetSelection} disabled={!selectedId}>
          Reset selection
        </button>
      </div>

      <div className="engineering-case-study__panel" aria-live="polite" aria-atomic="true">
        {selectedPanel ? (
          <>
            <div>
              <p className="content-label">Selected layer</p>
              <h3>{selectedPanel.title}</h3>
            </div>
            <div>
              <p>{selectedPanel.summary}</p>
              <p className="engineering-case-study__responsibility">
                <strong>Responsibility:</strong> {selectedPanel.responsibility}
              </p>
              <ul aria-label="Relevant technologies">
                {selectedPanel.technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
            </div>
          </>
        ) : (
          <p className="engineering-case-study__panel-empty">
            Select a system node to explore its responsibility and relevant technologies.
          </p>
        )}
      </div>
    </section>
  )
}
