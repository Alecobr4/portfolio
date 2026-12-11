import { Button } from '../../components/Button'
import { Card } from '../../components/Card'
import { Container } from '../../components/Container'
import { IconButton } from '../../components/IconButton'
import { SectionHeading } from '../../components/SectionHeading'
import { StatusIndicator } from '../../components/StatusIndicator'
import { TechnologyTag } from '../../components/TechnologyTag'
import { resumePaths } from '../../data/contact'
import { profile, projects, skillGroups } from '../../data/portfolio'
import { portfolioCopy, type Locale } from '../../i18n/portfolio'
import { ProjectCard } from './ProjectCard'
import { ContactLinks } from './ContactLinks'
import './portfolio.css'

type Props = {
  locale: Locale
  dark: boolean
  onToggleLocale: () => void
  onToggleTheme: () => void
}

const skillCategories = Object.keys(skillGroups) as (keyof typeof skillGroups)[]

export function PortfolioPage({
  locale,
  dark,
  onToggleLocale,
  onToggleTheme,
}: Props) {
  const copy = portfolioCopy[locale]
  const resumeHref = `${import.meta.env.BASE_URL}${resumePaths[locale]}`
  const alternateLocale = locale === 'es' ? 'en' : 'es'

  return (
    <>
      <a className="skip-link" href="#main">
        {copy.skipLink}
      </a>
      <header id="top" className="portfolio-header">
        <Container className="header-layout">
          <a href="#top" className="portfolio-brand">
            {profile.name}
          </a>
          <div className="header-controls">
            <Button
              variant="secondary"
              aria-label={`${alternateLocale.toUpperCase()} · ${copy.switchLanguage}`}
              onClick={onToggleLocale}
            >
              <span lang={alternateLocale}>
                {alternateLocale.toUpperCase()}
              </span>
            </Button>
            <IconButton
              label={copy.darkTheme}
              aria-pressed={dark}
              onClick={onToggleTheme}
            >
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
            </IconButton>
          </div>
          <nav aria-label={copy.navigation}>
            <ul className="header-nav">
              <li>
                <a href="#projects">{copy.projects}</a>
              </li>
              <li>
                <a href="#background">{copy.background}</a>
              </li>
              <li>
                <a href="#contact">{copy.contact}</a>
              </li>
            </ul>
          </nav>
        </Container>
      </header>

      <main id="main" tabIndex={-1}>
        <Container className="portfolio-layout">
          <section aria-labelledby="profile-title" className="profile-layout">
            <div className="profile-main">
              <p className="portfolio-label">{copy.location}</p>
              <h1
                id="profile-title"
                className="profile-title font-display text-display"
              >
                {profile.name}
              </h1>
              <p className="profile-degree font-display">
                {copy.degree} · ULPGC
              </p>
              <div className="profile-actions">
                <a
                  className="profile-action profile-action-primary"
                  href="#projects"
                >
                  {copy.exploreProjects}
                </a>
                <a className="profile-action" href="#contact">
                  {copy.contactAction}
                </a>
                <a className="profile-action" href={resumeHref} download>
                  {copy.contactLinks.resume}
                </a>
              </div>
            </div>
            <div className="profile-note">
              <div className="profile-mark" aria-hidden="true">
                <span>AS</span>
              </div>
              <StatusIndicator status="available" label={copy.availability} />
              <p className="text-muted">{copy.introduction}</p>
            </div>
          </section>

          <section
            id="projects"
            aria-labelledby="projects-title"
            className="portfolio-section"
          >
            <SectionHeading id="projects-title" title={copy.projects} />
            <div className="projects-grid">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} copy={copy} />
              ))}
            </div>
          </section>

          <section
            id="background"
            aria-labelledby="background-title"
            className="portfolio-section"
          >
            <SectionHeading id="background-title" title={copy.background} />
            <div className="background-grid">
              <Card as="section" aria-labelledby="education-title">
                <SectionHeading
                  id="education-title"
                  title={copy.education}
                  level={3}
                />
                <p className="background-detail">{copy.degree}</p>
                <p className="text-muted">
                  Universidad de Las Palmas de Gran Canaria
                </p>
              </Card>
              <Card as="section" aria-labelledby="experience-title">
                <SectionHeading
                  id="experience-title"
                  title={copy.experience}
                  level={3}
                />
                <p className="background-detail">SIC4Change</p>
                <p>{copy.internship.role}</p>
                <p className="mt-1 font-mono text-detail text-muted">
                  <time dateTime="2025-09">{copy.internship.start}</time>
                  {' – '}
                  <time dateTime="2025-12">{copy.internship.end}</time>
                </p>
                <ul className="mt-3 list-disc space-y-1 ps-5 text-muted">
                  {copy.internship.activities.map((activity) => (
                    <li key={activity}>{activity}</li>
                  ))}
                </ul>
              </Card>
            </div>
          </section>

          <section
            aria-labelledby="technologies-title"
            className="portfolio-section"
          >
            <SectionHeading id="technologies-title" title={copy.technologies} />
            <Card className="technology-panel">
              <dl className="skill-grid">
                {skillCategories.map((category) => (
                  <div key={category}>
                    <dt>{copy.skills[category]}</dt>
                    <dd>
                      <ul className="tag-list">
                        {skillGroups[category].map((technology) => (
                          <li key={technology}>
                            <TechnologyTag>{technology}</TechnologyTag>
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                ))}
              </dl>
            </Card>
          </section>

          <section
            id="contact"
            aria-labelledby="contact-title"
            className="portfolio-section"
          >
            <Card className="contact-panel">
              <div>
                <SectionHeading
                  id="contact-title"
                  title={copy.contactTitle}
                  eyebrow={copy.contact}
                />
                <p className="text-muted">{copy.contactDescription}</p>
              </div>
              <ContactLinks
                labels={copy.contactLinks}
                resumeHref={resumeHref}
                copyEmailLabels={copy.copyEmail}
              />
            </Card>
          </section>
        </Container>
      </main>

      <footer className="portfolio-footer">
        <Container className="footer-layout">
          <p>
            {profile.name} <span>· {copy.location}</span>
          </p>
          <a className="portfolio-link" href="#top">
            {copy.backToTop}
          </a>
        </Container>
      </footer>
    </>
  )
}
