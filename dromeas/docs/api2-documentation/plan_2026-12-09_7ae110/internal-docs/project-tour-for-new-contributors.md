# Project tour for new contributors

Use this tour to locate the file behind a behavior before you change it. The repository is small, so the highest-value paths are `AGENTS.md`, `vite.config.ts`, and the snippet data modules under `src/lib/snippets`.

## Start with `AGENTS.md`

`AGENTS.md` carries the repository rules that affect every change:

- **Do not rewrite published git history.** The project is connected to Lovable. Avoid force-pushing, or rebasing, amending, or squashing commits that are already pushed. Rewriting history can make the user lose project history on Lovable's side.
- **Keep the connected branch working.** Commits you push sync back to Lovable and appear in the editor.
- **Keep snippet data behind `SnippetRepository`.** The current implementation uses localStorage, but UI components should not need to change when storage is swapped for an API or database.
- **Syntax highlighting is intentionally small.** The tokenizer is an in-house regex implementation, not Prism, to keep SQL and Markdown support simple.

> [!IMPORTANT]
> Do not force-push or rewrite published history. The project syncs to Lovable, and rewriting pushed commits can cause lost project history.

## Build and server entry points

`vite.config.ts` imports the project's Vite configuration from `@lovable.dev/vite-tanstack-config` rather than from `vite` directly.

```ts
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },
});
```

The package already configures:

- TanStack devtools in development
- `tanstackStart`
- `viteReact`
- `tailwindcss`
- `tsConfigPaths`
- `nitro` for builds, with Cloudflare as the default target
- `VITE_*` environment variable injection
- `@` path alias
- React and TanStack deduplication
- error logger plugins
- sandbox detection for port, host, and strict port

`tanstackStart.server.entry: "server"` redirects TanStack Start's bundled server entry to `src/server.ts`. That file is the SSR error wrapper, and Nitro/Vite builds from it.

> [!NOTE]
> Do not manually add plugins that `@lovable.dev/vite-tanstack-config` already registers. Duplicate plugins can break the app.

## Snippet data layer

The guidance in `AGENTS.md` names two concrete modules in `src/lib/snippets`:

- `src/lib/snippets/repository.ts`, the `SnippetRepository`. Snippet data flows through this class and currently persists to localStorage. If you add an API or database, replace the implementation here, not in UI components.
- `src/lib/snippets/highlight.ts`, the in-house regex tokenizer for syntax highlighting. SQL and Markdown support stay simple with this implementation.

Figure: Repository boundaries and build entry points

```mermaid
graph TD
    UI["UI components"] --> Repo["SnippetRepository<br/>src/lib/snippets/repository.ts"]
    Repo --> LS["localStorage"]
    UI --> HL["highlight.ts<br/>src/lib/snippets/highlight.ts"]
    Vite["vite.config.ts"] --> Lovable["@lovable.dev/vite-tanstack-config"]
    Lovable --> Server["TanStack Start server entry<br/>src/server.ts"]
```

The arrow from UI components to `SnippetRepository` is the boundary that matters: UI components talk to the repository, not directly to localStorage. That is what allows a storage swap without component changes.

## UI shell and feature components

The application shell owns layout, navigation, and top-level dialogs. The `AppLayout` component is the orchestrator for the sidebar, search bar, cards, modals, and dialogs. For the exact component responsibilities and file locations, see [Application Shell and Navigation Components](doc:c5a98e55-389b-42b6-9499-7140e730d75a).

When a behavior involves a dialog, modal, search result, or card, start from that application shell and trace down into the component that renders the behavior.

## Locate a behavior quickly

| Behavior | Start here |
| --- | --- |
| Build plugins, aliases, environment variables, or server entry | `vite.config.ts` and `src/server.ts` |
| Snippet persistence or storage swap | `src/lib/snippets/repository.ts` |
| SQL or Markdown highlighting | `src/lib/snippets/highlight.ts` |
| Repository rules and data-layer guidance | `AGENTS.md` |
| Sidebar, search bar, cards, modals, and dialogs | Application shell components, starting with `AppLayout` |

## Where to make a first change

1. Create or check out a working branch and keep it in a state that can sync back to Lovable.
2. Read `AGENTS.md` before touching committed guidance or data boundaries.
3. Pick one of these low-risk starting points:

   - **Add or change persistence:** open `src/lib/snippets/repository.ts` and work behind the `SnippetRepository` API.
   - **Adjust highlighting:** open `src/lib/snippets/highlight.ts` and change the regex tokenizer.
   - **Adjust build behavior:** open `vite.config.ts`, but do not duplicate plugins already registered by `@lovable.dev/vite-tanstack-config`.
   - **Adjust layout, search, cards, modals, or dialogs:** start from `AppLayout` and follow the component tree.

4. Avoid letting UI components import localStorage or a future API/data client directly. Route all snippet data through `SnippetRepository`.

## Next steps

- [Prerequisites and Local Installation](doc:a4ad7ad4-7f4b-4c84-beff-687154fd1ee8)
- [System Architecture Overview](doc:448db9c4-210e-4e7e-b7fc-25047c8a67f6)
- [Application Shell and Navigation Components](doc:c5a98e55-389b-42b6-9499-7140e730d75a)