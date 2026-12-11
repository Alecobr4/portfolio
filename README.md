# Professional Portfolio

A React and TypeScript portfolio for Alejandro Santana, a Computer Engineering graduate.

## Features

- Bilingual Spanish and English homepage with light and dark themes. Spanish and light mode are the defaults.
- Responsive Bento layout with featured projects, education, professional experience, skills, availability, and contact information.
- Keyboard-operable PitchIQ screenshot gallery and Bot Cafetería conversation previews.
- GitHub, LinkedIn, email, an email copy control, and localized résumé downloads.

## Technology

The site uses React, strict TypeScript, Vite, Tailwind CSS 4, and npm. ESLint and Prettier enforce code and formatting conventions. Tests use Node’s built-in test runner, React server rendering, and Vite’s module loader.

## Prerequisites

- Node.js 22.13+ within the 22.x release line, or Node.js 24 or newer
- npm 10.9.3 or newer
- Git

## Local development

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Use the checked-in dependency lockfile as the source for reproducible installs.

To verify the production output locally, run `npm run build` followed by `npm run preview`. The latter serves the contents of `dist/`.

## Commands

| Command                | Purpose                                                       |
| ---------------------- | ------------------------------------------------------------- |
| `npm run typecheck`    | Check the application and Vite configuration with TypeScript. |
| `npm run lint`         | Check code with ESLint.                                       |
| `npm test`             | Check rendered portfolio content and accessible controls.     |
| `npm run format:check` | Check formatting with Prettier.                               |
| `npm run format`       | Apply Prettier formatting.                                    |
| `npm run build`        | Type-check and build production assets into `dist/`.          |
| `npm run preview`      | Serve the production build locally after building.            |

## Design system

- `src/styles/tokens.css` owns the Ivory & Forest palette and semantic tokens. Tailwind 4 utilities read those tokens through `@theme inline`. Add shared values there and reuse them in CSS and utilities.
- `src/styles/index.css` defines global styles and keyboard focus. Reduced-motion preferences set the interactive transition duration to zero.
- `src/components` contains shared UI primitives. The standalone design system showcase lives in `src/features/design-system`.
- The homepage defaults to Spanish and light mode. The header controls update `lang` and `data-theme` on the document root for the current page session.
- Space Grotesk and Manrope use one Latin variable WOFF2 each. IBM Plex Mono uses one Latin regular WOFF2. Fontsource packages supply the files at build time, and the original SIL Open Font License notices ship in `public/licenses`.
- Git normalizes text files to LF via `.gitattributes`.

## Architecture and assets

- `src/main.tsx` mounts React. `src/app/App.tsx` composes the homepage and manages the active locale and theme.
- `src/features/portfolio` owns the homepage, project cards, galleries, contact controls, and responsive Bento layout.
- `src/i18n/portfolio.ts` contains the typed Spanish and English copy. `src/data/portfolio.ts` holds project links, technologies, screenshot paths, and intrinsic dimensions.
- Keep gallery captions in the same order as the screenshots. Vite copies everything under `public/` into the production output, so store only assets intended for publication there. The galleries resolve asset paths against Vite’s base URL.
- Set confirmed contact destinations in `src/data/contact.ts`. Use a `mailto:` URL for email. The same module maps each locale to a résumé PDF under `public/cv/`. Both download links use the active locale and respect Vite’s base URL.

See [AGENTS.md](AGENTS.md) for engineering and accessibility guidelines.
