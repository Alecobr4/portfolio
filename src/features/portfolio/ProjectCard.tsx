import { Card } from '../../components/Card'
import { SectionHeading } from '../../components/SectionHeading'
import { TechnologyTag } from '../../components/TechnologyTag'
import type { Project } from '../../data/portfolio'
import type { PortfolioCopy } from '../../i18n/portfolio'
import { ProjectGallery } from './ProjectGallery'

type Props = {
  project: Project
  copy: Pick<
    PortfolioCopy,
    'projectDetails' | 'repository' | 'gallery' | 'openImage'
  >
}

export function ProjectCard({ project, copy }: Props) {
  const { description, captions, kind } = copy.projectDetails[project.id]
  const headingId = `project-${project.id}`

  return (
    <Card
      as="article"
      aria-labelledby={headingId}
      className={`project-card project-${project.id} p-0!`}
    >
      <div className="project-content">
        <SectionHeading
          id={headingId}
          level={3}
          title={project.name}
          eyebrow={kind}
        />
        <p className="text-muted">{description}</p>
        <ul className="tag-list">
          {project.technologies.map((technology) => (
            <li key={technology}>
              <TechnologyTag>{technology}</TechnologyTag>
            </li>
          ))}
        </ul>
        <a className="portfolio-link" href={project.repository}>
          {copy.repository}
          <span className="sr-only"> · {project.name}</span>
        </a>
      </div>
      <ProjectGallery
        project={project}
        captions={captions}
        label={copy.gallery}
        openImage={copy.openImage}
      />
    </Card>
  )
}
