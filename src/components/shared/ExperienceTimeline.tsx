import type { ExperienceEntry } from '../../data/portfolio'

type ExperienceTimelineProps = {
  entries: readonly ExperienceEntry[]
}

export function ExperienceTimeline({ entries }: ExperienceTimelineProps) {
  return (
    <ol className="experience-timeline">
      {entries.map((entry) => (
        <li className="experience-timeline__item" key={`${entry.employer}-${entry.period}`}>
          <div className="experience-timeline__marker" aria-hidden="true" />
          <article className="experience-timeline__entry">
            <header>
              <p className="experience-timeline__period">{entry.period}</p>
              <h3>{entry.employer}</h3>
              <p className="experience-timeline__designation">{entry.designation}</p>
            </header>
            <p className="experience-timeline__description">{entry.description}</p>
            <ul className="experience-timeline__areas" aria-label={`${entry.employer} experience areas`}>
              {entry.areas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </article>
        </li>
      ))}
    </ol>
  )
}
