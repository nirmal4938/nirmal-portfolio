import { useState } from 'react'
import { CaseStudyArchitectureCanvas } from './CaseStudyArchitectureCanvas'
import { hrmsVisualization } from './visualizationData'

type Role = 'Viewer' | 'Editor' | 'Administrator'
type Operation = 'View records' | 'Edit records' | 'Manage roles'

const permitted: Record<Role, readonly Operation[]> = {
  Viewer: ['View records'],
  Editor: ['View records', 'Edit records'],
  Administrator: ['View records', 'Edit records', 'Manage roles'],
}

export function HrmsErpVisualization() {
  const [role, setRole] = useState<Role>('Viewer')
  const [operation, setOperation] = useState<Operation>('View records')

  return (
    <CaseStudyArchitectureCanvas
      config={hrmsVisualization}
      title="Enterprise workflow — conceptual RBAC demonstration"
      description="Illustrative role-aware application flow informed by professional experience, not a confidential employer implementation."
    >
      <div className="case-architecture__rbac-demo">
        <p><strong>Authorization boundary example</strong></p>
        <label>
          Role
          <select value={role} onChange={(event) => setRole(event.target.value as Role)}>
            <option>Viewer</option>
            <option>Editor</option>
            <option>Administrator</option>
          </select>
        </label>
        <label>
          Operation
          <select value={operation} onChange={(event) => setOperation(event.target.value as Operation)}>
            <option>View records</option>
            <option>Edit records</option>
            <option>Manage roles</option>
          </select>
        </label>
        <p className={permitted[role].includes(operation) ? 'is-permitted' : 'is-denied'}>
          Boundary result: {permitted[role].includes(operation) ? 'Permitted' : 'Denied'} (conceptual example)
        </p>
      </div>
    </CaseStudyArchitectureCanvas>
  )
}
