# Troubleshooting and debugging

This guide covers the startup, build, dependency, configuration, runtime, and test failures you can diagnose from the API2 project configuration in `package.json`, `tsconfig.json`, and `vite.config.ts`.

## Quick command reference

These are the scripts defined in `package.json`.

| Command | Actual script | Purpose |
| --- | --- | --- |
| `npm run dev` | `vite dev` | Start the Vite development server |
| `npm run build` | `vite build` | Create a production build |
| `npm run build:dev` | `vite build --mode development` | Create a development-mode build |
| `npm run preview` | `vite preview` | Preview the production build |
| `npm run lint` | `eslint .` | Run ESLint across the repository |
| `npm run format` | `prettier --write .` | Format files with Prettier |
| `npm run test` | `vitest run` | Run Vitest once |
| `npm run test:watch` | `vitest` | Run Vitest in watch mode |

The `package.json` scripts do not include a `typecheck` command. Because `tsconfig.json` sets `"noEmit": true`, you can still type-check manually with `npx tsc --noEmit`.

For how these scripts are wired into the toolchain, see [Environment, Tooling and Scripts Configuration](doc:e089be17-d331-4e11-acc4-7b553022eee1).

## Diagnosis flow

The following diagram shows the first branching point for a failing script and the most common checks for each command family.

Figure: Common script failure diagnosis flow

```mermaid
graph TD
    A[Failing script] --> B{"Which command failed?"}
    B -->|npm run dev| C[Development server failure]
    B -->|npm run build| D[Build failure]
    B -->|npm run test| E[Test failure]
    C --> C1["Check port/host/strictPort"]
    C --> C2["Check duplicate plugins"]
    C --> C3["Check node_modules install"]
    D --> D1["Check TS strict errors"]
    D --> D2["Check server entry"]
    D --> D3["Check dependency overrides"]
    E --> E1["Check jsdom"]
    E --> E2["Check Vitest globals types"]
    E --> E3["Check test file inclusion"]
```

## Build and plugin pipeline

The entire Vite pipeline is wrapped by `@lovable.dev/vite-tanstack-config`, installed as a devDependency at version `2.26.5`. The configuration comment in `vite.config.ts` states that the wrapper already registers TanStack devtools, `tanstackStart`, `viteReact`, Tailwind CSS, `tsConfigPaths`, Nitro, `VITE_*` environment injection, the `@` path alias, React/TanStack deduplication, error logger plugins, and sandbox detection.

Figure: Vite plugin and build pipeline

```mermaid
graph LR
    Source[Source and config files] --> Wrapper["Lovable Vite TanStack config"]
    Wrapper --> Start[TanStack Start]
    Wrapper --> ReactPlugin[React plugin]
    Wrapper --> Tailwind[Tailwind CSS]
    Wrapper --> Paths[tsConfigPaths]
    Wrapper --> Nitro[Nitro build]
    Start --> ServerEntry["src/server.ts"]
    Nitro --> Output[Build output]
```

The build-time behavior is covered in more depth in [Build and Integration Architecture](doc:5bb36b9b-1d38-4251-8042-4defb89f75c8) and [Build, Deployment and Release Process](doc:64ab4654-f3f8-42b4-af55-c70c5d913d52).

## Development server failures

### Port, host, and strictPort issues

The Lovable Vite wrapper applies sandbox detection that controls `port`, `host`, and `strictPort`. These values are injected by the wrapper rather than defined in `package.json` or `vite.config.ts`.

If the development server cannot bind to its expected port, the likely causes are another process using that port or `strictPort` rejecting an alternate port.

Diagnosis steps:

1. Run `npm run dev` and read the Vite terminal output for the resolved host and port.
2. If the port is occupied, stop the conflicting process or allow the runtime to assign a different port.
3. If `strictPort` blocks fallback, inspect the sandbox or Lovable runtime environment that supplies these settings.
4. Re-run `npm run dev`.

### Duplicate plugin failures

The largest known build and development failure risk is manually adding plugins that the Lovable wrapper already registers.

The `vite.config.ts` file warns against manually adding these plugins:

- TanStack devtools
- `tanstackStart`
- `viteReact`
- Tailwind CSS
- `tsConfigPaths`
- Nitro
- `VITE_*` environment injection
- React and TanStack dedupe
- error logger plugins
- sandbox detection

> [!WARNING]
> Do not add these plugins manually to `vite.config.ts`. The `@lovable.dev/vite-tanstack-config` wrapper registers them automatically, and manual registration causes duplicate plugin build failures.

The correct Vite entry point is:

```ts
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },
});
```

If a build reports duplicate plugin errors, remove any manually registered plugin that appears in the warning list.

## Build failures

### TanStack start server entry

`vite.config.ts` redirects TanStack Start's server entry to `src/server.ts`:

```ts
tanstackStart: {
  server: { entry: "server" },
},
```

The comment in `vite.config.ts` describes this file as the SSR error wrapper, and says Nitro/Vite builds from this entry. If the build cannot resolve the server entry, ensure `src/server.ts` exists and exports the expected server handler. Nitro uses Cloudflare as its default build target, according to the same configuration comment.

### TypeScript strict compile errors

`tsconfig.json` enables strict checking. Because the `build` script is `vite build`, TypeScript strict errors may not block every Vite build by default. They surface through editor tooling, CI steps that run `npx tsc --noEmit`, or build tooling that performs type checks.

Run `npx tsc --noEmit` before `npm run build` to catch strict TypeScript failures directly.

These compiler options can produce the relevant failures:

