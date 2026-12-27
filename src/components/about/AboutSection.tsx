import { lazy, Suspense, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { architectureLayers, engineeringDomains } from '../../data/aboutEngineering'
import type { ArchitectureLayerId } from '../../data/aboutEngineering'
import './AboutSection.css'

const EngineeringCaseStudy = lazy(() =>
  import('../case-study/EngineeringCaseStudy').then((module) => ({
    default: module.EngineeringCaseStudy,
  })),
)

type ExplorerTab = 'DataTable' | 'Form System' | 'Dashboard' | 'UI Patterns'

const explorerTabs: readonly ExplorerTab[] = ['DataTable', 'Form System', 'Dashboard', 'UI Patterns']

const employeeRecords = [
  { id: 1, name: 'Asha Patel', department: 'Engineering', role: 'Frontend Engineer', status: 'Active' },
  { id: 2, name: 'Ravi Menon', department: 'Operations', role: 'Workflow Analyst', status: 'Active' },
  { id: 3, name: 'Leena Shah', department: 'Finance', role: 'Account Specialist', status: 'On leave' },
  { id: 4, name: 'Daniel Roy', department: 'Engineering', role: 'Platform Engineer', status: 'Active' },
  { id: 5, name: 'Maya Iyer', department: 'People', role: 'HR Partner', status: 'Active' },
  { id: 6, name: 'Kabir Rao', department: 'Operations', role: 'Support Lead', status: 'Inactive' },
] as const

function DataTableDemo() {
  const [query, setQuery] = useState('')
  const [department, setDepartment] = useState('All')
  const [sortAscending, setSortAscending] = useState(true)
  const [selected, setSelected] = useState<number[]>([])
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(false)
  const pageSize = 3

  const records = useMemo(() => {
    const filtered = employeeRecords.filter((record) =>
      (department === 'All' || record.department === department)
      && `${record.name} ${record.role} ${record.status}`.toLowerCase().includes(query.toLowerCase()),
    )
    return [...filtered].sort((a, b) => sortAscending ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name))
  }, [department, query, sortAscending])

  const pageCount = Math.max(1, Math.ceil(records.length / pageSize))
  const safePage = Math.min(page, pageCount)
  const visible = records.slice((safePage - 1) * pageSize, safePage * pageSize)

  const toggleLoading = () => {
    setLoading(true)
    window.setTimeout(() => setLoading(false), 450)
  }

  return (
    <div className="about-demo about-demo--table">
      <div className="about-demo__table-tools">
        <label>Search<input value={query} onChange={(event) => { setQuery(event.target.value); setPage(1) }} /></label>
        <label>Department
          <select value={department} onChange={(event) => { setDepartment(event.target.value); setPage(1) }}>
            <option>All</option>
            <option>Engineering</option>
            <option>Operations</option>
            <option>Finance</option>
            <option>People</option>
          </select>
        </label>
        <button type="button" className="about-demo__button" onClick={() => setSortAscending((value) => !value)}>
          Name {sortAscending ? 'A–Z' : 'Z–A'}
        </button>
        <button type="button" className="about-demo__button" onClick={toggleLoading}>Loading state</button>
      </div>
      {loading ? <p className="about-demo__state" role="status">Loading fictional records…</p> : (
        <div className="about-demo__table-wrap">
          <table>
            <thead><tr><th><span className="sr-only">Select</span></th><th>Name</th><th>Department</th><th>Role</th><th>Status</th></tr></thead>
            <tbody>
              {visible.map((record) => (
                <tr key={record.id}>
                  <td><input type="checkbox" aria-label={`Select ${record.name}`} checked={selected.includes(record.id)} onChange={() => setSelected((current) => current.includes(record.id) ? current.filter((id) => id !== record.id) : [...current, record.id])} /></td>
                  <td>{record.name}</td><td>{record.department}</td><td>{record.role}</td><td><span className="about-status">{record.status}</span></td>
                </tr>
              ))}
              {visible.length === 0 && <tr><td colSpan={5}>No matching fictional records.</td></tr>}
            </tbody>
          </table>
        </div>
      )}
      <div className="about-demo__pagination">
        <span>{selected.length} selected</span>
        <button type="button" onClick={() => setPage((value) => Math.max(1, value - 1))} disabled={safePage === 1}>Previous</button>
        <span>{safePage} / {pageCount}</span>
        <button type="button" onClick={() => setPage((value) => Math.min(pageCount, value + 1))} disabled={safePage === pageCount}>Next</button>
      </div>
    </div>
  )
}

