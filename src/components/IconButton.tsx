import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { Button } from './Button'

type Props = Omit<
  ComponentPropsWithoutRef<typeof Button>,
  'children' | 'aria-label'
> & {
  label: string
  children: ReactNode
}

export function IconButton({
  label,
  children,
  className = '',
  variant = 'secondary',
  ...props
}: Props) {
  return (
    <Button
      {...props}
      variant={variant}
      aria-label={label}
      className={`icon-button ${className}`}
    >
      <span aria-hidden="true">{children}</span>
    </Button>
  )
}
