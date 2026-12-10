import type { ReactNode } from 'react'

export function TechnologyTag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex rounded-pill border border-divider bg-subtle px-3 py-1 font-mono text-detail text-foreground">
      {children}
    </span>
  )
}
