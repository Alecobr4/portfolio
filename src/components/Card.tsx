import type { ComponentPropsWithoutRef } from 'react'
import './components.css'

type Props = ComponentPropsWithoutRef<'div'> & {
  as?: 'div' | 'section' | 'article'
}

export function Card({ as: Element = 'div', className = '', ...props }: Props) {
  return (
    <Element
      {...props}
      className={`card rounded-panel p-panel shadow-panel ${className}`}
    />
  )
}
