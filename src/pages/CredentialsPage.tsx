import { PageMeta } from '../components/PageMeta'

export function CredentialsPage() {
  return (
    <main id="main-content" className="page-main shell">
      <PageMeta
        title="Credentials"
        description="A transparent record of certifications and courses documented in Nirmal Kumar's portfolio."
      />
      <header className="page-intro">
        <p className="eyebrow">Certifications / 04</p>
        <h1>Credentials, <em>without guesswork.</em></h1>
        <p>Only completed credentials that can be supported by the available portfolio materials belong here.</p>
      </header>
      <section className="credentials-empty" aria-labelledby="credentials-status">
        <p className="eyebrow">Current record</p>
        <h2 id="credentials-status">No verified credentials are listed.</h2>
        <p>The existing portfolio materials do not document certifications, completed courses, in-progress learning or professional awards. This page will stay concise until there is something verifiable to add.</p>
      </section>
    </main>
  )
}
