import { useEffect } from 'react'

type PageMetaProps = {
  title: string
  description: string
}

export function PageMeta({ title, description }: PageMetaProps) {
  useEffect(() => {
    document.title = `${title} | Nirmal Kumar`
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', `${title} | Nirmal Kumar`)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description)
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', `${title} | Nirmal Kumar`)
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', description)
  }, [description, title])

  return null
}
