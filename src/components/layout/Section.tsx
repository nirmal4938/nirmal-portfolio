import type { HTMLAttributes } from 'react'

type SectionProps = HTMLAttributes<HTMLElement>

export function Section({ className = '', ...props }: SectionProps) {
  return <section className={`section ${className}`.trim()} {...props} />
}
