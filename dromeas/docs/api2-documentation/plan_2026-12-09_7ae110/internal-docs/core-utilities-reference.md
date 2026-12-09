# Core utilities reference

CodeKnit’s rendering and filtering logic depends on a small set of pure helper modules: the syntax tokenizer in `highlight.ts`, the snippet filter in `filter.ts`, and the `cn` class-name helper in `@/lib/utils`. This page documents each helper, the token classes consumed by `CodePreview`, and the supported language set.

## Syntax tokenizer

`src/lib/snippets/highlight.ts` exports `tokenize` and the `TokenType` union. `CodePreview` imports both to convert a raw code string into renderable syntax tokens. The tokenizer is regex-based and intentionally independent of React; components decide how to render the returned tokens.

Figure: Token rendering path

```mermaid
graph LR
  A["code + language"] --> B["tokenize("code, language")"]
  B --> C["Token objects"]
  C --> D["Highlighted"]
  D --> E["span with CLASS["t.type"]"]
```

### tokenize

#### Purpose

Use `tokenize` to split a code string into syntax tokens before highlighting in `CodePreview` or `CodeEditor`.

#### Signature

```ts
import { tokenize } from "@/lib/snippets/highlight";

tokenize(code: string, language: Language): Array<{ type: TokenType; value: string }>
```

The return shape is inferred from the rendering loop in `CodePreview.tsx`, which reads `t.type` and `t.value` on every token.

#### Parameters and return

| Input | Type | Description |
|---|---|---|
| `code` | `string` | The snippet source to tokenize |
| `language` | `Language` | One of the supported language values |

The function returns an array of token objects. Each token has a `type` from `TokenType` and a string `value`.

#### Usage

`CodePreview.tsx` tokenizes only when the input changes:

```tsx
const tokens = useMemo(() => tokenize(code, language), [code, language]);
```

#### Edge cases

- Tokens with `type: "plain"` are rendered as raw text rather than a `<span>`, so plain code does not receive extra markup.
- `useMemo` keeps the token array stable across unrelated re-renders, avoiding unnecessary classifier work.

### TokenType

#### Purpose

`TokenType` is the discriminated union that tells `Highlighted` which CSS class to apply to each token.

#### Signature

```ts
export type TokenType =
  | "comment"
  | "string"
  | "keyword"
  | "function"
  | "number"
  | "variable"
  | "heading"
  | "bold"
  | "link"
  | "punct"
  | "plain";
```

#### Parameters and return

Not a function. The members describe all syntactic categories `CodePreview` can render, including Markdown-specific tokens such as `heading`, `bold`, and `link`.

#### Usage

`CodePreview.tsx` maps every `TokenType` to a Tailwind class:

```tsx
const CLASS: Record<TokenType, string> = {
  comment: "text-syn-comment italic",
  string: "text-syn-string",
  keyword: "text-syn-keyword",
  function: "text-syn-function",
  number: "text-syn-number",
  variable: "text-syn-variable",
  heading: "text-syn-heading font-semibold",
  bold: "text-foreground font-semibold",
  link: "text-syn-function underline",
  punct: "text-muted-foreground",
  plain: "",
};
```

#### Edge cases

- `plain` is the only token type that maps to an empty class string.
- Markdown-specific classes reuse some shared syntax classes, such as `link` using `text-syn-function` with an underline.

### Supported languages

The UI language set is `JavaScript`, `Python`, `SQL`, and `Markdown`. `LanguageBadge.tsx` provides a color map for exactly these four languages:

```ts
export const LANG_DOT: Record<Language, string> = {
  JavaScript: "bg-syn-number",
  Python: "bg-syn-function",
  SQL: "bg-syn-string",
  Markdown: "bg-syn-keyword",
};
```

`AppSidebar.tsx` imports `LANGUAGES` from `@/lib/snippets/types` and renders one sidebar entry per language. The tokenizer therefore needs to handle both code syntax, such as SQL, and Markdown syntax categories such as headings, bold text, and links.

## Snippet filter

`src/lib/snippets/filter.ts` exports `filterSnippets`. `AppLayout.tsx` uses it as the single filtering and sorting step before rendering the visible snippet list.

