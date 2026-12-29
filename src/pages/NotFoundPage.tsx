import { Link } from 'react-router-dom'
import { PageMeta } from '../components/PageMeta'

export function NotFoundPage() {
  return (
    <main id="main-content" className="page-main shell not-found">
      <PageMeta title="Page not found" description="The requested portfolio page could not be found." />
      <p className="eyebrow">404 / Not found</p>
      <h1>That page <em>isn't here.</em></h1>
      <p>The address may have changed, or the page may not exist.</p>
      <Link className="text-action" to="/">Return home <span aria-hidden="true">↗</span></Link>
    </main>
  )
}
