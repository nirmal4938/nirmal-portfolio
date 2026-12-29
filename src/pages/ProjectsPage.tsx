import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { PageMeta } from '../components/PageMeta'
import { projects, type ProjectCategory } from '../data/site'

const filters: readonly (ProjectCategory | 'All Projects')[] = ['All Projects', 'Full Stack', 'Backend', 'Enterprise', 'IoT']

export function ProjectsPage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<ProjectCategory | 'All Projects'>('All Projects')
  const normalizedQuery = query.trim().toLowerCase()
  const results = useMemo(() => projects.filter((project) => {
    const matchesCategory = category === 'All Projects' || project.categories.includes(category)
    const searchable = [
      project.title,
      project.summary,
      project.category,
      project.contribution,
      project.role,
      project.team,
      project.evidence,
      ...project.categories,
      ...project.technologies,
    ].join(' ').toLowerCase()
    return matchesCategory && (!normalizedQuery || searchable.includes(normalizedQuery))
  }), [category, normalizedQuery])

  return (
    <main id="main-content" className="page-main shell">
      <PageMeta
        title="Projects"
        description="Search Nirmal Kumar's project archive: full-stack, backend, enterprise, HRMS, ERP, SCADA and IoT engineering experience."
      />
      <header className="page-intro">
        <p className="eyebrow">Project archive</p>
        <h1>Case studies, applications<br />and <em>engineering work.</em></h1>
        <p>A collection of applications, systems and engineering experience documented with clear boundaries around what is known, private or still unverified.</p>
      </header>

      <section className="archive-tools" aria-label="Search and filter projects">
        <div className="search-field">
          <label htmlFor="project-search">Search projects</label>
          <div>
            <input id="project-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Title, technology, category…" />
            {query && <button type="button" className="clear-search" onClick={() => setQuery('')}>Clear</button>}
          </div>
        </div>
        <fieldset className="filter-field">
          <legend>Filter by category</legend>
          <div className="filter-list">
            {filters.map((filter) => (
              <button
                key={filter}
                className={category === filter ? 'filter-chip is-selected' : 'filter-chip'}
                type="button"
                aria-pressed={category === filter}
                onClick={() => setCategory(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </fieldset>
        <p className="result-count" role="status" aria-live="polite">
          Showing {results.length} {results.length === 1 ? 'project' : 'projects'}
        </p>
      </section>

      {results.length > 0 ? (
        <div className="project-list archive-list">
          {results.map((project) => (
            <article className="project-entry" key={project.slug}>
              <div className="project-entry__meta">
                <span className="index-label">{project.number}</span>
                <span>{project.category}</span>
              </div>
              <div className="project-entry__body">
                <h2><Link to={`/projects/${project.slug}`}>{project.title}</Link></h2>
                <p>{project.summary}</p>
                <p className="project-entry__contribution">{project.contribution}</p>
                <dl className="project-facts">
                  <div><dt>Role</dt><dd>{project.role}</dd></div>
                  <div><dt>Team</dt><dd>{project.team}</dd></div>
                  {project.technologies.length > 0 && <div><dt>Technologies</dt><dd>{project.technologies.join(' · ')}</dd></div>}
                </dl>
                <Link className="inline-link" to={`/projects/${project.slug}`}>Read case study <span aria-hidden="true">↗</span></Link>
              </div>
              <span className="availability-label">{project.availability}</span>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p className="eyebrow">No matching projects</p>
          <p>Try a different search or category.</p>
          <button type="button" className="text-action" onClick={() => { setQuery(''); setCategory('All Projects') }}>Clear search and filters</button>
        </div>
      )}
    </main>
  )
}
