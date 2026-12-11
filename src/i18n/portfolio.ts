import type { Project, skillGroups } from '../data/portfolio'
import type { ContactChannel } from '../data/contact'

export type Locale = 'es' | 'en'

type ProjectCopy = {
  kind: string
  description: string
  captions: readonly string[]
}

export type PortfolioCopy = {
  skipLink: string
  navigation: string
  projects: string
  background: string
  contact: string
  switchLanguage: string
  darkTheme: string
  location: string
  degree: string
  introduction: string
  availability: string
  projectDetails: Record<Project['id'], ProjectCopy>
  exploreProjects: string
  contactAction: string
  gallery: string
  openImage: string
  skills: Record<keyof typeof skillGroups, string>
  repository: string
  education: string
  experience: string
  internship: {
    role: string
    start: string
    end: string
    activities: readonly string[]
  }
  technologies: string
  contactTitle: string
  contactDescription: string
  contactLinks: Record<ContactChannel, string>
  copyEmail: { label: string; copied: string; failed: string }
  backToTop: string
}

export const portfolioCopy: Record<Locale, PortfolioCopy> = {
  es: {
    skipLink: 'Saltar al contenido',
    navigation: 'Navegación principal',
    projects: 'Proyectos destacados',
    background: 'Trayectoria',
    contact: 'Contacto',
    switchLanguage: 'Cambiar a inglés',
    darkTheme: 'Tema oscuro',
    location: 'Gran Canaria, España',
    degree: 'Graduado en Ingeniería Informática',
    introduction:
      'Busco oportunidades en desarrollo de software, sistemas y consultoría tecnológica. También me interesa la inteligencia artificial aplicada.',
    availability: 'Abierto a oportunidades profesionales',
    projectDetails: {
      pitchiq: {
        kind: 'Trabajo de fin de grado',
        description:
          'Aplicación móvil de análisis futbolístico. Integra procesos ETL, predicciones estadísticas y un asistente basado en Gemini.',
        captions: [
          'Predicciones de partido',
          'Explorador de partidos',
          'Estadísticas de equipos',
          'Estadísticas de jugadores',
          'Asistente de PitchIQ',
        ],
      },
      cafeteria: {
        kind: 'Prototipo experimental',
        description:
          'Asistente para Telegram desarrollado con Python y OpenAI. Explora el uso de Function Calling para ejecutar acciones desde una conversación.',
        captions: [
          'Reservas · El asistente utiliza el contexto de la cafetería para responder a solicitudes de reserva.',
          'Memoria y consulta · El bot recuerda el nombre y responde sobre precios y mascotas.',
        ],
      },
    },
    exploreProjects: 'Explorar proyectos',
    contactAction: 'Contactar',
    gallery: 'Capturas del proyecto',
    openImage: 'Ver a tamaño completo',
    skills: {
      languages: 'Lenguajes',
      frontend: 'Frontend y móvil',
      backend: 'Backend y datos',
      systems: 'Herramientas y sistemas',
      ai: 'IA aplicada',
    },
    repository: 'Ver en GitHub',
    education: 'Formación',
    experience: 'Experiencia',
    internship: {
      role: 'Informático en prácticas · Departamento IT',
      start: 'septiembre de 2025',
      end: 'diciembre de 2025',
      activities: [
        'Desarrollo de una aplicación con Firebase Studio.',
        'Implementación de la autenticación de usuarios con Firebase Auth y gestión de bases de datos con Firestore.',
        'Participación en reuniones semanales de seguimiento y coordinación técnica.',
      ],
    },
    technologies: 'Tecnologías y competencias',
    contactTitle: 'Hablemos',
    contactDescription:
      'Estoy abierto a oportunidades laborales en el sector tecnológico.',
    contactLinks: {
      github: 'GitHub',
      linkedin: 'LinkedIn',
      email: 'Correo electrónico',
      resume: 'Descargar CV',
    },
    copyEmail: {
      label: 'Copiar dirección de correo',
      copied: 'Dirección copiada',
      failed: 'No se pudo copiar',
    },
    backToTop: 'Volver arriba',
  },
  en: {
    skipLink: 'Skip to content',
    navigation: 'Main navigation',
    projects: 'Featured projects',
    background: 'Background',
    contact: 'Contact',
    switchLanguage: 'Switch to Spanish',
    darkTheme: 'Dark theme',
    location: 'Gran Canaria, Spain',
    degree: 'Computer Engineering graduate',
    introduction:
      'I’m looking for opportunities in software development, systems and technology consulting. I’m also interested in applied AI.',
    availability: 'Open to professional opportunities',
    projectDetails: {
      pitchiq: {
        kind: 'Final degree project',
        description:
          'A mobile app for football analysis. It brings together ETL pipelines, statistical predictions and a Gemini-powered assistant.',
        captions: [
          'Match predictions',
          'Match browser',
          'Team statistics',
          'Player statistics',
          'PitchIQ assistant',
        ],
      },
      cafeteria: {
        kind: 'Experimental prototype',
        description:
          'A Telegram assistant built with Python and OpenAI. It explores using function calling to take actions from a conversation.',
        captions: [
          'Bookings · The assistant uses the café’s context to respond to booking requests.',
          'Memory and information · The bot recalls the name and answers questions about prices and pets.',
        ],
      },
    },
    exploreProjects: 'Explore projects',
    contactAction: 'Get in touch',
    gallery: 'Project screenshots',
    openImage: 'View full size',
    skills: {
      languages: 'Languages',
      frontend: 'Frontend and mobile',
      backend: 'Backend and data',
      systems: 'Tools and systems',
      ai: 'Applied AI',
    },
    repository: 'View on GitHub',
    education: 'Education',
    experience: 'Experience',
    internship: {
      role: 'IT Intern · IT Department',
      start: 'September 2025',
      end: 'December 2025',
      activities: [
        'Developed an application using Firebase Studio.',
        'Implemented user authentication with Firebase Auth and managed databases with Firestore.',
        'Took part in weekly progress and technical coordination meetings.',
      ],
    },
    technologies: 'Technologies and skills',
    contactTitle: 'Let’s talk',
    contactDescription:
      'I’m open to job opportunities in the technology sector.',
    contactLinks: {
      github: 'GitHub',
      linkedin: 'LinkedIn',
      email: 'Email',
      resume: 'Download résumé',
    },
    copyEmail: {
      label: 'Copy email address',
      copied: 'Email address copied',
      failed: 'Could not copy',
    },
    backToTop: 'Back to top',
  },
}
