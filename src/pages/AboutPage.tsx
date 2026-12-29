import { PageMeta } from '../components/PageMeta'
import { experience, principles, skillGroups } from '../data/site'

export function AboutPage() {
  return (
    <main id="main-content" className="page-main shell">
      <PageMeta
        title="About"
        description="About Nirmal Kumar: full-stack engineering experience across reusable React systems, Node.js services, databases, enterprise applications and IoT workflows."
      />
      <header className="page-intro">
        <p className="eyebrow">About / 02</p>
        <h1>Understand the workflow.<br /><em>Then build the system.</em></h1>
        <p>I'm a Full-Stack Software Engineer with approximately five years of experience building web applications. I work across frontend systems, backend services and databases, with professional experience in HRMS, ERP, SCADA and IoT-oriented applications.</p>
      </header>

      <section className="page-section about-story" aria-labelledby="story-title">
        <p className="eyebrow">Professional story</p>
        <div>
          <h2 id="story-title">The useful work happens <em>between the layers.</em></h2>
          <p>I build complete web applications, with strong experience in reusable frontend systems, backend engineering, databases and real-world application workflows. That means caring about the interaction a person sees, the service behind it, and how the data moves between them.</p>
          <p>My work has taken me through privacy-focused software, ERP application development, monitoring workflows and HRMS capabilities. I try to keep the engineering grounded: understand the problem, make boundaries clear, and avoid claiming more than the evidence supports.</p>
        </div>
      </section>

      <section className="page-section" aria-labelledby="experience-title">
        <div className="section-heading">
          <p className="eyebrow">Experience</p>
          <h2 id="experience-title">Work across <em>application domains.</em></h2>
        </div>
        <ol className="experience-list">
          {experience.map((entry, index) => (
            <li key={entry.employer}>
              <span className="index-label">{String(index + 1).padStart(2, '0')}</span>
              <div><h3>{entry.employer}</h3><p className="experience-list__role">{entry.title}</p><p>{entry.summary}</p><p className="tech-line">{entry.technologies.join(' · ')}</p></div>
              <time>{entry.period}</time>
            </li>
          ))}
        </ol>
      </section>

      <section className="page-section" aria-labelledby="skills-title">
        <div className="section-heading section-heading--split">
          <div><p className="eyebrow">Technical skills</p><h2 id="skills-title">Tools for <em>the full application.</em></h2></div>
          <p>Grouped by where they contribute to application work, not by arbitrary proficiency scores.</p>
        </div>
        <div className="skill-list">
          {skillGroups.map((group, index) => (
            <div className="skill-row" key={group.name}>
              <span className="index-label">0{index + 1} / {group.name}</span>
              <p>{group.items.join(' · ')}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="page-section" aria-labelledby="principles-title">
        <div className="section-heading">
          <p className="eyebrow">Engineering principles</p>
          <h2 id="principles-title">How I approach <em>the work.</em></h2>
        </div>
        <ol className="principle-list">
          {principles.map((principle, index) => <li key={principle}><span className="index-label">{String(index + 1).padStart(2, '0')}</span>{principle}</li>)}
        </ol>
        <p className="quiet-note">Education and credentials are not documented in the current portfolio materials. See <a href="/certifications">credentials</a> for the current record.</p>
      </section>
    </main>
  )
}
