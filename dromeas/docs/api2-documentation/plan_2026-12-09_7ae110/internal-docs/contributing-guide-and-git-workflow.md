# Contributing guide and git workflow

This guide describes how to contribute to the API2 codebase while preserving the Lovable integration, repository history, and the project's code conventions.

## How lovable and GitHub sync

This project is connected to Lovable. The synchronization is two-way:

- Changes made in the Lovable editor are committed straight to the GitHub repository.
- Commits you push to the connected branch sync back to Lovable and appear in the editor.
- Local clones can pull changes from GitHub and push new commits back without rewriting published history.

Figure: Lovable and GitHub sync flow

```mermaid
sequenceDiagram
    participant Local as Local clone
    participant GitHub as GitHub repository
    participant Lovable as Lovable editor
    Local->>GitHub: git push new commits
    GitHub->>Lovable: syncs commits into editor
    Lovable->>GitHub: commits editor changes
    GitHub->>Local: git pull
```

The rule source is `AGENTS.md`, which contains the Lovable integration contract.

## Branch expectations and history rules

The hard rule in `AGENTS.md` is to avoid rewriting published git history on the connected branch.

> [!IMPORTANT]
> Do not force-push, rebase, amend, or squash commits that are already pushed. Rewriting published history rewrites history on Lovable's side and can cause the project owner to lose project history.

Figure: History operations to avoid on the connected branch

```mermaid
graph TD
    Published[Commits already pushed] --> NoForce[Do not git push --force]
    Published --> NoRebase[Do not git rebase]
    Published --> NoAmend[Do not git commit --amend]
    Published --> NoSquash[Do not squash pushed commits]
```

Follow these branch expectations:

- Push new commits on top of existing history.
- Do not force-push the connected branch.
- Do not rebase, amend, or squash commits that are already published.
- If local history needs cleanup, do it before the commits are pushed.

## Keep the connected branch in a working state

Because pushed commits sync back to Lovable and show up in the editor, the connected branch should always be in a working state. A broken commit on the connected branch becomes the state that Lovable receives.

Before pushing, run the project's validation scripts and confirm the app still starts locally.

## Contributing from a local clone

The README documents the local development path:

```sh
npm i
npm run dev
```

For the full local setup, see [Getting Started](doc:a4ad7ad4-7f4b-4c84-beff-687154fd1ee8).

## Validate before you push

`package.json` defines the validation commands:

```json
"scripts": {
  "dev": "vite dev",
  "build": "vite build",
  "build:dev": "vite build --mode development",
  "preview": "vite preview",
  "lint": "eslint .",
  "format": "prettier --write .",
  "test": "vitest run",
  "test:watch": "vitest"
}
```

| Command | Action |
| --- | --- |
| `npm run dev` | Starts the Vite development server |
| `npm run lint` | Runs ESLint across the repository |
| `npm run format` | Formats code with Prettier and writes changes |
| `npm test` | Runs Vitest once |
| `npm run test:watch` | Runs Vitest in watch mode |
| `npm run build` | Creates a production build |
| `npm run preview` | Previews the production build locally |

Figure: Validation flow before pushing

```mermaid
graph LR
    A[Make local changes] --> B[Run npm run lint]
    B --> C[Run npm run format]
    C --> D[Run npm test]
    D --> E[Push new commits]
```

The tooling and script configuration is covered in [Development & Configuration](doc:e089be17-d331-4e11-acc4-7b553022eee1).

## Code conventions

### Snippet data goes through SnippetRepository

Snippet data flows through `SnippetRepository` in `src/lib/snippets/repository.ts`. The current implementation uses `localStorage`, but the repository abstraction is designed so the storage implementation can be swapped for an API or database without changing UI components.

### Syntax highlighting is in-house

Syntax highlighting uses a small regex tokenizer in `src/lib/snippets/highlight.ts`. There is no Prism dependency. This keeps SQL and Markdown highlighting simple.

Figure: Snippet data and highlighting flow

```mermaid
graph LR
    UI[UI components] --> Repo[SnippetRepository]
    Repo --> Storage[localStorage]
    Repo --> Tokenizer[Regex tokenizer]
    Tokenizer --> Highlighted[Highlighted SQL and Markdown]
```

### UI components use tailwind CSS and radix UI primitives

`package.json` shows Tailwind CSS as the styling foundation:

- `tailwindcss` version 4.2.1
- `@tailwindcss/vite` version 4.2.1
- `tailwind-merge`, `clsx`, and `class-variance-authority` for class composition and component variants

The project uses 25 `@radix-ui/react-*` packages for accessible UI primitives, including:

- `@radix-ui/react-dialog`
- `@radix-ui/react-dropdown-menu`
- `@radix-ui/react-select`
- `@radix-ui/react-tabs`
- `@radix-ui/react-switch`
- `@radix-ui/react-tooltip`

### Framework and runtime

The codebase is built with:

- TypeScript
- React 19
- TanStack Start
- Tailwind CSS

The Lovable build tooling uses `@lovable.dev/vite-tanstack-config` as a dev dependency.

## Related pages

- [Getting Started](doc:a4ad7ad4-7f4b-4c84-beff-687154fd1ee8)
- [Development & Configuration](doc:e089be17-d331-4e11-acc4-7b553022eee1)
- [Build, Deployment and Release Process](doc:64ab4654-f3f8-42b4-af55-c70c5d913d52)