# Engineering guidelines

## Code and architecture

- Write code, identifiers, commit messages, and technical documentation in English. Use Spanish for default user-facing copy.
- Keep modules cohesive and loosely coupled. Apply SOLID where it clarifies responsibilities, favor composition, and use DRY, KISS, and YAGNI to guide refactoring.
- Prefer pure functions for business logic and avoid unnecessary side effects.
- Avoid redundant or duplicated React state. Derive values when possible.
- Keep TypeScript strict. Use concrete types and narrow `unknown` at boundaries. Document the reason for any unavoidable `any` at the point of use.
- Use PascalCase for React component names and files, and camelCase for functions and variables.
- Keep application composition in `src/app` and global CSS in `src/styles`. Keep `src/main.tsx` limited to bootstrapping React.
- Colocate feature-specific UI and logic in `src/features/<feature>`. Add `src/components` for shared UI, `src/hooks` for shared hooks, and `src/lib` for framework-independent shared logic when needed.
- Keep shared content data in `src/data` and translation catalogs in `src/i18n` once they are needed. Shared modules must remain independent of individual features.
- Keep user-facing content and translations separate from reusable UI components.
- Add dependencies and directories only when active requirements justify them. Commit the npm lockfile with dependency changes.

## Accessibility and responsive design

- Target WCAG 2.2 AA. Use semantic HTML, logical heading order, native controls, and accessible names for interactive elements.
- Verify keyboard navigation, visible and unobscured focus, contrast, and appropriate text alternatives as features are added.
- Design mobile-first and verify reflow at narrow widths and with zoom. Respect reduced-motion preferences when introducing motion.

## Future visual direction

- Centralize design tokens using semantic CSS custom properties. Avoid arbitrary colors, spacing, and typography values across components.
- Use an editorial, technology-oriented Bento layout centered on real projects and screenshots. Start with an Ivory & Forest palette and a custom React and CSS interface.
- Default to Spanish and a light theme, with English and dark theme options. Keep motion subtle and avoid blue or purple gradients and neon effects.

## Testing

- Write meaningful tests for non-trivial logic and critical user interactions.
- Test observable behavior rather than implementation details.

## Security and privacy

- Review staged changes for secrets, credentials, and personal information before committing.
- Never expose private API keys in client-side environment variables.

## Workflow

- Install with `npm ci` and run the local app with `npm run dev`.
- Before handing off a change, run `npm run typecheck`, `npm run lint`, `npm run format:check`, and `npm run build`.
- Use Conventional Commits when commits are requested, for example `chore: initialize portfolio tooling`.
- Keep commits atomic, focused, and independently understandable.
- Update technical documentation when architectural decisions or setup requirements change.
