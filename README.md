# Professional Portfolio

A React and TypeScript portfolio for a computer engineer. The current page is a Spanish-language design system showcase.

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

## Commands

| Command                | Purpose                                                       |
| ---------------------- | ------------------------------------------------------------- |
| `npm run typecheck`    | Check the application and Vite configuration with TypeScript. |
| `npm run lint`         | Check code with ESLint.                                       |
| `npm run format:check` | Check formatting with Prettier.                               |
| `npm run format`       | Apply Prettier formatting.                                    |
| `npm run build`        | Type-check and build production assets into `dist/`.          |
| `npm run preview`      | Serve the production build locally after building.            |

## Design system

- `src/styles/tokens.css` owns the Ivory & Forest palette and semantic tokens. Tailwind 4 utilities read those tokens through `@theme inline`. Add shared values there and reuse them in CSS and utilities.
- `src/styles/index.css` defines global styles and keyboard focus. Reduced-motion preferences set the interactive transition duration to zero.
- `src/components` contains shared UI primitives. Keep Spanish demo content and the responsive Bento layout in `src/features/design-system`.
- Light is the default. The demo toggle updates `data-theme` on the root element for the current page session.
- Space Grotesk and Manrope use one Latin variable WOFF2 each. IBM Plex Mono uses one Latin regular WOFF2. Fontsource packages supply the files at build time, and the original SIL Open Font License notices ship in `public/licenses`.
- Git normalizes text files to LF via `.gitattributes`.

See [AGENTS.md](AGENTS.md) for engineering and accessibility guidelines.
