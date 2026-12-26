import type { VisionDomain } from '../../data/portfolio'

type VisionDomainCardProps = {
  domain: VisionDomain
  index: number
}

export function VisionDomainCard({ domain, index }: VisionDomainCardProps) {
  return (
    <article className="vision-domain-card" tabIndex={0}>
      <header className="vision-domain-card__header">
        <span className="vision-domain-card__index" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="vision-domain-card__icon" aria-hidden="true">
          {domain.icon === 'culture' ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M3 21h18M5 21V10l7-5 7 5v11M8 21v-7h8v7M8 10h8" />
            </svg>
          ) : domain.icon === 'healthcare' ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.7-7.5 1.1-1.1a5.5 5.5 0 0 0 0-7.8Z" />
              <path d="M8 12h8M12 8v8" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V5H6.5A2.5 2.5 0 0 0 4 7.5v12Z" />
              <path d="M8 7h8M8 11h6" />
            </svg>
          )}
        </span>
      </header>
      <h3>{domain.title}</h3>
      <p className="vision-domain-card__theme">{domain.theme}</p>
      <div className="vision-domain-card__detail">
        <p className="vision-domain-card__label">Areas to explore</p>
        <ul>
          {domain.areas.map((area) => (
            <li key={area}>{area}</li>
          ))}
        </ul>
      </div>
      <div className="vision-domain-card__detail">
        <p className="vision-domain-card__label">Engineering considerations</p>
        <ul>
          {domain.considerations.map((consideration) => (
            <li key={consideration}>{consideration}</li>
          ))}
        </ul>
      </div>
    </article>
  )
}
