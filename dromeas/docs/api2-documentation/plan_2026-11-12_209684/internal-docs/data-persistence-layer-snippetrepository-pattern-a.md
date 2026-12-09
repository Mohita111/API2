# Data persistence layer: SnippetRepository pattern and localStorage implementation

CodeKnit isolates UI components from storage details by routing snippet data access through `SnippetRepository`. The repository is the single persistence boundary in the codebase.

## Architecture decision

The repository guidance in `AGENTS.md` defines the architectural rule:

> Snippet data goes through `SnippetRepository` (`src/lib/snippets/repository.ts`), currently localStorage; swap the implementation for an API/database without touching UI components.

UI code follows this rule. `SnippetFormModal.tsx` imports `useSnippets` from `@/lib/snippets/store` and calls `create` or `update`. `SnippetCard.tsx` and `SnippetDetailViewer.tsx` receive persistence callbacks such as `onToggleFavorite`, `onEdit`, and `onDelete` as props. None of these components call `localStorage` directly.

Figure: SnippetRepository as the persistence boundary

```mermaid
graph TD
    Form["SnippetFormModal"] --> Hook["useSnippets()"]
    Hook --> Repo["SnippetRepository"]
    Repo --> Local["localStorage"]
```

### What this buys you

- **Swap-friendly persistence**: a future API or database implementation can replace the localStorage body without changing UI code.
- **One place to manage storage**: key names, storage reads, and backend selection stay inside the repository.
- **Easier testing**: the repository surface can be tested independently from React components.
- **Less coupling**: UI state and persistence concerns remain separate.

## Runtime data flow

The repository is the only path from the UI layer to persisted snippet data. Saving a new snippet from `SnippetFormModal` starts with the store hook and finishes in browser storage.

Figure: Write path through the repository

```mermaid
sequenceDiagram
    participant Form as SnippetFormModal
    participant Hook as useSnippets()
    participant Repo as SnippetRepository
    participant Local as localStorage
    Form->>Hook: await create(data)
    Hook->>Repo: delegate persistence
    Repo->>Local: store snippet data
    Local-->>Repo: persistence result
    Repo-->>Hook: saved snippet
    Hook-->>Form: save resolves
```

Update follows the same path. `SnippetFormModal` calls `await update(editing.id, data)` when editing an existing snippet. The form works with `SnippetInput` values imported from `@/lib/snippets/types`; views consume `Snippet` objects.

## Implementation rules

- Keep all direct `localStorage` access inside `src/lib/snippets/repository.ts`.
- Do not call `localStorage` from UI components such as `AppLayout`, `SnippetCard`, `SnippetDetailViewer`, or `SnippetFormModal`.
- When UI code needs to create or update snippet data, use the `useSnippets()` store hook rather than reading browser storage directly.

The create/update path in `SnippetFormModal.tsx` is the model for this:

```tsx
import { useSnippets } from "@/lib/snippets/store";

export function SnippetFormModal(...) {
  const { create, update } = useSnippets();

  // ...
  if (editing) await update(editing.id, data);
  else await create(data);
}
```

> [!NOTE]
> The exact exported method signatures live in `src/lib/snippets/repository.ts`. Keep that file as the authoritative source for API names, parameters, and return types.

## Swapping to an API or database

The architecture is designed so the swap happens behind the repository boundary, not in the UI.

1. Open `src/lib/snippets/repository.ts`.
2. Keep the repository's public exported functions unchanged: same names, same parameters, and same return shapes.
3. Replace the localStorage implementation inside each function with API calls or database queries.
4. Return the same `Snippet` data shape the UI already consumes.
5. Verify UI components still get data through `useSnippets()` rather than calling `localStorage` or repository internals directly.
6. Test create, read, update, and delete flows from the existing UI without changing UI components.

Figure: Swapping storage backends without changing UI components

```mermaid
graph LR
    UI["UI components"] --> Hook["useSnippets()"]
    Hook --> Repo["SnippetRepository<br/>unchanged public API"]
    Repo --> Local["localStorage today"]
    Repo --> API["API tomorrow"]
    Repo --> DB["Database later"]
```

> [!WARNING]
> Adding `localStorage` calls directly inside UI components bypasses the repository boundary and prevents the planned backend swap.

## Related pages

- [CodeKnit: High-Level Architecture and Key Components](doc:340f5bee-cd7e-4946-98d5-67f804ecdd26)
- [State Management and Data Persistence](doc:a56b2ef1-97bf-4ab9-a9c9-9b64405edefc)
- [Local Data Storage and Persistence](doc:8ac3e7b1-9b83-4aed-9705-427ba72c7c1e)
- [Application Architecture Overview](doc:e1230eab-e95d-4cb0-afd5-54eb455d7b67)
- [AppLayout Component: Main Application State and CRUD Operations](doc:31e17a28-3f9f-40e4-9d13-8cebe8e9836b)