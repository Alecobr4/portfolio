import type { ComponentPropsWithoutRef } from 'react'
import './components.css'

export function Container({
  className = '',
  ...props
}: ComponentPropsWithoutRef<'div'>) {
  return (
    <div
      {...props}
      className={`layout-container mx-auto px-gutter ${className}`}
    />
  )
}
