import { useEffect, useMemo, useRef, useState } from 'react'
import Globe, { type GlobeMethods } from 'react-globe.gl'
import { MeshPhongMaterial } from 'three'
import './HeroGlobe.css'

type GlobePoint = {
  id: string
  lat: number
  lng: number
  label: string
  color: string
}

type GlobeArc = {
  startLat: number
  startLng: number
  endLat: number
  endLng: number
  color: [string, string]
}

const points: readonly GlobePoint[] = [
  { id: 'india', lat: 20.5937, lng: 78.9629, label: 'Application engineering', color: '#93b4ff' },
  { id: 'europe', lat: 52.52, lng: 13.405, label: 'Connected-system concepts', color: '#67d4df' },
  { id: 'americas', lat: 37.7749, lng: -122.4194, label: 'Full-stack architecture', color: '#93b4ff' },
]

const arcs: readonly GlobeArc[] = [
  { startLat: 20.5937, startLng: 78.9629, endLat: 52.52, endLng: 13.405, color: ['#93b4ff', '#67d4df'] },
  { startLat: 20.5937, startLng: 78.9629, endLat: 37.7749, endLng: -122.4194, color: ['#67d4df', '#93b4ff'] },
  { startLat: 52.52, startLng: 13.405, endLat: 37.7749, endLng: -122.4194, color: ['#93b4ff', '#67d4df'] },
]

function globeSupported() {
  const canvas = document.createElement('canvas')
  return Boolean(canvas.getContext?.('webgl2') || canvas.getContext?.('webgl'))
}

export function HeroGlobe() {
  const globeRef = useRef<GlobeMethods>(undefined)
  const containerRef = useRef<HTMLDivElement>(null)
  const [supported] = useState(globeSupported)
  const [size, setSize] = useState({ width: 420, height: 420 })
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')
  const [reducedMotion, setReducedMotion] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')
    })
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const updateSize = () => {
      const width = Math.max(280, Math.floor(container.clientWidth))
      setSize({ width, height: Math.min(440, width) })
    }
    updateSize()
    const observer = new ResizeObserver(updateSize)
    observer.observe(container)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const globe = globeRef.current
    if (!globe || reducedMotion) return
    globe.controls().autoRotate = true
    globe.controls().autoRotateSpeed = 0.38
    return () => {
      globe.controls().autoRotate = false
    }
  }, [reducedMotion, supported])

  const material = useMemo(() => new MeshPhongMaterial({
    color: theme === 'dark' ? '#1b2330' : '#dfe6ef',
    emissive: theme === 'dark' ? '#0b1735' : '#edf2f7',
    emissiveIntensity: theme === 'dark' ? 0.32 : 0.12,
    shininess: 18,
  }), [theme])

  return (
    <div className="hero-globe" ref={containerRef}>
      <div className="hero-globe__label">
        <span>Conceptual engineering network</span>
        <small>Illustrative locations — not live telemetry</small>
      </div>
      {supported ? (
        <Globe
          ref={globeRef}
          width={size.width}
          height={size.height}
          backgroundColor="rgba(0,0,0,0)"
          globeImageUrl={null}
          bumpImageUrl={null}
          globeMaterial={material}
          showAtmosphere
          atmosphereColor={theme === 'dark' ? '#93b4ff' : '#1d4ed8'}
          atmosphereAltitude={0.16}
          showGraticules
          pointsData={[...points]}
          pointLat="lat"
          pointLng="lng"
          pointColor="color"
          pointAltitude={0.025}
          pointRadius={0.42}
          pointResolution={18}
          pointLabel={(point) => {
            const globePoint = point as GlobePoint
            return `<div><strong>${globePoint.label}</strong></div>`
          }}
          arcsData={[...arcs]}
          arcStartLat="startLat"
          arcStartLng="startLng"
          arcEndLat="endLat"
          arcEndLng="endLng"
          arcColor="color"
          arcAltitude={0.18}
          arcStroke={0.55}
          arcDashLength={0.32}
          arcDashGap={0.18}
          arcDashAnimateTime={reducedMotion ? 0 : 2600}
        />
      ) : (
        <div className="hero-globe__fallback" role="img" aria-label="Conceptual engineering network fallback">
          <div className="hero-globe__orb"><span /><span /><span /></div>
          <p>Interactive 3D globe unavailable</p>
        </div>
      )}
    </div>
  )
}
