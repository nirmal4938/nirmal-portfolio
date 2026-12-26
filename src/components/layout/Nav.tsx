import type { AnchorHTMLAttributes, HTMLAttributes } from 'react'

export function Nav(props: HTMLAttributes<HTMLElement>) {
  return <nav aria-label="Primary" {...props} />
}

export function NavLink({
  className = '',
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a className={`text-link ${className}`.trim()} {...props} />
}