Figure: Filter and section pipeline

```mermaid
graph LR
  A["Snippet[]"] --> B["filterSnippets("snippets, f")"]
  B --> C["filtered + sorted Snippet[]"]
  C --> D{"section == recent?"}
  D -->|"yes"| E["r.slice("0, 10")"]
  D -->|"no"| F["visible list"]
```

### filterSnippets

#### Purpose

Use `filterSnippets` to apply user search terms, language/category/tag filters, section toggles, and sort order to a snippet collection.

#### Signature

```ts
import { filterSnippets } from "@/lib/snippets/filter";

filterSnippets(snippets: Snippet[], f: SnippetFilters & {
  favoritesOnly?: boolean;
  archivedOnly?: boolean;
}): Snippet[]
```

#### Parameters and return

| Parameter | Type | Description |
|---|---|---|
| `snippets` | `Snippet[]` | The snippet list from the store |
| `f` | filter object | `SnippetFilters` fields plus optional `favoritesOnly` and `archivedOnly` flags |

The result is a filtered and sorted `Snippet[]`. The function returns the full list after sorting; callers that need a capped section apply their own slice.

#### Usage

`AppLayout.tsx` uses it in a memoized computation:

```tsx
const visible = useMemo(() => {
  const f = { ...filters, favoritesOnly: section === "favorites", archivedOnly: section === "archived", sort: section === "recent" ? "recent" as const : filters.sort };
  const r = filterSnippets(snippets, f);
  return section === "recent" ? r.slice(0, 10) : r;
}, [snippets, filters, section]);
```

#### Edge cases

- When `section` is `"recent"`, `filterSnippets` receives `sort: "recent"` and the component then applies `r.slice(0, 10)` to cap the list at 10 items.
- The `favoritesOnly` and `archivedOnly` flags are derived from the active section rather than from the user controls in `SearchFilterBar`.
- `hasActive` in `AppLayout.tsx` does not include `sort` or section flags, so **Clear Filters** preserves the current sort order.

## Class-name merging

The `cn` helper in `@/lib/utils` is the single entry point for composing conditional class names and applying overrides. It wraps `clsx` for conditional composition and `tailwind-merge` for resolving conflicting Tailwind classes, both listed in `package.json`.

Figure: `cn` pipeline

```mermaid
graph LR
  A["Conditional inputs"] --> B["clsx"]
  B --> C["Resolved class list"]
  C --> D["tailwind-merge"]
  D --> E["Final className string"]
```

### cn

#### Purpose

Use `cn` whenever a component accepts a `className` prop or needs to conditionally apply styling without writing manual `if` chains.

#### Signature

```ts
import { cn } from "@/lib/utils";

export function cn(...inputs: ClassValue[]): string
```

`ClassValue` comes from `clsx` and accepts strings, falsy values, objects with boolean values, and arrays.

#### Parameters and return

| Parameter | Type | Description |
|---|---|---|
| `...inputs` | `ClassValue[]` | Class names, conditional objects, or nested arrays |

Returns a single space-separated string with conflicting Tailwind classes resolved so the last provided class wins.

#### Usage

`CodePreview.tsx` combines a static set of classes with a caller-supplied `className`:

```tsx
<div className={cn("relative overflow-hidden rounded-lg border bg-code-bg", className)}>
```

`AppLayout.tsx` chooses between grid and list layouts conditionally:

```tsx
<div className={cn("grid gap-4", layout === "grid" ? "md:grid-cols-2 xl:grid-cols-3" : "grid-cols-1")}>
```

#### Edge cases

- Falsy values such as `false`, `null`, or `undefined` are ignored, so conditional expressions can be passed directly.
- Because `tailwind-merge` is applied after `clsx`, caller overrides reliably win over default classes, as seen in `CodePreview` and `SnippetCard`.

## Related

- [Snippet Store and Hooks Reference](doc:2fd3d6b6-44d3-402d-b108-0d5fb4047eb3): the state layer and hooks that consume `filterSnippets` and `tokenize`.
- [Testing and Quality Checks](doc:cede38a4-4ae0-4324-9b61-22835889e738): run the Vitest suite to add tests for regex tokenizer rules or filter behavior.