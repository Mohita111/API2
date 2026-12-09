# Build, deployment and release process

This page describes how the project builds for production, how the preview step works, how the Nitro build target is configured, and how changes sync between Lovable and the connected GitHub repository.

## Build commands

The build commands are defined in `package.json`:

| Command | npm script | Purpose |
| --- | --- | --- |
| Production build | `npm run build` | Invokes `vite build` |
| Development-mode build | `npm run build:dev` | Invokes `vite build --mode development` |
| Preview production build | `npm run preview` | Invokes `vite preview` |

### Production build flow

1. Run `npm run build` from the repository root.
2. `npm` executes the `build` script: `vite build`.
3. Vite loads `vite.config.ts`, which imports `defineConfig` from `@lovable.dev/vite-tanstack-config`.
4. The Lovable Vite config applies TanStack Start, Tailwind, and Nitro plugins.
5. The `tanstackStart` section redirects the server entry to the custom `src/server.ts`.

The relevant configuration from `vite.config.ts` is:

```ts
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
```

Figure: Production build flow

```mermaid
graph TD
    A["package.json scripts"] --> B[npm run build]
    B --> C[vite build]
    C --> D["vite.config.ts"]
    D --> E["@lovable.dev/vite-tanstack-config"]
    E --> F[TanStack Start plugin]
    E --> G[Nitro plugin]
    G --> H[Cloudflare target]
    F --> I["server entry: server"]
    I --> J["src/server.ts"]
```

## Preview step

After a production build, run:

```sh
npm run preview
```

This executes `vite preview`, which starts a local server for the generated production bundle. Use this step to validate the production output before deploying.

## Nitro build target

The project includes `nitro` as a development dependency in `package.json`:

```json
"nitro": "3.0.260603-beta"
```

The comment in `vite.config.ts` states that `@lovable.dev/vite-tanstack-config` includes the Nitro plugin:

> nitro (build-only using cloudflare as a default target)

This means the production build is configured to produce Nitro output oriented toward Cloudflare by default. The target is inherited from the Lovable Vite config rather than defined in a standalone Nitro configuration file within the provided files.

## Custom server entry

`vite.config.ts` sets `tanstackStart.server.entry` to `"server"`. The inline comment says this redirects TanStack Start's bundled server entry to `src/server.ts`, described as the project's SSR error wrapper.

The Nitro and Vite build processes use this entry point when generating the server-side rendering output.

## Lovable and GitHub synchronization

The project is connected to both Lovable and GitHub. The synchronization rules come from `AGENTS.md` and `README.md`.

Figure: Lovable and GitHub sync loop

```mermaid
sequenceDiagram
    participant L as Lovable editor
    participant G as GitHub repository
    participant D as Local developer
    L->>G: Lovable commits changes to repo
    G->>L: Pushed commits sync back to editor
    D->>G: Push to connected branch
    G->>L: Branch state appears in Lovable
```

Key synchronization behavior:

- Every change made in Lovable is committed directly to the connected GitHub repository.
- Commits pushed to the connected branch sync back into Lovable and appear in the editor.
- Keep the connected branch in a working state so synced changes remain usable.

> [!WARNING]
> Do not rewrite published git history. Force pushing, or rebasing, amending, or squashing commits that are already pushed, rewrites history on Lovable's side and can cause the project to lose its history.

## Deployment target inference

The files documented here do not include a separate CI/CD pipeline definition. The build target is therefore inferred from the Lovable Vite configuration. Because `@lovable.dev/vite-tanstack-config` defaults the Nitro build to Cloudflare, deployments produced by `npm run build` are oriented toward a Cloudflare-compatible runtime.

## Related pages

- [Getting Started | Prerequisites and Local Installation](doc:a4ad7ad4-7f4b-4c84-beff-687154fd1ee8)
- [Development & Configuration | Environment, Tooling and Scripts Configuration](doc:e089be17-d331-4e11-acc4-7b553022eee1)
- [Contributing | Contributing Guide and Git Workflow](doc:9d08dbe9-8faf-4529-a310-22bb346c9e82)