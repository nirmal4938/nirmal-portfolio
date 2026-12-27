import { CaseStudyArchitectureCanvas } from './CaseStudyArchitectureCanvas'
import { invoiceVisualization } from './visualizationData'

export function MiniInvoiceHubVisualization() {
  return (
    <CaseStudyArchitectureCanvas
      config={invoiceVisualization}
      title="Mini Invoice Hub — repository-documented architecture"
      description="Request flow, tenant boundaries and integration concepts derived from repository documentation."
    />
  )
}
