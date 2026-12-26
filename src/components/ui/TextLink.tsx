import type { AnchorHTMLAttributes } from 'react'

type TextLinkProps = AnchorHTMLAttributes<HTMLAnchorElement>

export function TextLink({ className = '', ...props }: TextLinkProps) {
  return <a className={`text-link ${className}`.trim()} {...props} />
}
