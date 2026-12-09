# Security considerations for snippet data

This page describes the current security-relevant behavior for snippet data: client-side persistence, clipboard access, import and export, and the Bun supply-chain guard. Use it as the baseline before moving to a server-backed store.

Figure: Client-side trust boundaries for snippet data

```mermaid
graph TD
    User[User] -->|creates or imports| EntryPoints["SettingsDialog / SnippetFormModal"]
    EntryPoints -->|save| Store[SnippetRepository]
    Store -->|read/write| LS[(localStorage)]
    Store -->|render| Cards["SnippetCard / SnippetDetailViewer"]
    Cards -->|copy code| UC[useCopy]
    UC -->|writeText| Clip[Clipboard API]
    UC -->|toast| Toast[sonner toast]
    Bun[Bun install] -->|minimumReleaseAge| Reg[Package registry]
```

## Current threat surface

The app is client-side only and has no authentication or server routes. Snippet data is persisted in `localStorage` and accessed through the snippet store. The main areas that affect security are:

- The `localStorage` persistence path.
- The JSON import path in `SettingsDialog`.
- The clipboard access path in `useCopy`.
- The dependency installation guard in `bunfig.toml`.

## Client-side storage in localStorage

Snippet data is stored in `localStorage` through `SnippetRepository`. The form in `SnippetFormModal.tsx` shows the fields that can be persisted:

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

The `useSnippets` store hook exposes `create` and `update`, which `SnippetFormModal` calls after validating the form:

```ts
const { create, update } = useSnippets();

// ...

if (editing) await update(editing.id, data);
else await create(data);
```

Review points for the localStorage path:

- `localStorage` is same-origin storage. Any JavaScript running in the page context can read and write it.
- Snippet `code` is stored as a raw string. Treat it as untrusted input if you later send it to a server or render it outside the app.
- There is no built-in access control between users because the data lives in the browser profile.
- Sensitive code snippets are plaintext at rest in the browser profile.

For the storage contract and how to move away from localStorage, see [Snippet Store and Hooks Reference](doc:2fd3d6b6-44d3-402d-b108-0d5fb4047eb3) and [How to Swap the Snippet Storage Backend](doc:5e46916b-a8a9-4416-8fe4-504eb05e1e7d).

## Clipboard access and failure handling

`useCopy` wraps the browser Clipboard API and exposes a `copy` function that components call with snippet code.

```ts
// use-copy.ts
import { useCallback, useState } from "react";
import { toast } from "sonner";

export function useCopy(onCopied?: () => void) {
  const [copied, setCopied] = useState(false);
  const copy = useCallback(async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      onCopied?.();
      setCopied(true);
      toast.success("Copied!");
      setTimeout(() => setCopied(false), 1500);
    } catch {
      toast.error("Couldn't copy â€” your browser blocked clipboard access.");
    }
  }, [onCopied]);
  return { copied, copy };
}
```

`SnippetCard` and `SnippetDetailViewer` both call `copy` only from a button click:

```tsx
<Button size="sm" onClick={(e) => { e.stopPropagation(); copy(s.code); }}>
```

The clipboard interaction is therefore user-initiated, which aligns with browser clipboard security expectations.

Figure: Clipboard write flow with failure handling

```mermaid
sequenceDiagram
    participant User
    participant Card as SnippetCard / DetailViewer
    participant UC as useCopy
    participant Clip as navigator.clipboard
    User->>Card: click Copy
    Card->>UC: copy("s.code")
    UC->>Clip: writeText(text)
    alt write succeeds
        Clip-->>UC: resolved
        UC->>Card: onCopied callback
        UC->>User: success toast
    else write fails
        Clip-->>UC: rejected
        UC-->>User: error toast
    end
```

Security notes:

- `onCopied` runs only after the clipboard write succeeds.
- The failure path does not expose the underlying error; it shows a generic blocked-access message.
- Copying the full `s.code` value puts snippet content on the system clipboard. Keep the copy action user-initiated and do not call `copy` automatically.

## JSON import and export path

The planning context identifies `SettingsDialog` as the entry point for JSON export and import. The import path is an input-validation boundary to review before adding server storage.

The form-based entry point already performs lightweight client-side validation in `SnippetFormModal.tsx`:

```ts
const errs: Partial<Record<"title" | "code" | "category", string>> = {};
if (!form.title.trim()) errs.title = "Title is required.";
if (!form.code.trim()) errs.code = "Code is required.";
if (!form.category.trim()) errs.category = "Enter a category name.";
setErrors(errs);
if (Object.keys(errs).length) return;

const data = {
  ...form,
  title: form.title.trim(),
  category: form.category.trim(),
};
```

The form uses `noValidate` on the `<form>` element and validates inside `submit`. The JSON import path should receive the same level of validation, especially for field types, required fields, and code size limits.

## Supply-chain guard in bunfig.toml

Bun dependency installation is guarded by a 24-hour minimum release age.

```toml
# bunfig.toml
[install]
saveTextLockfile = true
# 24h supply-chain guard: skip package versions published less than a day ago.
minimumReleaseAge = 86400
# Each entry bypasses the 24h guard for one package — confirm with the user
# before adding any.
minimumReleaseAgeExcludes = [
  "@lovable.dev/vite-tanstack-config",
  "@lovable.dev/mcp-js",
  "@lovable.dev/ai-gateway",
  "@lovable.dev/email-js",
  "@lovable.dev/webhooks-js",
]
```

Review points:

- `minimumReleaseAge = 86400` means Bun will skip package versions published less than 24 hours ago.
- `saveTextLockfile = true` keeps the lockfile in plain text so dependency changes are visible in version control.
- `minimumReleaseAgeExcludes` deliberately bypasses the guard for the listed `@lovable.dev` packages. Add new entries only after confirming the package is trusted.

## Checklist before moving to a server-backed store

- Add authentication and authorization for every snippet CRUD endpoint.
- Validate imported JSON server-side: enforce field types, required fields, and code-length limits.
- Treat `snippet.code` as untrusted input when sending it to a server or storing it in a database.
- Avoid inserting snippet content as raw HTML. The current components pass `s.code` to `CodePreview` and `navigator.clipboard.writeText` as a string.
- Encrypt snippet content at rest and in transit, especially because code snippets can contain secrets.
- Keep clipboard operations user-initiated to respect browser security and avoid surprising data disclosure.
- Audit `minimumReleaseAgeExcludes` whenever dependencies change.
- Preserve the form validation behavior found in `SnippetFormModal.tsx` and extend it to import and API paths.

## Related

- [Snippet Store and Hooks Reference](doc:2fd3d6b6-44d3-402d-b108-0d5fb4047eb3)
- [How to Swap the Snippet Storage Backend](doc:5e46916b-a8a9-4416-8fe4-504eb05e1e7d)
- [Environment, Tooling and Scripts Configuration](doc:e089be17-d331-4e11-acc4-7b553022eee1)