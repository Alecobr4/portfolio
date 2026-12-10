import type { ComponentPropsWithoutRef } from 'react'
import './components.css'

type Props = ComponentPropsWithoutRef<'button'> & {
  variant?: 'primary' | 'secondary' | 'quiet'
}

export function Button({
  variant = 'primary',
  type = 'button',
  className = '',
  ...props
}: Props) {
  return (
    <button
      {...props}
      type={type}
      className={`button ${className}`}
      data-variant={variant}
    />
  )
}
