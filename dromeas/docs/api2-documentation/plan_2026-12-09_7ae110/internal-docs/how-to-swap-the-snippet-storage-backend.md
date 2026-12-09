# How to swap the snippet storage backend

This guide shows you how to replace the default localStorage-backed `SnippetRepository` with an API or database backend without changing the snippet UI components. The swap happens behind `src/lib/snippets/repository.ts`; the UI keeps talking to the same store hook.

The key boundary is documented in `AGENTS.md`:

> Snippet data goes through `SnippetRepository` (`src/lib/snippets/repository.ts`), currently localStorage; swap the implementation for an API/database without touching UI components.

Figure: Current snippet data flow through the repository boundary

```mermaid
graph TD
    A[SnippetCard] --> H[useSnippets store hook]
    B[SnippetFormModal] --> H
    C[SnippetDetailViewer] --> H
    H --> R[SnippetRepository]
    R --> L[localStorage implementation]
```

## What belongs to the UI, and what belongs to the repository

The UI components show the contract your new backend must satisfy.

| UI source | What it depends on |
| --- | --- |
| `SnippetFormModal.tsx` | Calls `useSnippets().create(data)` and `useSnippets().update(id, data)`. Both calls are awaited inside `try/catch`. |
| `SnippetCard.tsx` | Receives a `Snippet` object and callback props such as `onToggleFavorite`, `onTogglePinned`, and `onToggleArchived`. It does not import the store or repository directly. |
| `SnippetDetailViewer.tsx` | Receives a `Snippet` object and callback props such as `onEdit`, `onDelete`, and `onRecordCopy`. It does not import the store or repository directly. |

The actual repository contract lives in `src/lib/snippets/repository.ts`. Open that file first and treat its exported functions and return types as the API your replacement must preserve. The current implementation in that file is the localStorage backend you swap out.

## Step 1: Locate the extension point

1. Open `AGENTS.md` and confirm the intended extension point is `src/lib/snippets/repository.ts`.
2. Open `src/lib/snippets/repository.ts`.
3. Copy the current exported function names, parameters, and return types into your notes.
4. Keep the file path and export surface stable unless you also update the store hook, which is possible but not required for a simple backend swap.

The form component imports the store hook like this:

```tsx
import { useSnippets } from "@/lib/snippets/store";
```

The store hook is the only consumer of the repository in the UI flow. Your replacement repository must satisfy whatever the store hook imports from `src/lib/snippets/repository.ts`.

## Step 2: Preserve the data shapes the UI already renders

`SnippetCard.tsx` and `SnippetDetailViewer.tsx` read these `Snippet` fields:

- `id`
- `title`
- `description`
- `language`
- `code`
- `category`
- `tags`
- `isFavorite`
- `isPinned`
- `isArchived`
- `createdAt`
- `updatedAt`

The form uses `SnippetInput` when creating or updating. `SnippetFormModal.tsx` builds an empty input with these fields:

```tsx
const empty = (): SnippetInput => ({
  title: "",
  description: "",
  language: "JavaScript",
  code: "",
  category: "Utilities",
  tags: [],
  isFavorite: false,
});
```

On save, the form trims two fields before calling the store:

```tsx
const data = { ...form, title: form.title.trim(), category: form.category.trim() };

if (editing) await update(editing.id, data);
else await create(data);
```

Your backend must accept the same `SnippetInput` shape for create and update operations. Errors should reject with an `Error` whose `message` can be shown by the UI, because the form catches errors and displays:

```tsx
toast.error((err as Error).message || "Couldn't save the snippet");
```

## Step 3: Replace the backend implementation

1. In `src/lib/snippets/repository.ts`, remove or isolate the existing localStorage read/write calls.
2. Add API calls or database queries in the same exported functions.
3. Keep the functions asynchronous if the current store hook treats them as such. `SnippetFormModal` awaits `create` and `update`, so write operations should return `Promise` values.
4. Preserve `Snippet` timestamps and ID generation. The UI displays `createdAt` and `updatedAt` with `formatDate` and compares them:
   ```tsx
   {s.updatedAt !== s.createdAt ? "Updated " : ""}{formatDate(s.updatedAt)}
   ```
5. Return updated `Snippet` objects after mutations when the repository contract expects them. The UI card flags such as pinned, archived, and favorite depend on refreshed snippet data reaching the parent store.

> [!TIP]
> Start with the create and update paths because `SnippetFormModal` gives you the most direct verification path. Then wire list, delete, favorite, pinned, archived, and copy-recording paths to match the repository contract.

Figure: Save path through the store and repository after the swap

```mermaid
sequenceDiagram
    participant UI as SnippetFormModal
    participant Hook as useSnippets
    participant Repo as SnippetRepository
    participant Backend as API or database
    UI->>Hook: create(data) or update("id, data")
    Hook->>Repo: repository call
    Repo->>Backend: persist snippet
    Backend-->>Repo: result or error
    Repo-->>Hook: result or error
    Hook-->>UI: success or error
    UI->>UI: toast and close form
```

## Step 4: Verify the swap from the UI

Use the existing UI as your integration test. After running the app:

1. Open **New snippet** and save a snippet. Expected result: `Snippet saved` toast appears and the form closes.
2. Reopen the snippet and verify the card renders `title`, `language`, `category`, tags, and code.
3. Open **Edit** and save a change. Expected result: `Snippet updated` toast appears.
4. Use the card actions for favorite, archive, pin, edit, and delete. Confirm each action updates the UI and persists after a refresh.
5. Open the detail viewer with **View** and verify timestamps, code preview, favorite state, and copy code behavior.
6. If the backend returns an error, confirm the form shows the returned error message rather than silently failing.

The verification stays UI-only because the store boundary is preserved. If a card action fails after the swap, inspect the corresponding repository function in `src/lib/snippets/repository.ts` rather than changing `SnippetCard` or `SnippetDetailViewer`.

## Checkpoints

- The UI components still import `useSnippets` from `@/lib/snippets/store`; no UI component should import your API client directly.
- `SnippetFormModal` still calls `create` and `update`, not a backend-specific method.
- `SnippetCard` and `SnippetDetailViewer` still receive snippet data and callbacks through props.
- The new repository returns the same `Snippet` shape the UI already renders.
- Async errors still surface as `Error` instances so the existing toast stays accurate.

## Related

- [Architecture & Design](doc:448db9c4-210e-4e7e-b7fc-25047c8a67f6) for the system layer model.
- [Snippet Store and Hooks Reference](doc:2fd3d6b6-44d3-402d-b108-0d5fb4047eb3) for the store and type contracts.
- [Security Considerations for Snippet Data](doc:c16250df-a695-40a5-8908-df586bec663b) for safeguards to keep in mind when moving snippet data to a server or database.