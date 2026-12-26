import { Header } from './components/layout/Header'
import { Container } from './components/layout/Container'
import { Section } from './components/layout/Section'
import { SectionHeading } from './components/shared/SectionHeading'
import { ExperienceTimeline } from './components/shared/ExperienceTimeline'
import { SkillCategory } from './components/shared/SkillCategory'
import { VisionDomainCard } from './components/shared/VisionDomainCard'
import { Badge } from './components/ui/Badge'
import { Card } from './components/ui/Card'
import { Divider } from './components/ui/Divider'
import { TextLink } from './components/ui/TextLink'
import {
  engineeringPrinciples,
  engineeringSkillCategories,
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

const sectionIds = navigationItems.map((item) => item.id)

export function HomePage() {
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
              <aside className="hero-summary" aria-label="Professional summary">
                <p className="hero-summary__label">Core focus</p>
                <p>MERN stack</p>
                <p>TypeScript</p>
                <p>Product engineering</p>
                <Divider />
                <p className="hero-summary__meta">Approximately 5 years of experience</p>
              </aside>
            </div>
          </Container>
        </Section>

        <Section id="about" aria-labelledby="about-heading">
          <Container>
            <SectionHeading
              id="about-heading"
              eyebrow="About"
              title="My approach to software engineering."
              description="A first-person view of my work across application development, enterprise workflows and database-driven systems."
            />
            <div className="about-story">
              <p className="about-story__lead">
                I am a Full-Stack Software Engineer who has spent approximately five
                years building web applications for real operational contexts.
              </p>
              <div className="about-story__copy">
                <p>
                  My work has brought me across frontend and backend development,
                  from React interfaces and enterprise workflows to Node.js APIs,
                  databases and integrations. This range has helped me understand how
                  application decisions on one side of a system affect the other.
                </p>
                <p>
                  I have worked on enterprise applications, HRMS and ERP systems,
                  as well as SCADA and IoT monitoring applications. These environments
                  require attention to user workflows, data movement, authorization
                  and reliable behavior—not just individual screens.
                </p>
                <p>
                  I approach engineering problems by understanding the workflow,
                  the data involved and the people who depend on the software. I
                  prefer clear architectures, maintainable components and predictable
                  APIs that can be understood and changed responsibly.
                </p>
              </div>
            </div>

            <div className="skills-section">
              <div className="skills-section__heading">
                <p className="content-label">Engineering capabilities</p>
                <h2>Skills organized by the work they support.</h2>
              </div>
              <div className="skills-grid">
                {engineeringSkillCategories.map((category) => (
                  <SkillCategory key={category.name} category={category} />
                ))}
              </div>
            </div>

            <div className="engineering-philosophy">
              <div>
                <p className="content-label">Engineering philosophy</p>
                <h2>Practical principles for dependable software.</h2>
              </div>
              <ol>
                {engineeringPrinciples.map((principle, index) => (
                  <li key={principle}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <p>{principle}</p>
                  </li>
                ))}
              </ol>
            </div>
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
              eyebrow="Long-term interests"
              title="Where I Want to Build"
              description="I am interested in applying thoughtful software engineering to domains where technology can improve access, understanding and everyday experiences."
            />
            <p className="vision-preview__narrative">
              This interest extends beyond building interfaces and APIs. I want to
              understand domain-specific problems and design reliable, accessible,
              maintainable software around them. These areas are directions for
              future exploration, not claims of established products or domain
              expertise.
            </p>
            <div className="vision-domain-grid">
              {visionDomains.map((domain, index) => (
                <VisionDomainCard key={domain.title} domain={domain} index={index} />
              ))}
            </div>
            <div className="vision-preview__closing">
              <p>
                Different domains have different constraints, but the engineering
                fundamentals remain important: understanding users, designing clear
                workflows, protecting data and building reliable software that can
                evolve.
              </p>
              <TextLink href="#contact">Discuss engineering opportunities</TextLink>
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
