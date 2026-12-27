import { useParams, Link } from 'react-router-dom'
import { Container } from '../components/layout/Container'
import { Section } from '../components/layout/Section'
import { Badge } from '../components/ui/Badge'
import { Divider } from '../components/ui/Divider'
import { caseStudies, getCaseStudy } from '../data/caseStudies'
import { lazy, Suspense } from 'react'

const MiniInvoiceHubVisualization = lazy(() =>
  import('../components/case-studies/visualizations/MiniInvoiceHubVisualization').then((module) => ({
    default: module.MiniInvoiceHubVisualization,
  })),
)

const HrmsErpVisualization = lazy(() =>
  import('../components/case-studies/visualizations/HrmsErpVisualization').then((module) => ({
    default: module.HrmsErpVisualization,
  })),
)

const ScadaIotVisualization = lazy(() =>
  import('../components/case-studies/visualizations/ScadaIotVisualization').then((module) => ({
    default: module.ScadaIotVisualization,
  })),
)

function VisualizationForSlug({ slug }: { slug: string }) {
  if (slug === 'mini-invoice-hub') return <MiniInvoiceHubVisualization />
  if (slug === 'hrms-erp') return <HrmsErpVisualization />
  if (slug === 'scada-iot') return <ScadaIotVisualization />
  return null
}

export function CaseStudyPage() {
  const { slug } = useParams<{ slug: string }>()
  const study = getCaseStudy(slug)

  if (!study) {
    return (
      <main id="main-content" className="case-study">
        <Container>
          <Section>
            <h1>Case study not found</h1>
            <Link className="button button--secondary" to="/#projects">
              Return to projects
            </Link>
          </Section>
        </Container>
      </main>
    )
  }

  const index = caseStudies.findIndex((item) => item.slug === study.slug)
  const previous = caseStudies[(index - 1 + caseStudies.length) % caseStudies.length]
  const next = caseStudies[(index + 1) % caseStudies.length]

  return (
    <main id="main-content" className="case-study">
      <header className="case-study__hero">
        <Container>
          <Link className="case-study__back" to="/#projects">
            ← All projects
          </Link>
          <p className="hero-kicker">{study.category}</p>
          <h1>{study.title}</h1>
          <p className="case-study__summary">{study.summary}</p>
          <div className="case-study__tags" aria-label="Technology stack">
            {study.technologies.map((technology) => (
              <Badge key={technology}>{technology}</Badge>
            ))}
          </div>
        </Container>
      </header>

      <Section>
        <Container>
          <div className="case-study__overview">
            <div>
              <p className="content-label">Overview</p>
              <p className="case-study__overview-text">{study.overview}</p>
            </div>
            <aside>
              <p className="content-label">Context</p>
              <Badge>{study.status}</Badge>
              <p>{study.evidenceNote}</p>
            </aside>
          </div>
        </Container>
      </Section>

      <Section className="case-study__tinted">
        <Container>
          <div className="case-study__two-column">
            <div>
              <p className="content-label">Problem</p>
              <h2>What needed to be engineered</h2>
              <p>{study.problem}</p>
            </div>
            <div>
              <p className="content-label">Engineering contribution</p>
              <h2>My role and contribution</h2>
              <p>{study.contribution}</p>
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <p className="content-label">Architecture</p>
          <h2>System flow</h2>
          <p className="case-study__visual-note">{study.visualLabel}</p>
          <Suspense fallback={<p aria-live="polite">Loading interactive architecture…</p>}>
            <VisualizationForSlug slug={study.slug} />
          </Suspense>
          <ol className="architecture-diagram" aria-label={`${study.title} architecture diagram`}>
            {study.architecture.map((step, stepIndex) => (
              <li key={step.label}>
                <span className="architecture-diagram__number">{String(stepIndex + 1).padStart(2, '0')}</span>
                <div>
                  <strong>{step.label}</strong>
                  <p>{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section className="case-study__tinted">
        <Container>
          <div className="case-study__feature-layout">
            <div>
              <p className="content-label">Features</p>
              <h2>Important system capabilities</h2>
            </div>
            <ul className="case-study__features">
              {study.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <p className="content-label">Engineering decisions</p>
          <h2>Technical choices and constraints</h2>
          <div className="case-study__decisions">
            {study.decisions.map((decision) => (
              <article key={decision.title}>
                <h3>{decision.title}</h3>
                <p>{decision.detail}</p>
              </article>
            ))}
          </div>
          <Divider />
          <div className="case-study__challenges">
            <div>
              <p className="content-label">Challenges</p>
              <h2>Engineering concerns</h2>
              <ul>{study.challenges.map((challenge) => <li key={challenge}>{challenge}</li>)}</ul>
            </div>
            <div>
              <p className="content-label">Learnings</p>
              <h2>Key takeaways</h2>
              <ul>{study.learnings.map((learning) => <li key={learning}>{learning}</li>)}</ul>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="case-study__tinted">
        <Container>
          <p className="content-label">Implementation status</p>
          <h2>Evidence and status</h2>
          <div className="case-study__status">
            {study.implementationStatus.map((item) => (
              <div key={item.label}>
                <strong>{item.label}</strong>
                <Badge>{item.status}</Badge>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <nav className="case-study__pagination" aria-label="Project navigation">
        <Container>
          <Link to={`/projects/${previous.slug}`}>
            <small>Previous</small>
            <span>{previous.title}</span>
          </Link>
          <Link to="/#projects">All projects</Link>
          <Link to={`/projects/${next.slug}`}>
            <small>Next</small>
            <span>{next.title}</span>
          </Link>
        </Container>
      </nav>
    </main>
  )
}