| Compiler option | Value | Failure mode |
| --- | --- | --- |
| `strict` | `true` | Enables all strict type-checking rules |
| `noImplicitReturns` | `true` | A function path fails to return a value |
| `noFallthroughCasesInSwitch` | `true` | A `switch` case falls through without `break` or `return` |
| `noImplicitOverride` | `true` | A subclass member overrides a base member without `override` |
| `noPropertyAccessFromIndexSignature` | `true` | Accessing an index signature with dot notation instead of brackets |
| `noUncheckedIndexedAccess` | `true` | Indexed access may produce `undefined` |
| `exactOptionalPropertyTypes` | `true` | An optional property receives an explicit `undefined` value |
| `noUncheckedSideEffectImports` | `true` | A side-effect import is not explicitly recognized |

The following options are part of the strict configuration but are not enabled as separate restrictions:

```json
{
  "noUnusedLocals": false,
  "noUnusedParameters": false
}
```

Diagnosis steps:

1. Run `npx tsc --noEmit` from the project root.
2. Read each reported TypeScript error.
3. Match the error to the compiler option in the table.
4. Fix the source code path or add the missing return, bracket access, override modifier, or optional property handling.
5. Re-run `npx tsc --noEmit` and then `npm run build`.

## Dependency and installation failures

### Rolldown override

`package.json` includes an override for `rolldown`:

```json
{
  "overrides": {
    "rolldown": "1.2.1"
  }
}
```

If the package lock file is not refreshed after dependency changes, the override may not apply. Run `npm install` from the project root to regenerate dependency resolution that respects the override. For environment and installation prerequisites, see [Prerequisites and Local Installation](doc:a4ad7ad4-7f4b-4c84-beff-687154fd1ee8).

### Beta nitro build

Nitro is pinned to a beta release:

```json
{
  "devDependencies": {
    "nitro": "3.0.260603-beta"
  }
}
```

Do not float this dependency. Use the exact version from `package.json` to avoid unexpected Nitro behavior during the build.

### Exact TanStack package versions

Several TanStack packages are pinned to exact versions:

```json
{
  "@tanstack/react-router": "1.170.41",
  "@tanstack/react-start": "1.168.60",
  "@tanstack/router-plugin": "1.168.42"
}
```

> [!NOTE]
> Keep these TanStack versions aligned. Mixing `@tanstack/react-router`, `@tanstack/react-start`, and `@tanstack/router-plugin` versions can cause runtime and build compatibility errors.

Other relevant locked dependencies include `vite` `8.1.5`, `react` `^19.2.0`, and `react-dom` `^19.2.0`.

## Configuration failures

### Path alias

`tsconfig.json` defines the `@` path alias:

```json
{
  "paths": {
    "@/*": ["./src/*"]
  }
}
```

The `tsconfig.json` `include` array covers:

- `src/**/*.ts`
- `src/**/*.tsx`
- `vite.config.ts`
- `vitest.config.ts`
- `eslint.config.js`

If an import such as `@/components/Example` cannot be resolved, verify that:

- The file exists under `src/`
- `vite-tsconfig-paths` is installed as a dependency
- The `@` alias is not manually redefined in Vite configuration

`vite-tsconfig-paths` is listed in `package.json` dependencies at `^6.0.2`.

### Strict TypeScript settings

The full strict TypeScript block is defined in `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "jsx": "react-jsx",
    "module": "ESNext",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "types": ["vite/client", "vitest/globals"],
    "moduleResolution": "Bundler",
    "allowImportingTsExtensions": true,
    "verbatimModuleSyntax": false,
    "noEmit": true,
    "skipLibCheck": true,
    "strict": true
  }
}
```

`react-jsx` is the JSX mode configured for React 19. If TSX files fail to compile, confirm this value is present in `tsconfig.json`.

## Test failures

`package.json` provides two Vitest scripts:

```json
{
  "test": "vitest run",
  "test:watch": "vitest"
}
```

The test environment uses `jsdom` from `devDependencies`:

```json
{
  "jsdom": "^20.0.3"
}
```

Vitest global types are declared in `tsconfig.json`:

```json
{
  "types": ["vite/client", "vitest/globals"]
}
```

`vitest.config.ts` is part of the `tsconfig.json` include array. Confirm the test include globs and environment assignment in that file.

Diagnosis steps for test failures:

1. Run `npm run test` for a single pass.
2. If tests cannot access DOM APIs, confirm `jsdom` is installed and that `vitest.config.ts` selects `jsdom` as the test environment. Its presence in `devDependencies` alone does not enable the environment.
3. If `describe`, `it`, `expect`, or other Vitest globals show as missing types, confirm `vitest/globals` is present in the `types` array in `tsconfig.json`.
4. If tests are not discovered, verify the test files match the include patterns in `vitest.config.ts`.
5. Use `npm run test:watch` to isolate a failing test file during debugging.

The project includes these testing libraries in `devDependencies`:

```json
{
  "@testing-library/jest-dom": "^6.6.0",
  "@testing-library/react": "^16.0.0"
}
```

For the full testing workflow and what each quality check covers, see [Testing and Quality Checks](doc:cede38a4-4ae0-4324-9b61-22835889e738).

## Runtime failure routes

Runtime failures during SSR are routed through `src/server.ts` because the configured TanStack Start server entry is `server`. The comment in `vite.config.ts` calls this file the SSR error wrapper, and Nitro builds from this entry with Cloudflare as the default target.

## Related pages

- [Testing and Quality Checks](doc:cede38a4-4ae0-4324-9b61-22835889e738)
- [Project Tour for New Contributors](doc:26fd6888-1509-4e68-b2d1-25a1c77bf41f)
- [Build and Integration Architecture](doc:5bb36b9b-1d38-4251-8042-4defb89f75c8)
- [Build, Deployment and Release Process](doc:64ab4654-f3f8-42b4-af55-c70c5d913d52)