function FormSystemDemo() {
  const [values, setValues] = useState({ name: '', email: '', department: '', consent: false })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [message, setMessage] = useState('')

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    const nextErrors: Record<string, string> = {}
    if (!values.name.trim()) nextErrors.name = 'Name is required.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) nextErrors.email = 'Enter a valid email.'
    if (!values.department) nextErrors.department = 'Select a department.'
    if (!values.consent) nextErrors.consent = 'Consent is required.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) setMessage('Fictional application submitted locally.')
  }

  const reset = () => {
    setValues({ name: '', email: '', department: '', consent: false })
    setErrors({})
    setMessage('')
  }

  return (
    <form className="about-demo about-demo--form" onSubmit={submit} noValidate>
      <label>Name *<input value={values.name} onChange={(event) => setValues({ ...values, name: event.target.value })} aria-invalid={Boolean(errors.name)} />{errors.name && <small>{errors.name}</small>}</label>
      <label>Email *<input type="email" value={values.email} onChange={(event) => setValues({ ...values, email: event.target.value })} aria-invalid={Boolean(errors.email)} />{errors.email && <small>{errors.email}</small>}</label>
      <label>Department *
        <select value={values.department} onChange={(event) => setValues({ ...values, department: event.target.value })} aria-invalid={Boolean(errors.department)}>
          <option value="">Select</option><option>Engineering</option><option>Operations</option><option>People</option>
        </select>
        {errors.department && <small>{errors.department}</small>}
      </label>
      <label className="about-demo__check"><input type="checkbox" checked={values.consent} onChange={(event) => setValues({ ...values, consent: event.target.checked })} /> I confirm this is a fictional submission.{errors.consent && <small>{errors.consent}</small>}</label>
      <div className="about-demo__actions"><button type="submit" className="about-demo__button about-demo__button--primary">Submit locally</button><button type="button" onClick={reset}>Reset</button></div>
      <p role="status" className="about-demo__form-message">{message}</p>
    </form>
  )
}

function DashboardDemo() {
  return (
    <div className="about-demo about-demo--dashboard">
      <p className="about-demo__sample-label">Fictional sample data — not business metrics</p>
      <div className="about-demo__metrics">
        <div><span>Open records</span><strong>18</strong></div>
        <div><span>In progress</span><strong>7</strong></div>
        <div><span>Completed</span><strong>32</strong></div>
      </div>
      <div className="about-demo__dashboard-grid">
        <div className="about-demo__chart" aria-label="Fictional status distribution chart">
          {[72, 48, 28].map((height, index) => <div key={index}><i style={{ height: `${height}%` }} /><span>{['Open', 'Active', 'Done'][index]}</span></div>)}
        </div>
        <div className="about-demo__activity">
          <h4>Recent activity</h4>
          <ul><li>Workflow record updated</li><li>Review assigned</li><li>Sample report completed</li></ul>
        </div>
      </div>
    </div>
  )
}

