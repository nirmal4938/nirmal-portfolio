import { Link } from 'react-router-dom'
import { PageMeta } from '../components/PageMeta'
import { engineeringDomains, experience, projects, skillGroups } from '../data/site'

export function HomePage() {
  return (
    <main id="main-content">
      <PageMeta
        title="Full-Stack Software Engineer"
        description="Nirmal Kumar builds full-stack applications across React, Node.js, TypeScript, databases, enterprise workflows and connected systems."
      />
      <section className="home-hero shell">
        <p className="eyebrow">Full-Stack Software Engineer</p>
        <h1>I build full-stack applications that solve <em>real engineering problems.</em></h1>
        <div className="home-hero__bottom">
          <p>I'm Nirmal Kumar, working across React, Node.js, TypeScript and database-driven applications. I build complete web applications, with strong experience in reusable frontend systems, backend engineering, databases and real-world application workflows.</p>
          <div className="actions">
            <Link className="text-action text-action--primary" to="/projects">View projects <span aria-hidden="true">↗</span></Link>
            <Link className="text-action" to="/contact">Contact me <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>

      <section className="content-section shell" aria-labelledby="focus-title">
        <div className="section-heading">
          <p className="eyebrow">Current engineering focus</p>
          <h2 id="focus-title">Building useful systems, <em>with the details in view.</em></h2>
        </div>
        <div className="focus-row">
          <span className="index-label">IN PROGRESS</span>
          <h3>Portfolio engineering</h3>
          <p>Reworking this React and TypeScript portfolio into a multi-page project archive with clearer evidence, responsive layouts and accessible interactions.</p>
          <span className="status-label">Independent work</span>
        </div>
        <div className="focus-row">
          <span className="index-label">EXPERIENCE</span>
          <h3>Enterprise & connected workflows</h3>
          <p>Applying experience from HRMS, ERP, SCADA and IoT-oriented application development. Employer-specific implementation details remain private.</p>
          <span className="status-label">Professional work</span>
        </div>
      </section>

      <section className="content-section shell" aria-labelledby="domains-title">
        <div className="section-heading section-heading--split">
          <div><p className="eyebrow">What I build</p><h2 id="domains-title">From interface to <em>application workflow.</em></h2></div>
          <p>My work spans the layers that make an application useful: clear interfaces, dependable services, data, and the workflows connecting them.</p>
        </div>
        <div className="domain-list">
          {engineeringDomains.map((domain) => (
            <details className="domain-item" key={domain.number}>
              <summary>
                <span className="index-label">{domain.number}</span>
                <span className="domain-item__title">{domain.title}</span>
                <span className="domain-item__summary">{domain.summary}</span>
                <span className="domain-item__toggle" aria-hidden="true">+</span>
              </summary>
              <p>{domain.note}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="content-section shell" aria-labelledby="selected-work-title">
        <div className="section-heading section-heading--split">
          <div><p className="eyebrow">Selected work</p><h2 id="selected-work-title">Work grounded in <em>engineering context.</em></h2></div>
          <Link className="text-action" to="/projects">Browse project archive <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="project-list">
          {projects.map((project) => (
            <article className="project-entry" key={project.slug}>
              <div className="project-entry__meta">
                <span className="index-label">{project.number}</span>
                <span>{project.category}</span>
              </div>
              <div className="project-entry__body">
                <h3><Link to={`/projects/${project.slug}`}>{project.title}</Link></h3>
                <p>{project.summary}</p>
                <p className="project-entry__contribution">{project.contribution}</p>
                {project.technologies.length > 0 && <p className="tech-line">{project.technologies.join(' · ')}</p>}
                <Link className="inline-link" to={`/projects/${project.slug}`}>Read case study <span aria-hidden="true">↗</span></Link>
              </div>
              <span className="availability-label">{project.availability}</span>
            </article>
          ))}
        </div>
        <Link className="text-action archive-link" to="/projects">Explore all project entries <span aria-hidden="true">↗</span></Link>
      </section>

      <section className="content-section shell resume-section" aria-labelledby="resume-title">
        <div className="section-heading section-heading--split">
          <div><p className="eyebrow">Background</p><h2 id="resume-title">A concise <em>experience snapshot.</em></h2></div>
          <p>Approximately five years of full-stack software engineering across product teams and application domains.</p>
        </div>
        <ol className="resume-timeline">
          {experience.map((entry) => (
            <li key={entry.employer}>
              <span className="resume-timeline__period">{entry.period}</span>
              <strong>{entry.employer}</strong>
              <span>{entry.title}</span>
            </li>
          ))}
        </ol>
        <div className="resume-skills">
          <span className="index-label">TECHNICAL PRACTICE</span>
          <p>{skillGroups.slice(0, 4).map((group) => group.items.slice(0, 4).join(', ')).join(' · ')}</p>
        </div>
        <p className="quiet-note">Education details and a resume PDF are not included in the current portfolio materials.</p>
      </section>

      <section className="contact-cta shell" aria-labelledby="home-contact-title">
        <p className="eyebrow">Contact</p>
        <h2 id="home-contact-title">Have an engineering challenge <em>to solve?</em></h2>
        <Link className="text-action text-action--primary" to="/contact">Get in touch <span aria-hidden="true">↗</span></Link>
      </section>
    </main>
  )
}
