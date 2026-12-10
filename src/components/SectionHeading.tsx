import './components.css'

type Props = { id: string; title: string; eyebrow?: string; level?: 2 | 3 }

export function SectionHeading({ id, title, eyebrow, level = 2 }: Props) {
  const Heading = level === 2 ? 'h2' : 'h3'
  return (
    <div>
      {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
      <Heading id={id} className="section-title font-display text-heading">
        {title}
      </Heading>
    </div>
  )
}
