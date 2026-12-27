import { CaseStudyArchitectureCanvas } from './CaseStudyArchitectureCanvas'
import { scadaVisualization } from './visualizationData'
import { ScadaWorkshop } from './ScadaWorkshop'

export function ScadaIotVisualization() {
  return (
    <>
      <CaseStudyArchitectureCanvas
        config={scadaVisualization}
        title="Connected monitoring — conceptual IoT/SCADA flow"
        description="A conceptual system view informed by professional experience. No values below are real telemetry."
      >
        <p><strong>Simulated status only:</strong> the visualization uses no live readings or device states.</p>
      </CaseStudyArchitectureCanvas>
      <ScadaWorkshop />
    </>
  )
}
