import { useEffect, useRef, useState } from 'react'
import { IconButton } from '../../components/IconButton'

export type CopyEmailLabels = {
  label: string
  copied: string
  failed: string
}

export function CopyEmailButton({
  address,
  labels,
}: {
  address: string
  labels: CopyEmailLabels
}) {
  const [feedback, setFeedback] = useState<'copied' | 'failed' | null>(null)
  const timeout = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timeout.current), [])

  async function copyEmail() {
    let result: 'copied' | 'failed'
    try {
      await navigator.clipboard.writeText(address)
      result = 'copied'
    } catch {
      result = 'failed'
    }

    window.clearTimeout(timeout.current)
    setFeedback(result)
    timeout.current = window.setTimeout(() => setFeedback(null), 3000)
  }

  return (
    <span className="copy-email">
      <IconButton label={labels.label} onClick={copyEmail}>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        >
          <rect x="8" y="8" width="12" height="12" rx="2" />
          <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
        </svg>
      </IconButton>
      <span className="copy-email-feedback" role="status">
        {feedback && labels[feedback]}
      </span>
    </span>
  )
}
