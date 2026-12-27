import { Header } from './components/layout/Header'
import { Container } from './components/layout/Container'
import { Section } from './components/layout/Section'
import { SectionHeading } from './components/shared/SectionHeading'
import { ExperienceTimeline } from './components/shared/ExperienceTimeline'
import { VisionDomainCard } from './components/shared/VisionDomainCard'
import { Badge } from './components/ui/Badge'
import { Card } from './components/ui/Card'
import { Divider } from './components/ui/Divider'
import { TextLink } from './components/ui/TextLink'
import {
  experienceEntries,
  navigationItems,
  projects,
  visionDomains,
} from './data/portfolio'
import { useActiveSection } from './hooks/useActiveSection'
import { useTheme } from './hooks/useTheme'
import { Navigate, Route, Routes } from 'react-router-dom'
import { lazy, Suspense } from 'react'

const CaseStudyPage = lazy(() =>
  import('./pages/CaseStudyPage').then((module) => ({
    default: module.CaseStudyPage,
  })),
)

const AboutSection = lazy(() =>
  import('./components/about/AboutSection').then((module) => ({
    default: module.AboutSection,
  })),
)

const HeroGlobe = lazy(() =>
  import('./components/home/HeroGlobe').then((module) => ({
    default: module.HeroGlobe,
  })),
)

const sectionIds = navigationItems.map((item) => item.id)

const visionDirectionOverrides = [
  {
    title: 'Social & Community Technology',
    theme:
      'I want to help software strengthen communities, participation and access to essential social services. Inspiration: Ushahidi and Mastodon.',
    areas: [
      'Community information and civic-support platforms',
      'Inclusive access to public and community resources',
      'Tools for collaboration, volunteering and mutual support',
      'Transparent, locally relevant digital services',
      'Accessible workflows for underserved communities',
    ],
    considerations: [
      'Human-centered participation',
      'Trust and responsible data use',
      'Accessibility and digital inclusion',
      'Local context and language',
      'Long-term community stewardship',
    ],
  },
  {
    title: 'Health & Medicine Technology',
    theme:
      'I want to support clearer, safer and more accessible healthcare experiences—always with humility around clinical responsibility. Inspiration: OpenMRS and Bahmni.',
    areas: [
      'Patient-facing information and navigation platforms',
      'Healthcare workflow and administrative tools',
      'Appointment and care-information management',
      'Accessible health communication interfaces',
      'Secure, reliable digital health systems',
    ],
    considerations: [
      'Privacy and security by design',
      'Human oversight and clear accountability',
      'Reliability and fail-safe behavior',
      'Role-based access and sensitive data handling',
      'Responsible use of health information',
    ],
  },
  {
    title: 'Education Technology',
    theme:
      'I want to help education become more accessible, understandable and adaptable to how people actually learn. Inspiration: Moodle, Khan Academy and Open edX.',
    areas: [
      'Learning and progress-tracking platforms',
      'Interactive and inclusive learning experiences',
      'Assessment and practice tools',
      'Open educational resource discovery',
      'Teacher and learner workflow applications',
    ],
    considerations: [
      'Accessibility and equitable access',
      'Learner agency and clear feedback',
      'Responsible use of learner data',
      'Scalable, maintainable architecture',
      'Evidence-informed learning workflows',
    ],
  },
] as const

