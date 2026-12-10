import { useEffect, useState } from 'react'
import { Button } from '../../components/Button'
import { Card } from '../../components/Card'
import { Container } from '../../components/Container'
import { IconButton } from '../../components/IconButton'
import { SectionHeading } from '../../components/SectionHeading'
import { StatusIndicator } from '../../components/StatusIndicator'
import { TechnologyTag } from '../../components/TechnologyTag'
import { availability, colorSwatches, technologies } from './content'
import './design-system.css'

function ThemeIcon({ dark }: { dark: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    >
      {dark ? (
        <path d="M20.5 14.5A8.6 8.6 0 0 1 9.5 3.5a8.6 8.6 0 1 0 11 11Z" />
      ) : (
        <>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
        </>
      )}
    </svg>
  )
}

export function DesignSystemPage() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const [feedback, setFeedback] = useState('')
  const dark = theme === 'dark'

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    return () => {
      delete document.documentElement.dataset.theme
    }
  }, [theme])

  return (
    <>
      <header className="specimen-header border-b border-divider">
        <Container className="flex items-center justify-between gap-4 py-3">
          <p className="specimen-brand">
            <span className="brand-mark" aria-hidden="true" />
            Sistema de diseño
          </p>
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="theme-label font-mono text-detail text-muted"
            >
              {dark ? 'Oscuro' : 'Claro'}
            </span>
            <IconButton
              label="Tema oscuro"
              aria-pressed={dark}
              onClick={() => setTheme(dark ? 'light' : 'dark')}
            >
              <ThemeIcon dark={dark} />
            </IconButton>
          </div>
        </Container>
      </header>

      <main>
        <Container className="pb-section">
          <div className="intro-grid py-section">
            <div className="intro-copy">
              <p className="specimen-kicker">Sistema visual / v.01</p>
              <h1 className="display-title font-display text-display">
                Ivory <span>&amp;</span> Forest
              </h1>
              <p className="intro-description text-muted">
                Paleta, tipografía y componentes para un portfolio de
                ingeniería.
              </p>
            </div>

            <Card
              as="section"
              aria-labelledby="bento-title"
              className="feature-card"
            >
              <div className="feature-art" aria-hidden="true">
                <div className="feature-orbits" />
              </div>
              <p className="feature-label font-mono text-detail">Composición</p>
              <div className="feature-caption">
                <h2 id="bento-title" className="font-display text-heading">
                  Retícula Bento
                </h2>
                <p>Una pieza principal y módulos de apoyo.</p>
              </div>
            </Card>
          </div>

          <div className="specimen-grid">
            <Card
              as="section"
              aria-labelledby="palette-title"
              className="palette-card"
            >
              <SectionHeading id="palette-title" title="Paleta cromática" />
              <ul className="swatch-grid">
                {colorSwatches.map(({ name, token }) => (
                  <li key={token}>
                    <span
                      className="color-swatch"
                      style={{ backgroundColor: `var(${token})` }}
                      aria-hidden="true"
                    />
                    <span className="swatch-name">{name}</span>
                    <code className="swatch-value">
                      <SwatchValue token={token} />
                    </code>
                  </li>
                ))}
              </ul>
            </Card>

            <Card
              as="section"
              aria-labelledby="typography-title"
              className="type-card"
            >
              <SectionHeading id="typography-title" title="Tipografía" />
              <dl className="type-specimens">
                <div>
                  <dt className="font-mono text-detail text-muted">
                    Space Grotesk · Titulares
                  </dt>
                  <dd className="type-sample font-display text-sample">
                    Ingeniería visible
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-detail text-muted">
                    Manrope · Texto e interfaz
                  </dt>
                  <dd className="font-sans">De la idea al detalle.</dd>
                </div>
                <div>
                  <dt className="font-mono text-detail text-muted">
                    IBM Plex Mono · Detalles
                  </dt>
                  <dd className="font-mono">build: production</dd>
                </div>
              </dl>
            </Card>

            <Card
              as="section"
              aria-labelledby="actions-title"
              className="actions-card"
            >
              <SectionHeading id="actions-title" title="Botones" />
              <div className="control-row">
                <Button
                  onClick={() => setFeedback('Acción principal activada.')}
                >
                  Principal
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => setFeedback('Acción secundaria activada.')}
                >
                  Secundario
                </Button>
                <Button
                  variant="quiet"
                  onClick={() => setFeedback('Acción discreta activada.')}
                >
                  Discreto
                </Button>
                <Button disabled>Deshabilitado</Button>
              </div>
              <p
                className="feedback-message text-label text-muted"
                role="status"
              >
                {feedback || 'Usa Tab para ver el foco de cada botón.'}
              </p>
            </Card>

            <Card
              as="section"
              aria-labelledby="technology-title"
              className="technology-card"
            >
              <SectionHeading
                id="technology-title"
                title="Etiquetas técnicas"
              />
              <ul className="control-row">
                {technologies.map((technology) => (
                  <li key={technology}>
                    <TechnologyTag>{technology}</TechnologyTag>
                  </li>
                ))}
              </ul>
            </Card>

            <Card
              as="section"
              aria-labelledby="status-title"
              className="status-card"
            >
              <SectionHeading id="status-title" title="Disponibilidad" />
              <ul className="status-list">
                {availability.map((item) => (
                  <li key={item.status}>
                    <StatusIndicator {...item} />
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </Container>
      </main>
    </>
  )
}

function SwatchValue({
  token,
}: {
  token: (typeof colorSwatches)[number]['token']
}) {
  const [value] = useState(() =>
    getComputedStyle(document.documentElement).getPropertyValue(token).trim(),
  )
  return value.toUpperCase()
}
