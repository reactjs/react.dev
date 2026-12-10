# react.dev

## Project Overview

This is the React documentation website (react.dev), built with Next.js 15.1.12 and React 19. Documentation is written in MDX format.

## Development Commands

```bash
yarn build         # Production build
yarn lint          # Run ESLint
yarn lint:fix      # Auto-fix lint issues
yarn tsc           # TypeScript type checking
yarn check-all     # Run prettier, lint:fix, tsc, and rss together
```

## Project Structure

```
src/
├── content/           # Documentation content (MDX files)
│   ├── learn/         # Tutorial/learning content
│   ├── reference/     # API reference docs
│   ├── blog/          # Blog posts
│   └── community/     # Community pages
├── components/        # React components
├── pages/             # Next.js pages
├── hooks/             # Custom React hooks
├── utils/             # Utility functions
└── styles/            # CSS/Tailwind styles
```

## Code Conventions

### TypeScript/React
- Functional components only
- Tailwind CSS for styling

Prettier is used for formatting (config in `.prettierrc`).

## Documentation workflows

For changes under `src/content/`, follow [docs-voice](.agents/skills/docs-voice/SKILL.md)
and the guide for the page you are editing.

| Pages | Guide |
| --- | --- |
| `src/content/learn/` | [docs-writer-learn](.agents/skills/docs-writer-learn/SKILL.md) |
| `src/content/reference/` | [docs-writer-reference](.agents/skills/docs-writer-reference/SKILL.md) |
| `src/content/blog/` | [docs-writer-blog](.agents/skills/docs-writer-blog/SKILL.md) |

- For MDX components such as DeepDive, Pitfall and Note, use [docs-components](.agents/skills/docs-components/SKILL.md).
- For interactive examples, use [docs-sandpack](.agents/skills/docs-sandpack/SKILL.md) or [docs-rsc-sandpack](.agents/skills/docs-rsc-sandpack/SKILL.md) for React Server Components.
- To research an API, use [react-expert](.agents/skills/react-expert/SKILL.md).
- To draft or revise a page, use [write](.agents/skills/write/SKILL.md).
- To review documentation, use [review-docs](.agents/skills/review-docs/SKILL.md) with the [docs-reviewer instructions](.claude/agents/docs-reviewer.md).

If your tool doesn't support skills, read the linked Markdown files directly.
A reference such as `/docs-voice` means to follow the skill of that name.
If delegation is unavailable, carry out each assigned task yourself.
