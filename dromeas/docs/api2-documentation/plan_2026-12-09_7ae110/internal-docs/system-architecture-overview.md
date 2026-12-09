# System architecture overview

The snippet manager is organized as a small set of layers. UI components talk to a domain layer and to a persistence boundary, while the TanStack Start shell owns build and SSR integration. This page describes each layer, how the layers depend on each other, and where a code change belongs.

Figure: Snippet manager layer dependencies

```mermaid
graph TD
  Shell[TanStack Start shell] --> UI[UI components]
  UI --> Domain[Domain helpers and types]
  UI --> Primitives[Shared UI primitives]
  UI --> Repo[SnippetRepository]
  Repo --> LS[localStorage]
```

The shell is the outermost layer. The UI layer consumes domain helpers and shared primitives, but it never touches storage directly. All snippet data goes through `SnippetRepository`.

## Shell and build integration

The app uses TanStack Start with a React SPA/SSR shell. The Vite entry point is `vite.config.ts`, which imports the Lovable TanStack config wrapper instead of defining a plain Vite config:

```ts
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },
});
```

The `@lovable.dev/vite-tanstack-config` wrapper already includes the common plugins the app needs. The comment in `vite.config.ts` warns against adding them manually:

- TanStack devtools, loaded dev-only and first
- `tanstackStart`
- `viteReact`
- Tailwind CSS
- `tsConfigPaths`
- Nitro, using Cloudflare as the default build target
- `VITE_*` environment variable injection
- The `@` path alias
- React and TanStack dedupe
- Error logger plugins
- Sandbox detection for port, host, and strict port

The `tanstackStart.server.entry` value is `"server"`. This redirects TanStack Start's bundled server entry to `src/server.ts`, which acts as the SSR error wrapper. Nitro and Vite build from that entry.

> [!IMPORTANT]
> Do not add the plugins listed above manually in `vite.config.ts`. The wrapper already registers them, and duplicating them can break the app.

## UI layer

The UI layer owns layout, navigation, snippet display, and the main dialogs:

- `AppLayout`, top-level layout shell
- `AppSidebar`, navigation and list structure
- `SnippetCard`, individual snippet display
- `SnippetFormModal`, create and edit dialog
- `SettingsDialog`, user settings dialog

These components focus on presentation and interaction. They call into the domain layer for filtering and highlighting, and they call `SnippetRepository` for reading and writing snippets.

For details on how the shell and navigation components fit together, see [Application Shell and Navigation Components](doc:c5a98e55-389b-42b6-9499-7140e730d75a).

## Domain layer

The domain layer lives under `src/lib/snippets`. It contains the pure, UI-independent logic:

- `types`, snippet and filter types
- `filter`, snippet filtering logic
- `highlight`, the regex-based syntax tokenizer

The syntax highlighter is intentionally small and in-house. It does not use Prism, which keeps SQL and Markdown support simple.

Because filtering and highlighting are pure helpers, they do not know about React, storage, or the shell. UI components pass data into these helpers and render the result.

For the contracts and helpers in this layer, see [Snippet Store and Hooks Reference](doc:2fd3d6b6-44d3-402d-b108-0d5fb4047eb3) and [Core Utilities Reference](doc:6995054d-c81a-40bd-a30c-0255d4fde70b).

## Persistence layer

All snippet data moves through `SnippetRepository` in `src/lib/snippets/repository.ts`. The current implementation uses `localStorage`.

The repository is the only place that knows where snippet data is stored. UI components depend on the repository contract, not on `localStorage` directly. This means you can replace the storage backend without changing UI components.

Figure: Snippet persistence flow

```mermaid
sequenceDiagram
  participant UI as UI components
  participant Repo as SnippetRepository
  participant LS as localStorage
  UI->>Repo: create, read, update, or delete snippet
  Repo->>LS: read or write snippet data
  LS-->>Repo: stored snippet data
  Repo-->>UI: updated snippet state
```

For the procedure to replace the storage implementation, see [How to Swap the Snippet Storage Backend](doc:5e46916b-a8a9-4416-8fe4-504eb05e1e7d).

## Shared UI primitives

Under `components/ui`, the app keeps shared, low-level UI primitives built on Radix. These primitives give the higher-level components such as `SnippetFormModal` and `SettingsDialog` a consistent base for accessible dialogs, buttons, and similar controls.

The UI layer depends on these primitives, but the primitives do not depend on snippet-specific logic.

## Where a change belongs

| Change | Layer | Start here |
| --- | --- | --- |
| Change where snippets are stored | Persistence | `src/lib/snippets/repository.ts` |
| Change filtering behavior | Domain | `src/lib/snippets/filter.ts` |
| Change syntax highlighting | Domain | `src/lib/snippets/highlight.ts` |
| Change layout or navigation | UI | `AppLayout` and `AppSidebar` |
| Change card or dialog presentation | UI | `SnippetCard`, `SnippetFormModal`, and `SettingsDialog` |
| Change base controls | Shared UI | `components/ui` |

For a first-day map of the repository, see [Project Tour for New Contributors](doc:26fd6888-1509-4e68-b2d1-25a1c77bf41f). For build-time behavior that differs from a plain Vite app, see [Build and Integration Architecture](doc:5bb36b9b-1d38-4251-8042-4defb89f75c8).