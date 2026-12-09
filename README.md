# Professional Portfolio

A React and TypeScript portfolio for a computer engineer. The current page is a placeholder for verifying the project setup.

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

Application composition lives in `src/app`, while `src/styles` holds the global Tailwind CSS entry point. See [AGENTS.md](AGENTS.md) for engineering and accessibility guidelines.
