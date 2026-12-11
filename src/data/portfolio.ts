export type Screenshot = { src: string; width: number; height: number }

export type Project = {
  id: 'pitchiq' | 'cafeteria'
  name: string
  repository: string
  technologies: readonly string[]
  screenshots: readonly [Screenshot, ...Screenshot[]]
}

export const profile = {
  name: 'Alejandro Santana',
}

function pitchScreenshot(file: string): Screenshot {
  return { src: `projects/pitchiq/${file}.png.png`, width: 780, height: 1688 }
}

export const projects: readonly Project[] = [
  {
    id: 'pitchiq',
    name: 'PitchIQ',
    repository: 'https://github.com/Alecobr4/PitchIQ_',
    technologies: ['Flutter', 'Python', 'Firebase', 'ETL', 'Gemini'],
    screenshots: [
      pitchScreenshot('match-predictions'),
      pitchScreenshot('fixture-browser'),
      pitchScreenshot('team-statistics'),
      pitchScreenshot('player-statistics'),
      pitchScreenshot('pitchiq-bot'),
    ],
  },
  {
    id: 'cafeteria',
    name: 'Bot Cafetería',
    repository: 'https://github.com/Alecobr4/bot-cafeteria',
    technologies: ['Python', 'Telegram', 'OpenAI', 'Function Calling'],
    screenshots: [
      { src: 'projects/bot-cafeteria/bot2.png', width: 966, height: 571 },
      { src: 'projects/bot-cafeteria/bot1.png', width: 707, height: 335 },
    ],
  },
]

export const skillGroups = {
  languages: ['Python', 'Java', 'JavaScript', 'TypeScript', 'Dart'],
  frontend: ['React', 'Flutter', 'HTML', 'CSS'],
  backend: ['Node.js', 'Firebase', 'Firestore', 'REST APIs', 'ETL'],
  systems: ['Git', 'GitHub', 'Linux'],
  ai: ['Gemini', 'OpenAI', 'Function Calling'],
} as const
