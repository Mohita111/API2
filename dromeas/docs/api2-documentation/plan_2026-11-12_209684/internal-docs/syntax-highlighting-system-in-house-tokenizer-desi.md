# Syntax highlighting system: In-house tokenizer design and language support

## Purpose

CodeKnit highlights snippet code with a small, in-house regex tokenizer at `src/lib/snippets/highlight.ts`. The tokenizer avoids a Prism dependency and keeps SQL and Markdown support intentionally simple.

`AGENTS.md` documents the design decision:

```
Syntax highlighting is a small in-house regex tokenizer (src/lib/snippets/highlight.ts) — no Prism dependency, keeps SQL/Markdown support simple.
```

## How the tokenizer fits into the application

Snippet data flows through `SnippetRepository`, which currently stores snippets in `localStorage`. The syntax highlighting layer operates on the raw snippet code after the repository returns it, so persistence and presentation remain separate.

`LanguageBadge.tsx` adds the visible language identity layer. It imports the `Language` type from `@/lib/snippets/types` and maps each language to a syntax token color class.

Figure: Syntax highlighting data flow
```mermaid
flowchart LR
    Repo[SnippetRepository] -->|raw code| Tokenizer["highlight.ts regex tokenizer"]
    Tokenizer -->|semantic tokens| UI[UI rendering]
    Types["Language type module"] --> Badge["LanguageBadge.tsx"]
    Badge -->|language identity and token color class| UI
    Repo -->|snippet data| Store[localStorage]
```

## Supported languages

`AGENTS.md` explicitly documents SQL and Markdown as supported by the in-house tokenizer.

The `LanguageBadge` component defines a complete `Record<Language, string>` mapping with these entries:

| Language | LanguageBadge color class |
| --- | --- |
| JavaScript | `bg-syn-number` |
| Python | `bg-syn-function` |
| SQL | `bg-syn-string` |
| Markdown | `bg-syn-keyword` |

This mapping requires the `Language` type imported from `@/lib/snippets/types` to include all four keys: `JavaScript`, `Python`, `SQL`, and `Markdown`.

Figure: Language-to-token-color mapping in `LanguageBadge`
```mermaid
flowchart LR
    JavaScript --> Number["bg-syn-number"]
    Python --> Function["bg-syn-function"]
    SQL --> String["bg-syn-string"]
    Markdown --> Keyword["bg-syn-keyword"]
```

## Token model and UI color hooks

The tokenizer categorizes source spans into semantic token types. The exact token type definitions live inside `src/lib/snippets/highlight.ts`.

The `LanguageBadge` component exposes the visual token categories used by the rendered UI through `LANG_DOT`:

```ts
export const LANG_DOT: Record<Language, string> = {
  JavaScript: "bg-syn-number",
  Python: "bg-syn-function",
  SQL: "bg-syn-string",
  Markdown: "bg-syn-keyword",
};
```

The class names indicate at least four syntax token categories:

- `number`
- `function`
- `string`
- `keyword`

These `bg-syn-*` classes connect each language to the tokenizer’s visual vocabulary. For example, SQL uses `bg-syn-string`, reflecting the SQL tokenizer’s focus on string and syntax-aware highlighting.

## Adding a new language

The extension points for adding a language are the tokenizer, the shared `Language` type, and the language badge mapping.

To add a language:

1. Add the new language to the `Language` type in the module imported as `@/lib/snippets/types`.
2. Add regex-based language rules in `src/lib/snippets/highlight.ts`.
3. Add a `LANG_DOT` entry in `LanguageBadge.tsx` that maps the new language to an appropriate `bg-syn-*` token color class.
4. Keep the implementation free of external syntax highlighting dependencies such as Prism.
5. Verify that SQL and Markdown highlighting still behaves as before.

Figure: Workflow for adding a new language
```mermaid
flowchart LR
    A["Add language to Language type"] --> B["Add regex rules in highlight.ts"]
    B --> C["Add LANG_DOT mapping in LanguageBadge.tsx"]
    C --> D["Verify no external dependency added"]
    D --> E["Verify SQL and Markdown remain unchanged"]
```

## Related documentation

- [In-house syntax highlighting tokenizer architecture](doc:24ac1801-d2e0-4ad2-b23b-5680ff203b41)
- [Syntax highlighting system design](doc:f61a6d46-c460-4460-b318-2258ec30ceca)
- [Data persistence layer: SnippetRepository pattern and localStorage implementation](doc:34778b37-21c0-4087-91f0-c28fecb57477)
- [React custom hooks and utility modules](doc:c50e5c77-1500-47ce-b0e7-4529ddc3bb92)
- [Application architecture overview](doc:e1230eab-e95d-4cb0-afd5-54eb455d7b67)