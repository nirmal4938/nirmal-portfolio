import { Link, useParams } from 'react-router-dom'
import { PageMeta } from '../components/PageMeta'
import { projects } from '../data/site'

export function CaseStudyPage() {
  const { slug } = useParams()
  const projectIndex = projects.findIndex((project) => project.slug === slug)
  const project = projects[projectIndex]

  if (!project) {
    return (
      <main id="main-content" className="page-main shell not-found">
        <p className="eyebrow">Project / Not found</p>
        <h1>This case study <em>isn't here.</em></h1>
        <Link className="text-action" to="/projects">Return to the project archive <span aria-hidden="true">↗</span></Link>
      </main>
    )
  }

  const previous = projects[(projectIndex - 1 + projects.length) % projects.length]
  const next = projects[(projectIndex + 1) % projects.length]

  return (
    <main id="main-content" className="page-main shell case-study">
      <PageMeta title={project.title} description={project.summary} />
      <header className="page-intro case-study__intro">
        <Link className="back-link" to="/projects">← Project archive</Link>
        <p className="eyebrow">PROJECT {project.number} <span>·</span> {project.category}</p>
        <h1>{project.title}</h1>
        <p>{project.summary}</p>
        <p className="availability-label">{project.availability}</p>
        {project.technologies.length > 0 && <p className="tech-line">{project.technologies.join(' · ')}</p>}
      </header>

      <section className="case-study__overview" aria-labelledby="overview-title">
        <div><p className="eyebrow">Overview</p><h2 id="overview-title">Project context</h2></div>
        <div>
          <p>{project.evidence}</p>
          {project.reviewedSource && (
            <p className="quiet-note">
              <a href={project.reviewedSource.url} target="_blank" rel="noreferrer">Reviewed repository ↗</a>
              {' — '}{project.reviewedSource.note}
            </p>
          )}
          <dl className="project-facts">
            <div><dt>Role</dt><dd>{project.role}</dd></div>
            <div><dt>Team</dt><dd>{project.team}</dd></div>
          </dl>
        </div>
      </section>

      {project.evidenceClassification && (
        <section className="case-study__section" aria-labelledby="evidence-ledger-title">
          <p className="eyebrow">Evidence ledger</p>
          <h2 id="evidence-ledger-title">Feature status for this project.</h2>
          <p>No source has been established as belonging to Mini Invoice Hub. These statuses describe the limits of available evidence, not the contents of eParchi.</p>
          <dl className="evidence-ledger">
            {project.evidenceClassification.map((item) => (
              <div key={item.feature}><dt>{item.feature}</dt><dd>{item.status}</dd></div>
            ))}
          </dl>
        </section>
      )}

      <section className="case-study__section" aria-labelledby="problem-title">
        <p className="eyebrow">01 / Problem & objectives</p>
        <h2 id="problem-title">The engineering context.</h2>
        <p>{project.problem}</p>
      </section>

      <section className="case-study__section" aria-labelledby="contribution-title">
        <p className="eyebrow">02 / Contribution</p>
        <h2 id="contribution-title">My role in the work.</h2>
        <p>{project.contribution}</p>
      </section>

      <section className="case-study__section" aria-labelledby="product-title">
        <p className="eyebrow">03 / Product experience</p>
        <h2 id="product-title">The application context.</h2>
        <p>{project.experience}</p>
      </section>

      <section className="case-study__section" aria-labelledby="architecture-title">
        <p className="eyebrow">04 / Architecture</p>
        <h2 id="architecture-title">System boundaries and evidence.</h2>
        {project.architecture.length > 0 ? (
          <>
            <p className="quiet-note">Illustrative context only — this is not a verified production architecture diagram.</p>
            <ol className="architecture-list">
              {project.architecture.map((step, index) => <li key={step.label}><span className="index-label">{String(index + 1).padStart(2, '0')}</span><div><h3>{step.label}</h3><p>{step.detail}</p></div></li>)}
            </ol>
          </>
        ) : <p>No verified project architecture is available in the current materials.</p>}
      </section>

      <section className="case-study__section" aria-labelledby="challenges-title">
        <p className="eyebrow">Challenges & solutions</p>
        <h2 id="challenges-title">What the available evidence supports.</h2>
        <p>Specific project challenges and their resolutions are not documented. The engineering considerations on this page are general practice, not claimed project outcomes.</p>
      </section>

      {project.engineeringNotes.length > 0 && (
        <section className="case-study__section" aria-labelledby="engineering-title">
          <p className="eyebrow">05 / Core engineering</p>
          <h2 id="engineering-title">Technical considerations.</h2>
          <div className="decision-list">
            {project.engineeringNotes.map((note) => <article key={note.title}><h3>{note.title}</h3><p>{note.detail}</p></article>)}
          </div>
        </section>
      )}

      <section className="case-study__section" aria-labelledby="verification-title">
        <p className="eyebrow">Testing & verification</p>
        <h2 id="verification-title">What is verified.</h2>
        <p>{project.validation}</p>
        <ul className="plain-list">{project.limitations.map((limitation) => <li key={limitation}>{limitation}</li>)}</ul>
      </section>

      <section className="case-study__section" aria-labelledby="next-title">
        <p className="eyebrow">Limitations & future work</p>
        <h2 id="next-title">What would make this <em>more complete.</em></h2>
        <ul className="plain-list">{project.nextSteps.map((step) => <li key={step}>{step}</li>)}</ul>
      </section>

      <nav className="case-pagination" aria-label="Case study navigation">
        <Link to={`/projects/${previous.slug}`}><small>Previous</small><span>{previous.title}</span></Link>
        <Link to="/projects">All projects</Link>
        <Link to={`/projects/${next.slug}`}><small>Next</small><span>{next.title}</span></Link>
      </nav>
    </main>
  )
}
