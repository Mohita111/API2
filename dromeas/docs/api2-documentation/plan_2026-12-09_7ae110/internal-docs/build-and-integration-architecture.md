# Build and integration architecture

This page explains how the snippet manager builds and integrates with Lovable-supplied Vite tooling. The build configuration is deliberately thin: `@lovable.dev/vite-tanstack-config` owns the plugin pipeline, while the project overrides only the TanStack Start server entry.

For the runtime layer model, see [System Architecture Overview](doc:448db9c4-210e-4e7e-b7fc-25047c8a67f6).

## Build entry point

The project does not register Vite plugins by hand. `vite.config.ts` imports `defineConfig` from the Lovable preset and returns a small config object:

```ts
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },
});
```

`package.json` maps every lifecycle command to a Vite CLI command through this config:

| Script | Command | Purpose |
|---|---|---|
| `dev` | `vite dev` | Local development server |
| `build` | `vite build` | Production build |
| `build:dev` | `vite build --mode development` | Development-mode build |
| `preview` | `vite preview` | Preview a production build |

The package pins Rollup's bundler through `"overrides": { "rolldown": "1.2.1" }`, which affects all Vite builds. `@lovable.dev/vite-tanstack-config` is pinned as a devDependency at version `2.26.5`.

## What the preset owns

The comment in `vite.config.ts` is the authoritative source for plugin ownership. It states that the preset already includes the following plugins and warns:

> do NOT add them manually or the app will break with duplicate plugins

The preset-owned responsibilities are:

- TanStack devtools, loaded first and only in development
- `tanstackStart`
- `viteReact`
- `tailwindcss`
- `tsConfigPaths`
- Nitro, build-only, using Cloudflare as the default target
- `VITE_*` environment variable injection
- `@` path alias
- React and TanStack dependency deduplication
- error logger plugins
- sandbox detection for port, host, and `strictPort`

Figure: Preset-owned build responsibilities

```mermaid
graph TD
    P["@lovable.dev/vite-tanstack-config"] --> A["TanStack devtools"]
    P --> B["tanstackStart"]
    P --> C["viteReact"]
    P --> D["tailwindcss"]
    P --> E["tsConfigPaths"]
    P --> F["nitro"]
    P --> G["VITE_* env injection"]
    P --> H["error loggers"]
    P --> I["sandbox detection"]
```

## Custom server entry

The only TanStack Start setting in `vite.config.ts` redirects the bundled server entry toward `src/server.ts`:

```ts
tanstackStart: {
  // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
  // nitro/vite builds from this
  server: { entry: "server" },
}
```

The comment identifies `src/server.ts` as the project's SSR error wrapper. Nitro consumes that entry during the build, with Cloudflare as the configured default target.

Figure: Server-entry resolution during a build

```mermaid
sequenceDiagram
    participant V as Vite build
    participant P as Lovable preset
    participant T as TanStack Start
    participant S as src/server.ts
    participant N as Nitro
    V->>P: load defineConfig
    P->>T: apply server.entry "server"
    T->>S: resolve project server entry
    S->>N: provide SSR wrapper
    N->>V: emit Cloudflare-targeted output
```

## Styling and theme integration

The build uses Tailwind v4 through the preset-owned `tailwindcss` plugin. `vite.config.ts` does not register `@tailwindcss/vite` manually, because the preset is the integration point for Tailwind in the Vite pipeline.

`package.json` confirms the styling toolchain that components rely on:

- `tailwindcss`
- `@tailwindcss/vite`
- `tailwind-merge`
- `class-variance-authority`
- `clsx`
- `tw-animate-css`

Theme tokens flow through this Tailwind pipeline. The build file does not need to declare token definitions directly; the preset owns the Tailwind plugin that processes them.

## UI primitives

`package.json` declares 26 `@radix-ui/react-*` packages. This shows the UI surface is assembled from Radix primitives rather than a monolithic UI kit. The packages cover overlays, navigation, form controls, layout helpers, and feedback components.

Representative examples include:

- `@radix-ui/react-dialog`
- `@radix-ui/react-dropdown-menu`
- `@radix-ui/react-popover`
- `@radix-ui/react-tooltip`
- `@radix-ui/react-tabs`
- `@radix-ui/react-slot`

Figure: UI primitive and styling stack

```mermaid
graph TD
    A["Application components"] --> B["Radix UI primitives"]
    A --> C["Tailwind utility classes"]
    B --> D["Dialog"]
    B --> E["Dropdown Menu"]
    B --> F["Popover"]
    B --> G["Tooltip"]
    C --> H["tailwind-merge"]
    C --> I["class-variance-authority"]
    C --> J["clsx"]
```

## Safe customization boundaries

The `vite.config.ts` comment states you can pass additional config through the `defineConfig` object, for example under `vite`:

```ts
export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },
  vite: {
    // Additional Vite settings can go here.
    // Do not add plugins already owned by the preset.
  },
});
```

Follow these boundaries when modifying build configuration:

1. Do not add any plugin the preset already provides.
2. Keep `server.entry` set to `"server"` so SSR errors continue to route through `src/server.ts`.
3. Put custom Vite options under the `vite` key instead of bypassing the preset.
4. Treat the `rolldown` override and the Nitro beta pin as deliberate build alignment; change them only when you have a specific build issue in mind.

`package.json` pins Nitro at `3.0.260603-beta` in devDependencies, matching the preset's Cloudflare-targeted build path.

## Lovable repository integration

`AGENTS.md` marks this project as connected to Lovable. The build is part of a two-way sync:

- Commits pushed to the connected branch sync back to Lovable and appear in the editor.
- Force pushing, rebasing, amending, or squashing already-pushed commits rewrites history on Lovable's side and can cause project history loss.
- Keep the connected branch in a working state.

Related: [System Architecture Overview](doc:448db9c4-210e-4e7e-b7fc-25047c8a67f6)