import { useEffect, useMemo, useState } from 'react'
import { Circle, Group, Layer, Line, Rect, Stage, Text } from 'react-konva'
import './ScadaWorkshop.css'

type EquipmentId = 'solar' | 'pump' | 'tank' | 'mqtt'

type Equipment = {
  id: EquipmentId
  label: string
  detail: string
  x: number
  y: number
}

const equipment: readonly Equipment[] = [
  { id: 'solar', label: 'Solar array', detail: 'Conceptual solar source. The displayed production value is fictional and is used only to demonstrate an operator interface.', x: 70, y: 110 },
  { id: 'pump', label: 'Water pump', detail: 'Conceptual pump symbol and status. This does not represent an exact field device or verified control system.', x: 355, y: 300 },
  { id: 'tank', label: 'Storage tank', detail: 'Conceptual level vessel. The level indicator is simulated and not operational telemetry.', x: 650, y: 155 },
  { id: 'mqtt', label: 'MQTT gateway', detail: 'Conceptual communications boundary for publish/subscribe monitoring flows.', x: 490, y: 95 },
]

const STAGE_WIDTH = 900
const STAGE_HEIGHT = 470

function canvasAvailable() {
  const canvas = document.createElement('canvas')
  return Boolean(canvas.getContext?.('2d'))
}

function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')
  useEffect(() => {
    const observer = new MutationObserver(() => setTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'))
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    return () => observer.disconnect()
  }, [])
  return theme
}

