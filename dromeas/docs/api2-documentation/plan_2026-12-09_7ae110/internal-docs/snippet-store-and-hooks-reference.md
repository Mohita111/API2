# Snippet store and hooks reference

The snippet UI reads and writes snippet data through two hooks: `useSnippets` from `@/lib/snippets/store` and `useCopy` from the `use-copy` module local to the snippet components. This reference documents the call-site contract for those hooks, the `Snippet` and `SnippetInput` shapes used by the UI, and the side effects callers can expect.

## Snippet state consumption map

The diagram shows which components consume the store hook, the copy hook, and the snippet types.

Figure: Snippet hooks and types consumed by the UI

```mermaid
graph TD
  SC[SnippetCard] --> UC[useCopy]
  SV[SnippetDetailViewer] --> UC
  SM[SnippetFormModal] --> US[useSnippets]
  UC --> CLIP[Clipboard API]
  UC --> TOAST[sonner toast]
  UC --> CB[onRecordCopy callback]
  US --> CREATE[create]
  US --> UPDATE[update]
  SM --> SI[SnippetInput]
  SC --> S[Snippet]
  SV --> S
```

## Copy flow

`useCopy` always attempts the browser clipboard API and reports success or failure with a sonner toast.

Figure: Copy button flow

```mermaid
sequenceDiagram
  participant U as User
  participant B as Copy button
  participant C as useCopy.copy
  participant A as navigator.clipboard
  participant T as sonner toast

  U->>B: Click Copy
  B->>C: copy("s.code")
  C->>A: writeText(text)
  alt writeText resolves
    A-->>C: success
    C->>T: toast.success("Copied!")
    C-->>B: copied = true
    Note over C: setTimeout 1500 ms, then copied = false
  else writeText rejects
    A-->>C: error
    C->>T: toast.error("Couldn't copy ...")
  end
```

## useCopy

### Purpose

Use `useCopy` to copy raw snippet code to the system clipboard and temporarily switch the UI to a copied state.

### Signature

```ts
export function useCopy(onCopied?: () => void): {
  copied: boolean;
  copy: (text: string) => Promise<void>;
}
```

### Parameters and return

| Parameter | Type | Description |
| --- | --- | --- |
| `onCopied` | `() => void` | Optional callback invoked after `navigator.clipboard.writeText` succeeds. `SnippetCard` and `SnippetDetailViewer` pass their parent `onRecordCopy` callback here. |

Return value:

| Field | Type | Description |
| --- | --- | --- |
| `copied` | `boolean` | `true` after a successful copy and for the following 1500 ms. Controls the **Copy** and **Copied!** label and the check/copy icon. |
| `copy` | `(text: string) => Promise<void>` | Async function that calls `navigator.clipboard.writeText(text)` and manages copied feedback. |

### Usage

From `SnippetCard.tsx`:

```tsx
const { copied, copy } = useCopy(onRecordCopy);

// later, in the card footer:
<Button
  size="sm"
  variant="secondary"
  className="h-8"
  onClick={(e) => {
    e.stopPropagation();
    copy(s.code);
  }}
>
  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
  {copied ? "Copied!" : "Copy"}
</Button>
```

`SnippetDetailViewer.tsx` uses the same pattern with `copy(s.code)`.

### Edge cases

- If `navigator.clipboard.writeText` rejects, `copy` does not set `copied` and shows an error toast with the message `Couldn't copy â€” your browser blockedclipboard access.`

## useSnippets store hook

### Purpose

Use `useSnippets` in `SnippetFormModal` to create or update a snippet through the snippet store layer. The hook hides the persistence mechanism from the UI; callers only work with the `create` and `update` actions.

### Signature

The call site destructures two functions from the hook:

```ts
const { create, update } = useSnippets();
```

The observed call contract for those functions is:

```ts
type CreateSnippet = (input: SnippetInput) => Promise<void>;
type UpdateSnippet = (id: string, input: SnippetInput) => Promise<void>;
```

### Parameters and return

The hook itself takes no arguments at the call site. It returns an object with at least the following methods:

