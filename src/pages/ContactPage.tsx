import { PageMeta } from '../components/PageMeta'
import { githubProfile } from '../data/site'

export function ContactPage() {
  return (
    <main id="main-content" className="page-main shell contact-page">
      <PageMeta
        title="Contact"
        description="Contact Nirmal Kumar about full-stack software engineering, application development and professional opportunities."
      />
      <header className="page-intro">
        <p className="eyebrow">Contact / 05</p>
        <h1>Let's talk about <em>useful software.</em></h1>
        <p>For engineering opportunities, application development or a thoughtful conversation about building software, reach out through my public GitHub profile.</p>
      </header>
      <section className="contact-method" aria-labelledby="contact-github-title">
        <p className="eyebrow">Elsewhere</p>
        <h2 id="contact-github-title">Find me on GitHub.</h2>
        <p>My public profile is the only professional contact link verified in the current portfolio materials.</p>
        <a className="text-action text-action--primary" href={githubProfile} target="_blank" rel="noreferrer">Visit GitHub profile <span aria-hidden="true">↗</span></a>
      </section>
    </main>
  )
}
