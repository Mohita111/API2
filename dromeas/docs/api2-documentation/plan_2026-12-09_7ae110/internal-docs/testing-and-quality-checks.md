# Testing and quality checks

This page explains how to run the automated checks in the snippet manager repository, what each check covers, and how to add tests for snippet filtering, syntax highlighting, and hooks.

## Scripts at a glance

The `package.json` manifest defines four quality-related scripts.

| Command | Script | Purpose |
| --- | --- | --- |
| `npm test` | `vitest run` | Runs the Vitest suite once and exits |
| `npm run test:watch` | `vitest` | Starts Vitest in watch mode for iterative test development |
| `npm run lint` | `eslint .` | Runs ESLint across the repository |
| `npm run format` | `prettier --write .` | Formats all supported files with Prettier |

The project also includes `npm run build` and `npm run preview`, but those are build and preview commands rather than quality checks.

## Quality check workflow

The three primary checks run independently:

Figure: Local quality check workflow

```mermaid
graph TD
    A[Change source code] --> B{npm test}
    B -- Pass --> C{npm run lint}
    B -- Fail --> F[Fix tests]
    F --> B
    C -- Pass --> D{npm run format}
    C -- Fail --> G[Fix lint errors]
    G --> C
    D -- Complete --> E[Commit formatted code]
```

Use `test:watch` while you are editing tests. Run the full `test` command before merging to confirm the suite passes without file watching enabled.

## Vitest tests

Vitest is the test runner. The manifest lists `vitest` version `^4.1.10` in `devDependencies`.

- `npm test` invokes `vitest run`. This executes test files once and exits.
- `npm run test:watch` invokes `vitest`. This starts Vitest in watch mode, re-running files as you edit them.

The repository also includes DOM and React testing dependencies:

- `@testing-library/react`
- `@testing-library/jest-dom`
- `jsdom`

These packages support component and hook tests that need a DOM environment.

## ESLint static checks

ESLint runs with `eslint .`, so it scans the full repository. The manifest includes these linting-related development dependencies:

- `eslint`
- `@eslint/js`
- `typescript-eslint`
- `eslint-plugin-react-hooks`
- `eslint-plugin-react-refresh`
- `eslint-plugin-prettier`
- `eslint-config-prettier`

In practice, ESLint is wired for TypeScript-aware rules, React hook dependency checks, Fast Refresh constraints, and Prettier compatibility.

## Prettier formatting

`npm run format` executes `prettier --write .`. Prettier rewrites supported source files in place.

Run formatting before committing. Because `eslint-config-prettier` and `eslint-plugin-prettier` are present, formatting and linting are intended to work together rather than conflict.

## Current coverage snapshot

The `package.json` manifest provided for this page defines Vitest commands and test libraries but does not include a coverage script or a configured coverage provider. No test result data or coverage percentages appear in the manifest.

To add a coverage command later, add a script such as:

```json
"test:coverage": "vitest run --coverage"
```

Then install and configure a compatible coverage provider for Vitest 4.

## Adding tests for snippet filtering

The snippet filter lives in the `filter.ts` helper module. See the [Core Utilities Reference](doc:6995054d-c81a-40bd-a30c-0255d4fde70b) for the exact exported names and signatures.

To add filter tests:

1. Create a test file next to the implementation, for example `src/lib/filter.test.ts` if the implementation is `src/lib/filter.ts`.
2. Import the exported filter function and Vitest helpers.
3. Cover common boundaries:
   - An empty or default query returns the full list or a sensible default.
   - Matching is case-insensitive when expected.
   - A query with no matches returns an empty result.
   - Special characters such as spaces and punctuation behave deterministically.
4. Run `npm run test:watch` while writing the cases.

Filtering is a pure function, so these tests do not require a DOM environment. Use `describe`, `it`, and `expect` from `vitest`.

## Adding tests for syntax highlighting

The syntax tokenizer lives in `highlight.ts` and exposes `tokenize` and `TokenType`. See the [Core Utilities Reference](doc:6995054d-c81a-40bd-a30c-0255d4fde70b) for details.

To add highlighting tests:

1. Create `highlight.test.ts` next to `highlight.ts`.
2. Import `tokenize` and `TokenType` from the implementation.
3. Assert token output for representative inputs:
   - Plain text produces the expected plain token.
   - Keywords produce the expected keyword token.
   - Strings and comments produce their specific token types.
   - Mixed inputs produce the correct token sequence.
4. Run `npm test` to verify the pure tokenizer without needing DOM setup.

Because tokenizing is deterministic, tests should assert both token types and the token order returned by `tokenize`.

## Adding tests for hooks

Hook tests use `renderHook` and `act` from `@testing-library/react`. The manifest includes `@testing-library/react` and `jsdom`, so hook tests can run in a DOM-like environment.

A minimal hook test pattern is:

```ts
import { renderHook, act } from '@testing-library/react'
import { describe, it, expect } from 'vitest'

function useBoolean(initial = false) {
  const [value, setValue] = React.useState(initial)
  const toggle = () => setValue((current) => !current)
  return { value, toggle }
}

describe('useBoolean', () => {
  it('toggles the value', () => {
    const { result } = renderHook(() => useBoolean())

    act(() => {
      result.current.toggle()
    })

    expect(result.current.value).toBe(true)
  })
})
```

Replace `useBoolean` with the hook you are testing and import the real hook from its module.

For component-level tests, import `render` and `screen` from `@testing-library/react`. Use `@testing-library/jest-dom` matchers such as `toBeInTheDocument` where needed.

## Related

- [Core Utilities Reference](doc:6995054d-c81a-40bd-a30c-0255d4fde70b)
- [Architecture & Design](doc:448db9c4-210e-4e7e-b7fc-25047c8a67f6)