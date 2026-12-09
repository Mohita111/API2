# Environment, tooling and scripts configuration

This page explains how the repository’s npm scripts and tooling configuration are wired. For step-by-step local setup, see [Getting Started](doc:a4ad7ad4-7f4b-4c84-beff-687154fd1ee8).

## Package-level configuration

The root `package.json` marks the project as private, enables ECMAScript module syntax, and pins the `rolldown` version with an override:

```json
{
  "name": "tanstack_start_ts",
  "private": true,
  "sideEffects": false,
  "type": "module",
  "overrides": {
    "rolldown": "1.2.1"
  }
}
```

## npm scripts

Run all scripts from the repository root with `npm run <script>`. The exact scripts are defined in `package.json`.

| Script | Command | Purpose |
| --- | --- | --- |
| `dev` | `vite dev` | Starts the Vite development server. |
| `build` | `vite build` | Creates a production build with Vite. |
| `build:dev` | `vite build --mode development` | Creates a development-mode Vite build. |
| `preview` | `vite preview` | Serves the build output locally. |
| `lint` | `eslint .` | RunsESLint on the whole project.
| `format` | `prettier --write .` | Formats all files in place with Prettier. |
| `test` | `vitest run` | Runs the Vitest test suite once. |
| `test:watch` | `vitest` | Starts Vitest in watch mode. |

## Vite configuration

The Vite config is intentionally minimal because most setup comes from the `@lovable.dev/vite-tanstack-config` package. The file `vite.config.ts` imports `defineConfig` from that package rather than from `vite`:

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

The comment at the top of `vite.config.ts` documents which plugins the Lovable config already includes, and warns against adding them manually because duplicate plugins will break the app.

Figure: Plugins provided by the Lovable TanStack config

```mermaid
graph TD
    A["@lovable.dev/vite-tanstack-config defineConfig"] --> B["TanStack devtools (dev-only)"]
    A --> C["tanstackStart"]
    A --> D["viteReact"]
    A --> E["tailwindcss"]
    A --> F["tsConfigPaths"]
    A --> G["nitro ("build-only, Cloudflare default")"]
    A --> H["VITE_* env injection"]
    A --> I["@ path alias"]
    A --> J["React/TanStack dedupe"]
    A --> K["error logger plugins"]
    A --> L["sandbox detection (port/host/strictPort)"]
```

The config also redirects the TanStack Start server entry. The `tanstackStart.server.entry` value `"server"` points the Nitro/Vite build to `src/server.ts`, which the comment describes as the project's SSR error wrapper.

## Path alias

The `@` path alias is provided by the Lovable config's `tsConfigPaths` plugin, so it works in Vite. The Vitest config defines the same alias explicitly so tests resolve `@/...` imports the same way:

```ts
resolve: {
  alias: { "@": path.resolve(__dirname, "./src") },
},
```

Source files use this alias, for example:

```ts
import { useSnippets } from "@/lib/snippets/store";
```

This alias maps to the `src` directory.

## Vitest configuration

The separate `vitest.config.ts` sets up the test environment for React component and hook tests:

```ts
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/test/setup.ts"],
    include: ["src/**/*.{test,spec}.{ts,tsx}"],
  },
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
});
```

The `environment: "jsdom"` setting gives tests a DOM implementation. `globals: true` makes Vitest globals such as `describe`, `it`, and `expect` available without imports. The `setupFiles` entry runs `src/test/setup.ts` before each test file, and the `include` pattern tells Vitest to discover tests in files named `*.test.ts`, `*.test.tsx`, `*.spec.ts`, or `*.spec.tsx` under `src`.

## Bun configuration

The `bunfig.toml` file at the repository root configures the Bun package installer. It controls lockfile generation and applies a supply-chain guard to package installation.

```toml
[install]
saveTextLockfile = true
# 24h supply-chain guard: skip package versions published less than a day ago.
minimumReleaseAge = 86400
# Each entry bypasses the 24h guard for one package — confirm with the user
# before adding any.
minimumReleaseAgeExcludes = ["@lovable.dev/vite-tanstack-config", "@lovable.dev/mcp-js", "@lovable.dev/ai-gateway", "@lovable.dev/email-js", "@lovable.dev/webhooks-js"]
```

- `saveTextLockfile = true` tells Bun to write `bun.lock` in text format rather than binary.
- `minimumReleaseAge = 86400` sets a 24-hour minimum age in seconds. Bun refuses to install a package version that was published less than 24 hours ago, unless the package is excluded.
- `minimumReleaseAgeExcludes` lists package names that bypass the guard. The comment states that each entry should be confirmed with the user before being added.

Figure: Bun 24-hour minimum release age decision flow

```mermaid
graph TD
    A["Bun installs a package version"] --> B{"Package in minimumReleaseAgeExcludes?"}
    B -- "yes" --> C["Install allowed"]
    B -- "no" --> D{"Version published >= 24h ago?"}
    D -- "yes" --> C
    D -- "no" --> E["Install blocked"]
```

## ESLint configuration

The `eslint.config.js` file extends the recommended JavaScript and TypeScript rules, enables browser globals, and adds TanStack Start-specific rules. The most notable rule blocks the `server-only` package because TanStack Start uses a different server-only convention:

```js
rules: {
  ...reactHooks.configs.recommended.rules,
  "no-restricted-imports": [
    "error",
    {
      paths: [
        {
          name: "server-only",
          message:
            "TanStack Start does not use the Next.js `server-only` package. Rename the module to `*.server.ts` or mark it with `@tanstack/react-start/server-only`.",
        },
      ],
    },
  ],
  "react-refresh/only-export-components": ["warn", { allowConstantExport: true }],
  "@typescript-eslint/no-unused-vars": "off",
}
```

The config also ignores the build output directories `dist`, `.output`, and `.vinxi`, and enables Prettier integration through `eslintPluginPrettier`.

## Related pages

- [Getting Started](doc:a4ad7ad4-7f4b-4c84-beff-687154fd1ee8), how to install dependencies and run the app
- [Deployment & DevOps](doc:64ab4654-f3f8-42b4-af55-c70c5d913d52), how the build output is produced and deployed
- [Security Considerations for Snippet Data](doc:c16250df-a695-40a5-8908-df586bec663b), security details relevant to the import/export feature used in `SettingsDialog`