| Method | Signature | Description |
| --- | --- | --- |
| `create` | `(input: SnippetInput) => Promise<void>` | Persists a new snippet from the form data. |
| `update` | `(id: string, input: SnippetInput) => Promise<void>` | Replaces the snippet with the given `id` using the form data. |

Both methods are awaited in `SnippetFormModal` and may throw; the form catches the error to show a toast.

### Usage

From `SnippetFormModal.tsx`:

```tsx
const { create, update } = useSnippets();

// inside submit, after validation:
if (editing) {
  await update(editing.id, data);
} else {
  await create(data);
}
toast.success(editing ? "Snippet updated" : "Snippet saved");
onOpenChange(false);
```

Here `data` is a trimmed `SnippetInput` built from the form state:

```ts
const data = {
  ...form,
  title: form.title.trim(),
  category: form.category.trim(),
};
```

### Edge cases

- `editing.id` is used as the first argument to `update`; the `id`, `createdAt`, and `updatedAt` fields are stripped from the `Snippet` before the rest is copied into `SnippetInput`.
- When `create` or `update` rejects, the catch block displays `toast.error((err as Error).message || "Couldn't save the snippet")`. This means the error message from the store action, if present, is surfaced directly to the user.
- The form keeps `saving` as `true` while either action is pending; the **Save Snippet** button is disabled and shows `Saving…`.

## Snippet types

The following shapes are observed across `SnippetCard`, `SnippetFormModal`, and `SnippetDetailViewer`. The types are imported from `@/lib/snippets/types`.

### Snippet

A persisted snippet includes identity and lifecycle fields in addition to user-editable content.

```ts
interface Snippet {
  id: string;
  createdAt: string;
  updatedAt: string;
  title: string;
  description: string;
  language: Language;
  code: string;
  category: string;
  tags: string[];
  isFavorite: boolean;
  isPinned: boolean;
  isArchived: boolean;
}
```

| Field | Type | Used in |
| --- | --- | --- |
| `id` | `string` | Edit/update call in `SnippetFormModal` |
| `createdAt` | `string` | `formatDate(s.createdAt)` in detail viewer |
| `updatedAt` | `string` | Compared with `createdAt` to show **Updated** prefix |
| `title` | `string` | Card heading and form title input |
| `description` | `string` | Card description and detail dialog |
| `language` | `Language` | `LanguageBadge` and `CodePreview` |
| `code` | `string` | Copy button and code preview |
| `category` | `string` | Card metadata and form select |
| `tags` | `string[]` | Tag chips in card and detail dialog |
| `isFavorite` | `boolean` | Star toggle |
| `isPinned` | `boolean` | Pinned badge and pin toggle |
| `isArchived` | `boolean` | Archive/restore dropdown item |

### SnippetInput

The editable subset used when creating or updating a snippet. It excludes identity and lifecycle fields.

```ts
interface SnippetInput {
  title: string;
  description: string;
  language: Language;
  code: string;
  category: string;
  tags: string[];
  isFavorite: boolean;
}
```

`SnippetFormModal` builds a `SnippetInput` from form state and sends it to `create` or `update`. The `empty` factory initializes the form:

```ts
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

### Language and category constants

`LANGUAGES` is an array of language name strings used to populate the language `<Select>`. `DEFAULT_CATEGORIES` provides the initial category list; custom categories typed through the **+ Custom category…** option are merged with it:

```ts
const allCats = Array.from(new Set([...DEFAULT_CATEGORIES, ...categories]));
```

The `categories` array is passed to `SnippetFormModal` from the parent snippet list.

## Filtering and persistence boundaries

`SnippetFilters` and the filtering logic are implemented outside these UI components. The pure filter helper is documented in [Core Utilities Reference](doc:6995054d-c81a-40bd-a30c-0255d4fde70b).

Persistence behind the `useSnippets` hook is part of the snippet store layer. See [How to Swap the Snippet Storage Backend](doc:5e46916b-a8a9-4416-8fe4-504eb05e1e7d) for the repository contract and backend swap steps.

For the security characteristics of client-side snippet data and clipboard usage, see [Security Considerations for Snippet Data](doc:c16250df-a695-40a5-8908-df586bec663b).