function UIPatternsDemo() {
  const [dialogOpen, setDialogOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [notice, setNotice] = useState('')
  return (
    <div className="about-demo about-demo--patterns">
      <div className="about-pattern-actions">
        <button type="button" onClick={() => setDialogOpen(true)}>Open confirmation</button>
        <div className="about-action-menu">
          <button type="button" aria-expanded={menuOpen} onClick={() => setMenuOpen((value) => !value)}>Actions</button>
          {menuOpen && <div><button type="button" onClick={() => { setNotice('Sample item duplicated.'); setMenuOpen(false) }}>Duplicate</button><button type="button" onClick={() => { setNotice('Sample item archived.'); setMenuOpen(false) }}>Archive</button></div>}
        </div>
        <button type="button" onClick={() => setNotice('Feedback notification shown.')}>Show feedback</button>
      </div>
      <div className="about-pattern-states"><span className="about-status">Active</span><span className="about-status about-status--muted">Loading</span><div className="about-empty">No items in this fictional empty state.</div></div>
      {notice && <p role="status" className="about-notice">{notice}</p>}
      {dialogOpen && (
        <div className="about-dialog" role="dialog" aria-modal="true" aria-labelledby="about-dialog-title">
          <h4 id="about-dialog-title">Confirm sample action?</h4>
          <p>This action only updates the local demonstration.</p>
          <button type="button" onClick={() => { setNotice('Sample action confirmed.'); setDialogOpen(false) }}>Confirm</button>
          <button type="button" onClick={() => setDialogOpen(false)}>Cancel</button>
        </div>
      )}
    </div>
  )
}

const explorerDetails: Record<ExplorerTab, { name: string; problem: string; behavior: string; technologies: readonly string[]; structure: string }> = {
  DataTable: { name: 'DataTable', problem: 'Reusable tabular interface for enterprise data workflows.', behavior: 'Configurable columns, sorting, filtering, pagination, selection and loading/empty states.', technologies: ['React', 'TypeScript'], structure: 'Typed data and column-oriented presentation separated from local interaction state.' },
  'Form System': { name: 'Form System', problem: 'Consistent application inputs and validation behavior.', behavior: 'Required-field validation, reset, local submission and accessible status feedback.', technologies: ['React', 'TypeScript'], structure: 'A controlled form pattern with explicit validation and error state.' },
  Dashboard: { name: 'Dashboard', problem: 'Concise presentation of related operational information.', behavior: 'Summary cards, distribution visualization and recent activity.', technologies: ['React', 'TypeScript'], structure: 'Small reusable presentation regions fed by clearly labelled sample data.' },
  'UI Patterns': { name: 'UI Patterns', problem: 'Reusable interaction patterns for predictable applications.', behavior: 'Working confirmation, action menu, status, empty/loading and feedback examples.', technologies: ['React', 'TypeScript'], structure: 'Small independently controlled pattern components with accessible triggers.' },
}

function ComponentExplorer() {
  const [active, setActive] = useState<ExplorerTab>('DataTable')
  const details = explorerDetails[active]
  return (
    <div className="about-explorer">
      <div className="about-explorer__tabs" role="tablist" aria-label="React component demonstrations">
        {explorerTabs.map((tab) => (
          <button key={tab} role="tab" aria-selected={active === tab} onClick={() => setActive(tab)}>{tab}</button>
        ))}
      </div>
      <div className="about-explorer__workspace">
        <div className="about-explorer__preview" role="tabpanel">
          {active === 'DataTable' && <DataTableDemo />}
          {active === 'Form System' && <FormSystemDemo />}
          {active === 'Dashboard' && <DashboardDemo />}
          {active === 'UI Patterns' && <UIPatternsDemo />}
        </div>
        <aside className="about-explorer__details" aria-live="polite">
          <p className="content-label">Component details</p>
          <h3>{details.name}</h3>
          <p>{details.problem}</p>
          <h4>Reusable behavior</h4>
          <p>{details.behavior}</p>
          <h4>Structure</h4>
          <p>{details.structure}</p>
          <ul>{details.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
        </aside>
      </div>
    </div>
  )
}

function FullStackArchitecture() {
  const [selectedLayer, setSelectedLayer] = useState<ArchitectureLayerId | null>(null)
  const [selectedNode, setSelectedNode] = useState<string | null>(null)
  const activeLayer = architectureLayers.find((layer) => layer.id === selectedLayer) ?? null
  const activeNode = activeLayer?.nodes.find((node) => node.id === selectedNode) ?? null

  const selectLayer = (id: ArchitectureLayerId) => {
    setSelectedLayer(id)
    setSelectedNode(null)
  }

  return (
    <div className="about-architecture">
      <div className="about-architecture__map" aria-label="Conceptual full-stack engineering map">
        {architectureLayers.map((layer, layerIndex) => (
          <div className="about-architecture__column" key={layer.id}>
            <button type="button" className={selectedLayer === layer.id ? 'is-selected' : ''} aria-pressed={selectedLayer === layer.id} onClick={() => selectLayer(layer.id)}>
              <span>0{layerIndex + 1}</span>
              <strong>{layer.title}</strong>
            </button>
            <div className="about-architecture__nodes">
              {layer.nodes.map((node) => (
                <button
                  type="button"
                  key={node.id}
                  aria-pressed={selectedNode === node.id}
                  className={selectedNode === node.id ? 'is-selected' : selectedLayer && selectedLayer !== layer.id ? 'is-inactive' : ''}
                  onClick={() => { setSelectedLayer(layer.id); setSelectedNode(node.id) }}
                >
                  {node.label}
                </button>
              ))}
            </div>
            {layerIndex < architectureLayers.length - 1 && <span className="about-architecture__flow" aria-hidden="true">↓ request / data flow</span>}
          </div>
        ))}
      </div>
      <div className="about-architecture__panel" aria-live="polite">
        {activeNode ? (
          <>
            <p className="content-label">Selected node</p>
            <h3>{activeNode.label}</h3>
            <p>{activeNode.description}</p>
          </>
        ) : activeLayer ? (
          <>
            <p className="content-label">Selected layer</p>
            <h3>{activeLayer.title}</h3>
            <p>{activeLayer.description}</p>
          </>
        ) : (
          <p>Select a layer or node to explore the conceptual full-stack engineering map.</p>
        )}
        {(activeLayer || activeNode) && <button type="button" onClick={() => { setSelectedLayer(null); setSelectedNode(null) }}>Reset / overview</button>}
      </div>
    </div>
  )
}

function EngineeringDomains() {
  const [selected, setSelected] = useState(engineeringDomains[0].id)
  const active = engineeringDomains.find((domain) => domain.id === selected) ?? engineeringDomains[0]
  return (
    <div className="about-domains">
      <div className="about-domains__list" role="tablist" aria-label="Engineering domains">
        {engineeringDomains.map((domain) => (
          <button key={domain.id} type="button" role="tab" aria-selected={selected === domain.id} onClick={() => setSelected(domain.id)}>
            <span>{domain.title}</span>
            <small>{domain.description}</small>
          </button>
        ))}
      </div>
      <div className="about-domains__detail" role="tabpanel">
        <p className="content-label">{active.id === 'connected' ? 'Conceptual connected-system flow' : active.id === 'api' ? 'Independently developed project context' : 'Professional domain context'}</p>
        <h3>{active.title}</h3>
        <p>{active.description}</p>
        <ul>{active.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul>
        <div className="about-domains__technologies">{active.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
        {active.route && <Link className="about-domains__link" to={active.route}>{active.routeLabel} →</Link>}
      </div>
      <div className="about-domains__visual" aria-hidden="true">
        {active.id === 'enterprise' ? <><span>User</span><b>→</b><span>Permissions</span><b>→</b><span>Operations</span><b>→</b><span>Database</span></> : active.id === 'connected' ? <><span>Devices</span><b>→</b><span>MQTT</span><b>→</b><span>Backend</span><b>→</b><span>Dashboard</span></> : <><span>API request</span><b>→</b><span>Validation</span><b>→</b><span>Services</span><b>→</b><span>Data</span></>}
      </div>
    </div>
  )
}

const processSteps = [
  { title: 'Understand', detail: 'Understand the user workflow, business requirement and data involved.' },
  { title: 'Architect', detail: 'Define component boundaries, API contracts, permissions and data relationships.' },
  { title: 'Build', detail: 'Implement reusable interfaces, backend operations and integration workflows.' },
  { title: 'Validate', detail: 'Check behavior, error states, data consistency and maintainability.' },
] as const

export function AboutSection() {
  return (
    <div className="about-redesign">
      <section className="about-profile" aria-labelledby="about-profile-heading">
        <p className="about-eyebrow">ABOUT / PROFILE</p>
        <h1 id="about-profile-heading">Engineering complete digital experiences.</h1>
        <p className="about-profile__support">Full-Stack Software Engineer building maintainable, data-driven web applications.</p>
        <div className="about-profile__labels">
          <span>Approximately 5 Years Experience</span><span>React</span><span>Node.js</span><span>TypeScript</span>
        </div>
      </section>

      <section className="about-block" aria-labelledby="full-stack-heading">
        <div className="about-block__heading">
          <p className="about-eyebrow">01 / SYSTEMS</p>
          <h2 id="full-stack-heading">Full-Stack Engineering</h2>
          <p>Understanding how interfaces, backend services and data systems work together.</p>
        </div>
        <FullStackArchitecture />
        <p className="about-concept-note">Conceptual full-stack engineering map — not a verified reproduction of one production system.</p>
        <Suspense fallback={<p aria-live="polite">Loading engineering in practice…</p>}>
          <EngineeringCaseStudy />
        </Suspense>
      </section>

      <section className="about-block" aria-labelledby="components-heading">
        <div className="about-block__heading">
          <p className="about-eyebrow">02 / COMPONENTS</p>
          <h2 id="components-heading">Reusable React Systems.</h2>
          <p>Reusable components turn complex application workflows into consistent, maintainable building blocks.</p>
        </div>
        <ComponentExplorer />
      </section>

      <section className="about-block" aria-labelledby="domains-heading">
        <div className="about-block__heading">
          <p className="about-eyebrow">03 / DOMAINS</p>
          <h2 id="domains-heading">Engineering Across Application Domains</h2>
        </div>
        <EngineeringDomains />
      </section>

      <section className="about-block" aria-labelledby="mindset-heading">
        <div className="about-block__heading">
          <p className="about-eyebrow">04 / MINDSET</p>
          <h2 id="mindset-heading">How I Approach Engineering</h2>
        </div>
        <ol className="about-process">
          {processSteps.map((step, index) => (
            <li key={step.title}><span>0{index + 1}</span><h3>{step.title}</h3><p>{step.detail}</p></li>
          ))}
        </ol>
      </section>
    </div>
  )
}
