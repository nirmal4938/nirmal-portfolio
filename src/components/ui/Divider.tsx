import type { HTMLAttributes } from 'react'

type DividerProps = HTMLAttributes<HTMLHRElement>

export function Divider(props: DividerProps) {
  return <hr className="divider" {...props} />
}
