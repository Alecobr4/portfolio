import './components.css'

type Props = { status: 'available' | 'limited' | 'unavailable'; label: string }

export function StatusIndicator({ status, label }: Props) {
  return (
    <span className="status-indicator" data-status={status}>
      {label}
    </span>
  )
}
