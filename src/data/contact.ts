import type { Locale } from '../i18n/portfolio'

export type ContactChannel = 'github' | 'linkedin' | 'email' | 'resume'

export const contact: Readonly<
  Partial<Record<Exclude<ContactChannel, 'resume'>, string>>
> = {
  github: 'https://github.com/Alecobr4',
  linkedin: 'https://www.linkedin.com/in/alejandrosantanamorera',
  email: 'mailto:alesantamorera@gmail.com',
}

export const resumePaths = {
  es: 'cv/cv-es.pdf',
  en: 'cv/cv-en.pdf',
} as const satisfies Record<Locale, string>