export function HomePage() {
  const visionDirections = visionDomains.map((domain, index) => ({
    ...domain,
    ...visionDirectionOverrides[index],
  }))

  return (
    <div className="portfolio">
      <main id="main-content">
        <Section id="home" className="hero-section" aria-labelledby="hero-title">
          <Container>
            <div className="hero-layout">
              <div className="hero-copy">
                <p className="hero-kicker">Full-Stack Software Engineer</p>
                <h1 id="hero-title">Building thoughtful software for real-world problems.</h1>
                <p className="hero-introduction">
                  I'm Nirmal Kumar, a Full-Stack Software Engineer with approximately
                  five years of experience building web applications, enterprise
                  workflows and data-driven systems using modern JavaScript technologies.
                </p>
                <p className="hero-support">
                  My engineering experience spans enterprise applications, HRMS, ERP
                  and IoT-based monitoring systems. I'm interested in creating reliable,
                  maintainable software that solves meaningful problems.
                </p>
                <div className="hero-actions">
                  <a className="button button--primary" href="#projects">
                    Explore My Work
                  </a>
                  <a className="button button--secondary" href="#contact">
                    Get In Touch
                  </a>
                  <a className="button button--ghost" href="/Nirmal-Kumar-Resume.txt" download>
                    Download Resume
                  </a>
                </div>
              </div>
              <aside className="hero-visual" aria-label="Conceptual engineering network visualization">
                <Suspense fallback={<div className="hero-visual__loading" aria-live="polite">Loading visualization…</div>}>
                  <HeroGlobe />
                </Suspense>
              </aside>
            </div>
          </Container>
        </Section>

        <Section id="about" aria-labelledby="about-profile-heading">
          <Container>
            <Suspense fallback={<div aria-live="polite">Loading About section…</div>}>
              <AboutSection />
            </Suspense>
          </Container>
        </Section>

        <Section id="experience" className="experience-preview" aria-labelledby="experience-heading">
          <Container>
            <SectionHeading
              id="experience-heading"
              eyebrow="Experience"
              title="Professional experience across enterprise and monitoring systems."
              description="Chronological experience spanning privacy-focused applications, ERP, monitoring and HRMS development."
            />
            <ExperienceTimeline entries={experienceEntries} />
          </Container>
        </Section>

        <Section id="projects" aria-labelledby="projects-heading">
          <Container>
            <SectionHeading
              id="projects-heading"
              eyebrow="Selected work"
              title="Projects shaped by architecture and operations."
              description="A concise view of independent and professional work."
            />
            <div className="projects-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.name}>
                  <div className="project-card__top">
                    <Badge>{project.type}</Badge>
                    <p className="project-card__number" aria-hidden="true">
                      {String(projects.indexOf(project) + 1).padStart(2, '0')}
                    </p>
                  </div>
                  <h3>{project.name}</h3>
                  <p className="project-card__description">{project.description}</p>
                  <div className="project-card__technologies" aria-label="Technology stack">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                  <Divider />
                  <ul className="project-card__highlights">
                    {project.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                  <a className="case-study-action" href={`/projects/${project.slug}`}>
                    View Case Study <span>Open</span>
                  </a>
                </article>
              ))}
            </div>
          </Container>
        </Section>

        <Section id="vision" className="vision-preview" aria-labelledby="vision-heading">
          <Container>
            <SectionHeading
              id="vision-heading"
              eyebrow="A long-term direction"
              title="Where I Want My Work to Matter"
              description="My first and enduring aim is to contribute to software that improves social participation, human health and the way people learn."
            />
            <p className="vision-preview__narrative">
              I see software as a craft of responsibility: not merely making systems
              work, but asking for whom they work, what barriers they remove and
              whose trust they carry. Social, health and education systems demand
              patience, listening and humility. They are real ambitions for long-term
              involvement—not a claim of established domain expertise today, but a
              commitment to learn deeply, collaborate ethically and earn relevance
              through useful work.
              The named software is inspiration for study and comparison—not an
              affiliation, endorsement or claim of expertise with those platforms.
            </p>
            <div className="vision-domain-grid">
              {visionDirections.map((domain, index) => (
                <VisionDomainCard key={domain.title} domain={domain} index={index} />
              ))}
            </div>
            <div className="vision-preview__closing">
              <p>
                The through-line is simple: understand people before prescribing
                systems, protect dignity and data, design for access, remain honest
                about limitations and build foundations that can evolve with the
                communities they serve.
              </p>
              <TextLink href="#contact">Start a meaningful conversation</TextLink>
            </div>
          </Container>
        </Section>

        <Section id="contact" className="contact-preview" aria-labelledby="contact-heading">
          <Container>
            <div className="contact-layout">
              <SectionHeading
                id="contact-heading"
                eyebrow="Contact"
                title="Let's build something useful."
                description="Open to engineering opportunities, full-stack development collaborations and meaningful product engineering discussions."
              />
              <Card>
                <p className="content-label">Profile placeholders</p>
                <h3>Contact details</h3>
                <p>Email: <strong>Placeholder — add your professional email</strong></p>
                <p>LinkedIn: <strong>Placeholder — add profile URL</strong></p>
                <p>GitHub: <strong>Placeholder — add profile URL</strong></p>
                <a className="button button--secondary" href="#home">
                  Return to top
                </a>
              </Card>
            </div>
          </Container>
        </Section>
      </main>
    </div>
  )
}

function App() {
  const { theme, toggleTheme } = useTheme()
  const activeSection = useActiveSection(sectionIds)

  return (
    <div className="portfolio">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header
        items={navigationItems}
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/projects/:slug"
          element={
            <Suspense fallback={<main id="main-content" className="route-loading">Loading project…</main>}>
              <CaseStudyPage />
            </Suspense>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}

export default App
