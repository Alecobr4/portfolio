import { useState } from 'react'
import { Button } from '../../components/Button'
import type { Project, Screenshot } from '../../data/portfolio'

type Props = {
  project: Project
  captions: readonly string[]
  label: string
  openImage: string
}

function screenshotUrl(screenshot: Screenshot) {
  return `${import.meta.env.BASE_URL}${screenshot.src}`
}

function ScreenshotImage({
  screenshot,
  alt,
}: {
  screenshot: Screenshot
  alt: string
}) {
  return (
    <img
      src={screenshotUrl(screenshot)}
      width={screenshot.width}
      height={screenshot.height}
      alt={alt}
      loading="lazy"
      decoding="async"
    />
  )
}

export function ProjectGallery({ project, captions, label, openImage }: Props) {
  const [selected, setSelected] = useState(0)
  const { screenshots } = project
  const active = screenshots[selected]
  const caption = captions[selected]
  const galleryLabel = `${label} · ${project.name}`

  if (project.id === 'cafeteria') {
    return (
      <div
        className="conversation-gallery"
        role="group"
        aria-label={galleryLabel}
      >
        {screenshots.map((screenshot, index) => (
          <figure key={screenshot.src}>
            <a
              href={screenshotUrl(screenshot)}
              aria-label={`${openImage} · ${captions[index]}`}
            >
              <ScreenshotImage screenshot={screenshot} alt="" />
            </a>
            <figcaption>{captions[index]}</figcaption>
          </figure>
        ))}
      </div>
    )
  }

  return (
    <div className="pitch-gallery" role="group" aria-label={galleryLabel}>
      <div className="device-stage">
        <div className="device-frame device-side" aria-hidden="true">
          <ScreenshotImage
            screenshot={screenshots[(selected + 1) % screenshots.length]}
            alt=""
          />
        </div>
        <a
          className="device-frame device-primary"
          href={screenshotUrl(active)}
          aria-label={`${openImage} · ${caption}`}
        >
          <ScreenshotImage screenshot={active} alt="" />
        </a>
        <div className="device-frame device-side" aria-hidden="true">
          <ScreenshotImage
            screenshot={screenshots[(selected + 2) % screenshots.length]}
            alt=""
          />
        </div>
      </div>
      <div className="gallery-controls">
        <p className="gallery-caption" role="status">
          {caption}
        </p>
        <div className="gallery-options">
          {screenshots.map((screenshot, index) => (
            <Button
              key={screenshot.src}
              variant={index === selected ? 'primary' : 'secondary'}
              aria-pressed={index === selected}
              aria-label={`${String(index + 1).padStart(2, '0')} · ${captions[index]}`}
              onClick={() => setSelected(index)}
            >
              {String(index + 1).padStart(2, '0')}
            </Button>
          ))}
        </div>
      </div>
    </div>
  )
}