export function ScadaWorkshop() {
  const [supported] = useState(canvasAvailable)
  const [running, setRunning] = useState(true)
  const [selectedId, setSelectedId] = useState<EquipmentId>('pump')
  const [tick, setTick] = useState(0)
  const [reducedMotion, setReducedMotion] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const theme = useTheme()

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!running || reducedMotion) return
    const timer = window.setInterval(() => setTick((value) => (value + 1) % 100), 900)
    return () => window.clearInterval(timer)
  }, [reducedMotion, running])

  const selected = equipment.find((item) => item.id === selectedId)!
  const solarKw = 18 + (tick % 9)
  const pumpFlow = running ? 42 + (tick % 7) : 0
  const tankLevel = 68 + ((tick * 2) % 8)

  const palette = useMemo(() => theme === 'dark'
    ? { grid: '#303948', surface: '#151b24', node: '#1b2330', border: '#596579', text: '#edf2f7', muted: '#929daf', accent: '#93b4ff', cyan: '#67d4df', good: '#86d6a1', warning: '#e7ad67' }
    : { grid: '#dce0e6', surface: '#ffffff', node: '#ffffff', border: '#aeb5c0', text: '#172033', muted: '#64748b', accent: '#1d4ed8', cyan: '#087f8c', good: '#15803d', warning: '#b45309' }, [theme])

  const pumpRunning = running
  const particleOffset = reducedMotion ? 0 : (tick * 24) % 180

  const renderSolar = (item: Equipment) => (
    <Group key={item.id} x={item.x} y={item.y} onClick={() => setSelectedId(item.id)} onTap={() => setSelectedId(item.id)}>
      <Rect width={205} height={98} cornerRadius={4} fill={palette.surface} stroke={selectedId === item.id ? palette.accent : palette.border} strokeWidth={selectedId === item.id ? 3 : 1} />
      {[0, 1, 2].flatMap((row) =>
        [0, 1, 2, 3].map((column) => (
          <Rect key={`${row}-${column}`} x={18 + column * 42} y={15 + row * 23} width={36} height={18} fill={palette.node} stroke={palette.accent} strokeWidth={1} />
        )),
      )}
      <Text x={18} y={82} text="SOLAR ARRAY" fontSize={11} fontStyle="600" fill={palette.text} />
    </Group>
  )

  const renderPump = (item: Equipment) => (
    <Group key={item.id} x={item.x} y={item.y} onClick={() => setSelectedId(item.id)} onTap={() => setSelectedId(item.id)}>
      <Rect width={150} height={95} cornerRadius={6} fill={palette.surface} stroke={selectedId === item.id ? palette.accent : palette.border} strokeWidth={selectedId === item.id ? 3 : 1} />
      <Circle x={48} y={48} radius={27} fill={palette.node} stroke={pumpRunning ? palette.good : palette.warning} strokeWidth={3} />
      <Line points={[48, 48, 70, 48]} stroke={pumpRunning ? palette.good : palette.warning} strokeWidth={5} />
      <Circle x={48} y={48} radius={5} fill={pumpRunning ? palette.good : palette.warning} />
      <Text x={82} y={27} width={58} text={pumpRunning ? 'RUN' : 'STOP'} fontSize={13} fontStyle="700" fill={pumpRunning ? palette.good : palette.warning} />
      <Text x={82} y={48} width={58} text={`${pumpFlow} L/m`} fontSize={11} fill={palette.text} />
      <Text x={82} y={68} width={58} text="SIM" fontSize={9} fill={palette.muted} />
    </Group>
  )

  const renderTank = (item: Equipment) => (
    <Group key={item.id} x={item.x} y={item.y} onClick={() => setSelectedId(item.id)} onTap={() => setSelectedId(item.id)}>
      <Rect width={150} height={210} cornerRadius={6} fill={palette.surface} stroke={selectedId === item.id ? palette.accent : palette.border} strokeWidth={selectedId === item.id ? 3 : 1} />
      <Rect x={25} y={30} width={100} height={145} cornerRadius={8} fill={palette.node} stroke={palette.border} strokeWidth={2} />
      <Rect x={29} y={175 - tankLevel * 1.38} width={92} height={tankLevel * 1.38} cornerRadius={5} fill={palette.cyan} opacity={0.72} />
      <Line points={[25, 175, 125, 175]} stroke={palette.border} strokeWidth={2} />
      <Text x={25} y={8} width={100} align="center" text={`LEVEL ${tankLevel}%`} fontSize={12} fontStyle="700" fill={palette.text} />
      <Text x={25} y={184} width={100} align="center" text="SIMULATED" fontSize={9} fill={palette.muted} />
    </Group>
  )

  const renderMqtt = (item: Equipment) => (
    <Group key={item.id} x={item.x} y={item.y} onClick={() => setSelectedId(item.id)} onTap={() => setSelectedId(item.id)}>
      <Rect width={150} height={78} cornerRadius={6} fill={palette.surface} stroke={selectedId === item.id ? palette.accent : palette.border} strokeWidth={selectedId === item.id ? 3 : 1} />
      <Circle x={26} y={39} radius={11} fill={palette.accent} opacity={0.18} />
      <Circle x={26} y={39} radius={5} fill={palette.accent} />
      <Text x={46} y={18} width={92} text="MQTT GATEWAY" fontSize={12} fontStyle="700" fill={palette.text} />
      <Text x={46} y={40} width={92} text="BROKER LINK" fontSize={9} fill={palette.muted} />
    </Group>
  )

  return (
    <section className="scada-workshop" aria-labelledby="scada-workshop-heading">
      <div className="scada-workshop__heading">
        <div>
          <p className="content-label">Interactive SCADA sketch</p>
          <h3 id="scada-workshop-heading">Conceptual monitoring operator view</h3>
          <p>Fictional local simulation for interface and component demonstration — not live or production telemetry.</p>
        </div>
        <span className={running ? 'is-running' : 'is-paused'}>{running ? 'Simulation running' : 'Simulation paused'}</span>
      </div>

      <div className="scada-workshop__toolbar" aria-label="SCADA sketch controls">
        <button type="button" onClick={() => setRunning((value) => !value)}>{running ? 'Pause simulation' : 'Run simulation'}</button>
        <button type="button" onClick={() => setTick(0)}>Reset simulation</button>
      </div>

      {!supported ? (
        <div className="scada-workshop__fallback">
          <p>Canvas rendering is unavailable. The same equipment descriptions are available below.</p>
        </div>
      ) : (
        <div className="scada-workshop__canvas-scroll">
          <Stage width={STAGE_WIDTH} height={STAGE_HEIGHT} className="scada-workshop__stage">
            <Layer>
              {Array.from({ length: 12 }, (_, index) => (
                <Line key={`v-${index}`} points={[index * 75, 0, index * 75, STAGE_HEIGHT]} stroke={palette.grid} strokeWidth={1} opacity={0.25} listening={false} />
              ))}
              {Array.from({ length: 7 }, (_, index) => (
                <Line key={`h-${index}`} points={[0, index * 70, STAGE_WIDTH, index * 70]} stroke={palette.grid} strokeWidth={1} opacity={0.2} listening={false} />
              ))}

              <Line points={[275, 159, 355, 159, 355, 300]} stroke={palette.accent} strokeWidth={5} dash={[12, 8]} dashOffset={reducedMotion ? 0 : particleOffset} />
              <Line points={[505, 348, 565, 348, 565, 260, 650, 260]} stroke={palette.cyan} strokeWidth={5} dash={[12, 8]} dashOffset={reducedMotion ? 0 : particleOffset} />
              <Line points={[640, 134, 565, 134]} stroke={palette.accent} strokeWidth={4} dash={[10, 8]} dashOffset={reducedMotion ? 0 : particleOffset} />

              {equipment.map((item) => {
                if (item.id === 'solar') return renderSolar(item)
                if (item.id === 'pump') return renderPump(item)
                if (item.id === 'tank') return renderTank(item)
                return renderMqtt(item)
              })}

              <Rect x={70} y={390} width={205} height={54} cornerRadius={6} fill={palette.surface} stroke={palette.border} />
              <Text x={84} y={405} text={`Simulated solar: ${solarKw} kW`} fontSize={13} fontStyle="600" fill={palette.text} />
              <Text x={84} y={425} text="FICTIONAL DISPLAY VALUE" fontSize={9} fill={palette.muted} />
            </Layer>
          </Stage>
        </div>
      )}

      <div className="scada-workshop__semantic">
        <div className="scada-workshop__equipment" aria-label="SCADA equipment selection">
          {equipment.map((item) => (
            <button type="button" key={item.id} aria-pressed={selectedId === item.id} onClick={() => setSelectedId(item.id)}>{item.label}</button>
          ))}
        </div>
        <div className="scada-workshop__panel" aria-live="polite">
          <p className="content-label">Selected equipment</p>
          <h4>{selected.label}</h4>
          <p>{selected.detail}</p>
          <dl>
            <div><dt>Solar</dt><dd>{solarKw} kW (simulated)</dd></div>
            <div><dt>Pump flow</dt><dd>{pumpFlow} L/m (simulated)</dd></div>
            <div><dt>Tank level</dt><dd>{tankLevel}% (simulated)</dd></div>
          </dl>
        </div>
      </div>
    </section>
  )
}
