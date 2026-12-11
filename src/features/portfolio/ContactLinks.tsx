import { contact, type ContactChannel } from '../../data/contact'
import { CopyEmailButton, type CopyEmailLabels } from './CopyEmailButton'

const icons: Record<ContactChannel, string> = {
  github:
    'M6 4v11a3 3 0 1 0 3 3M6 7h8a3 3 0 1 0 0-3M6 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
  linkedin: 'M5 10v9M5 5v.1M10 19v-9m0 4a4 4 0 0 1 8 0v5',
  email: 'M3 5h18v14H3zM3 6l9 7 9-7',
  resume: 'M12 3v12m-4-4 4 4 4-4M5 16v4h14v-4',
}

const channels: readonly ContactChannel[] = [
  'github',
  'linkedin',
  'email',
  'resume',
]

export function ContactLinks({
  labels,
  copyEmailLabels,
  resumeHref,
}: {
  labels: Record<ContactChannel, string>
  copyEmailLabels: CopyEmailLabels
  resumeHref: string
}) {
  return (
    <ul className="contact-actions">
      {channels.map((channel) => {
        const href = channel === 'resume' ? resumeHref : contact[channel]
        if (!href) return null

        return (
          <li
            key={channel}
            className={channel === 'email' ? 'email-actions' : undefined}
          >
            <a
              className="contact-link"
              data-channel={channel}
              href={href}
              download={channel === 'resume' || undefined}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d={icons[channel]} />
              </svg>
              {labels[channel]}
            </a>
            {channel === 'email' && (
              <CopyEmailButton
                address={href.slice('mailto:'.length)}
                labels={copyEmailLabels}
              />
            )}
          </li>
        )
      })}
    </ul>
  )
}
