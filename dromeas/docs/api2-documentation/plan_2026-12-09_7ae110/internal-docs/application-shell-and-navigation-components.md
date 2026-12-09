# Application shell and navigation components

The application shell is composed of two top-level components: `AppLayout`, which owns the main UI state and handlers, and `AppSidebar`, which renders navigation, filters, and footer actions. Everything is wrapped in `TooltipProvider` and `SidebarProvider` from the `/components/ui` layer.

## Shell composition

`AppLayout.tsx` renders `AppSidebar`, `SidebarInset`, and four dialog overlays as siblings inside `SidebarProvider`. The `SidebarInset` contains the sticky header and the main content region.

Figure: Application shell component composition

```mermaid
graph TD
    AppLayout --> TooltipProvider
    TooltipProvider --> SidebarProvider
    SidebarProvider --> AppSidebar
    SidebarProvider --> SidebarInset
    SidebarProvider --> DetailViewer
    SidebarProvider --> FormModal
    SidebarProvider --> ConfirmDelete
    SidebarProvider --> SettingsDialog
    SidebarInset --> Header
    SidebarInset --> Main
    AppSidebar --> NavGroup
    AppSidebar --> CategoryGroup
    AppSidebar --> LanguageGroup
    AppSidebar --> Footer
```

The four dialogs are mounted in `AppLayout.tsx`:

- `SnippetDetailViewer`
- `SnippetFormModal`
- `ConfirmDeleteDialog`
- `SettingsDialog`

`AppSidebar` consumes sidebar primitives from `@/components/ui/sidebar`, including `Sidebar`, `SidebarContent`, `SidebarFooter`, `SidebarGroup`, `SidebarMenu`, `SidebarMenuBadge`, `SidebarMenuButton`, and `useSidebar`.

## AppLayout state

`AppLayout.tsx` is a stateful component with no props. It reads snippets and mutations from `useSnippets()` in `@/lib/snippets/store`.

| State | Type | Initial value | Purpose |
|---|---|---|---|
| `section` | `Section` | `"dashboard"` | Active navigation section |
| `filters` | `SnippetFilters` | `DEFAULTS` | Query, language, category, tag, and sort filters |
| `layout` | `"grid" \| "list"` | `"grid"` | Card display mode, persisted to localStorage |
| `formOpen` | `boolean` | `false` | Opens `SnippetFormModal` |
| `editing` | `Snippet \| null` | `null` | Snippet being edited, if any |
| `viewingId` | `string \| null` | `null` | ID shown in `SnippetDetailViewer` |
| `deleting` | `Snippet \| null` | `null` | Snippet pending delete confirmation |
| `settingsOpen` | `boolean` | `false` | Opens `SettingsDialog` |

Language and category are not separate top-level state values; they live inside the `filters` object.

### Default filters and section titles

```ts
const DEFAULTS: SnippetFilters = { query: "", language: "all", category: "all", tag: "all", sort: "recent" };
const TITLES: Record<Section, string> = {
  dashboard: "Your Snippets", all: "All Snippets", favorites: "Favorites", recent: "Recently Added", archived: "Archived Snippets",
};
```

`TITLES` provides the heading text for every section. The dashboard section renders a smaller `h2` heading; all other sections render an `h1`.

### Derived values

`viewing` resolves the current `viewingId` against the snippets array:

```ts
const viewing = snippets.find((s) => s.id === viewingId) ?? null;
```

Categories are derived from snippets with counts and sorted alphabetically:

```ts
const categories = useMemo(() => {
  const m = new Map<string, number>();
  snippets.forEach((s) => m.set(s.category, (m.get(s.category) ?? 0) + 1));
  return [...m].map(([name, count]) => ({ name, count })).sort((a, b) => a.name.localeCompare(b.name));
}, [snippets]);
```

Tags are derived as a sorted unique list:

```ts
const tags = useMemo(() => [...new Set(snippets.flatMap((s) => s.tags))].sort(), [snippets]);
```

### Visible snippets computation

The `visible` memo combines the filter state with section-specific overrides:

```ts
const visible = useMemo(() => {
  const f = { ...filters, favoritesOnly: section === "favorites", archivedOnly: section === "archived", sort: section === "recent" ? "recent" as const : filters.sort };
  const r = filterSnippets(snippets, f);
  return section === "recent" ? r.slice(0, 10) : r;
}, [snippets, filters, section]);
```

This is the key section behavior:

- `favorites` adds `favoritesOnly: true`
- `archived` adds `archivedOnly: true`
- `recent` forces `sort: "recent"` and truncates to 10 items

The actual filtering runs through `filterSnippets` from `@/lib/snippets/filter`.

Figure: Section, filter, and render pipeline

```mermaid
graph LR
    Snippets[useSnippets] --> Filter[filterSnippets]
    Filters[AppLayout filters] --> Filter
    Section[Active section] --> Overrides[favoritesOnly archivedOnly sort]
    Overrides --> Filter
    Filter --> RecentCheck["recent section?"]
    RecentCheck -->|yes| Slice[slice 0 to 10]
    RecentCheck -->|no| Visible
    Slice --> Visible
    Visible --> EmptyCheck["visible.length equals 0?"]
    EmptyCheck -->|yes| EmptyState
    EmptyCheck -->|no| Cards[SnippetCard grid or list]
```

### Layout persistence

On first mount, `AppLayout` restores the saved layout from localStorage:

```ts
useEffect(() => {
  const saved = localStorage.getItem("codeknit.layout");
  if (saved === "list" || saved === "grid") setLayout(saved);
}, []);
```

`changeLayout` updates state and persists the new value:

```ts
const changeLayout = (l: "grid" | "list") => { setLayout(l); localStorage.setItem("codeknit.layout", l); };
```

## Action handlers in AppLayout

### openNew

Opens the form modal in create mode:

```ts
const openNew = () => { setEditing(null); setFormOpen(true); };
```

This is called from the header **New Snippet** button, the sidebar footer **New Snippet** button, and the `EmptyState` action button.

### openEdit

Opens the form modal in edit mode and closes any open detail viewer:

```ts
const openEdit = (s: Snippet) => { setViewingId(null); setEditing(s); setFormOpen(true); };
```

### Mutation handlers

The shell wraps each store mutation with toast feedback. Each handler accepts a `Snippet` and catches errors into `toast.error`:

```ts
const fav = (s: Snippet) => toggleFavorite(s.id).catch((e: Error) => toast.error(e.message));
const pin = (s: Snippet) => togglePinned(s.id).then(() => toast.success(s.isPinned ? "Snippet unpinned" : "Snippet pinned to top")).catch((e: Error) => toast.error(e.message));
const archive = (s: Snippet) => toggleArchived(s.id).then(() => toast.success(s.isArchived ? "Snippet restored" : "Snippet archived")).catch((e: Error) => toast.error(e.message));
const trackCopy = (s: Snippet) => recordCopy(s.id).catch((e: Error) => toast.error(`Copied, but usage could not be saved: ${e.message}`));
```

### confirmDelete

`confirmDelete` is the only async handler that performs the remove operation:

```ts
const confirmDelete = async () => {
  if (!deleting) return;
  try {
    await remove(deleting.id);
    if (viewingId === deleting.id) setViewingId(null);
    toast.success("Snippet deleted");
  } catch (e) { toast.error((e as Error).message); }
  setDeleting(null);
};
```

It clears the detail viewer when the deleted snippet is currently being viewed, then closes the delete dialog by resetting `deleting` to `null`.

Figure: Confirm delete flow

```mermaid
sequenceDiagram
    participant Card as SnippetCard
    participant Layout as AppLayout
    participant Store as useSnippets
    participant Dialog as ConfirmDeleteDialog
    Card->>Layout: onDelete sets deleting(s)
    Layout->>Dialog: open becomes true
    Dialog->>Layout: onConfirm confirmDelete
    Layout->>Store: remove("deleting.id")
    Store-->>Layout: resolves
    Layout->>Layout: clear viewingId if matching
    Layout->>Layout: setDeleting(null)
```

## AppSidebar navigation

`AppSidebar.tsx` exports the `Section` union:

```ts
export type Section = "dashboard" | "all" | "favorites" | "recent" | "archived";
```

The component receives all navigation and filter state as props:

```ts
interface Props {
  section: Section;
  onSection: (s: Section) => void;
  language: Language | "all";
  onLanguage: (l: Language | "all") => void;
  category: string;
  onCategory: (c: string) => void;
  categories: { name: string; count: number }[];
  counts: { all: number; favorites: number; archived: number };
  onNew: () => void;
  onSettings: () => void;
}
```

### Navigation array

The primary navigation is defined as a local `nav` array:

```ts
const nav = [
  { id: "dashboard" as const, label: "Dashboard", icon: LayoutDashboard },
  { id: "all" as const, label: "All Snippets", icon: Library, count: p.counts.all },
  { id: "favorites" as const, label: "Favorites", icon: Star, count: p.counts.favorites },
  { id: "recent" as const, label: "Recently Added", icon: Clock },
  { id: "archived" as const, label: "Archived", icon: Archive, count: p.counts.archived },
];
```

Each entry uses a Lucide icon component. Counts are optional. The render loop displays a `SidebarMenuBadge` only when `count !== undefined`:

```tsx
{n.count !== undefined && <SidebarMenuBadge>{n.count}</SidebarMenuBadge>}
```

### Counts passed from AppLayout

The counts are computed in `AppLayout.tsx` before being passed to `AppSidebar`:

```tsx
counts={{
  all: snippets.filter((s) => !s.isArchived).length,
  favorites: snippets.filter((s) => s.isFavorite && !s.isArchived).length,
  archived: snippets.filter((s) => s.isArchived).length
}}
```

The `recent` and `dashboard` sections intentionally have no badge.

### Category and language groups

After the main nav group, `AppSidebar` renders two additional groups:

1. **Categories**, one row per `{ name, count }` item from `p.categories`, with a `Folder` icon and badge.
2. **Languages**, one row per `LANGUAGES` entry, with a color dot from `LANG_DOT` and no badge.

Both category and language rows toggle their own filter state:

```tsx
onClick={go(() => p.onCategory(p.category === c.name ? "all" : c.name))}
```

```tsx
onClick={go(() => p.onLanguage(p.language === l ? "all" : l))}
```

Clicking the currently active category or language resets it to `"all"`.

### Sidebar header and footer

The sidebar header renders the CodeKnit brand mark and name. The footer contains:

- A full-width **New Snippet** button wired to `p.onNew`
- The "My workspace" summary
- A settings icon button wired to `p.onSettings`

## Mobile close behavior

`AppSidebar` uses `useSidebar()` to access the mobile open state setter:

```ts
const { setOpenMobile } = useSidebar();
```

It defines a `go` helper that wraps any handler and closes the mobile sidebar after the handler runs:

```ts
const go = (fn: () => void) => () => { fn(); setOpenMobile(false); };
```

Every clickable navigation element runs through `go`:

- Nav section buttons: `onClick={go(() => p.onSection(n.id))}`
- Category buttons: `onClick={go(() => p.onCategory(...))}`
- Language buttons: `onClick={go(() => p.onLanguage(...))}`
- Footer **New Snippet**: `onClick={go(p.onNew)}`
- Footer settings: `onClick={go(p.onSettings)}`

This means selecting a section, category, language, or footer action on mobile updates the app state and closes the mobile sidebar in the same click.

## Dialog mounting

Dialogs are mounted at the end of `AppLayout`, as siblings to `SidebarInset` inside `SidebarProvider`.

### ConfirmDeleteDialog

```tsx
<ConfirmDeleteDialog open={!!deleting} title={deleting?.title} onOpenChange={(o) => !o && setDeleting(null)} onConfirm={confirmDelete} />
```

`ConfirmDeleteDialog.tsx` wraps Radix `AlertDialog`. Its props are:

```ts
{
  title?: string | undefined;
  open: boolean;
  onOpenChange: (o: boolean) => void;
  onConfirm: () => void;
}
```

The component displays the snippet title in the `AlertDialogDescription` and renders a destructive `AlertDialogAction` bound to `onConfirm`. The `onOpenChange` prop resets `deleting` only when the dialog closes, so opening is driven solely by the `deleting` state.

### SettingsDialog

```tsx
<SettingsDialog open={settingsOpen} onOpenChange={setSettingsOpen} />
```

`SettingsDialog.tsx` wraps the Radix `Dialog` component and exposes `open` and `onOpenChange`. It is opened from `AppSidebar` through:

```tsx
onSettings={() => setSettingsOpen(true)}
```

The dialog itself handles export, import, and reset operations through `useSnippets()`. It is not managed by any per-item state, unlike the delete dialog.

### Form modal and detail viewer

`SnippetFormModal` receives `open={formOpen}` and `onOpenChange={setFormOpen}`, plus `editing` and the derived category names:

```tsx
<SnippetFormModal open={formOpen} onOpenChange={setFormOpen} editing={editing} categories={categories.map((c) => c.name)} />
```

`SnippetDetailViewer` receives the resolved `viewing` snippet and a null-setter for close:

```tsx
<SnippetDetailViewer
  snippet={viewing} onClose={() => setViewingId(null)}
  onEdit={() => viewing && openEdit(viewing)}
  onDelete={() => viewing && setDeleting(viewing)}
  onToggleFavorite={() => viewing && fav(viewing)}
  onRecordCopy={() => viewing && trackCopy(viewing)}
/>
```

## Empty-state handling

`EmptyState.tsx` renders in the ready state when `visible.length === 0`:

```tsx
<EmptyState filtered={hasActive || section === "favorites"} onClear={() => { clear(); setSection("all"); }} onCreate={openNew} />
```

The `filtered` flag is true when any filter is active, or when the user is on the `favorites` section. The component branches on that flag:

- **Filtered mode**, `SearchX` icon, default title "No snippets match", and a secondary **Clear filters** button bound to `onClear`.
- **Empty mode**, `FileCode2` icon, default title "No snippets yet", and a default **+ New Snippet** button bound to `onCreate`.

`clear` resets filters while preserving the current sort:

```ts
const clear = () => setFilters((f) => ({ ...DEFAULTS, sort: f.sort }));
```

The `onClear` handler also switches the section to `"all"`.

## Add a navigation section

To add a new section to the shell, update both `AppSidebar.tsx` and `AppLayout.tsx`.

1. Extend the `Section` union in `AppSidebar.tsx`:

   ```ts
   export type Section = "dashboard" | "all" | "favorites" | "recent" | "archived" | "pinned";
   ```

2. Add a `nav` entry with an icon and an optional badge count:

   ```ts
   { id: "pinned" as const, label: "Pinned", icon: Pin, count: p.counts.pinned },
   ```

   If the new entry uses a count, extend the `Props` interface and the `counts` object passed from `AppLayout`.

3. Add a title in `AppLayout.tsx`:

   ```ts
   const TITLES: Record<Section, string> = {
     dashboard: "Your Snippets",
     all: "All Snippets",
     favorites: "Favorites",
     recent: "Recently Added",
     archived: "Archived Snippets",
     pinned: "Pinned Snippets",
   };
   ```

4. Update the visibility computation in `AppLayout.tsx` if the section changes filtering behavior. The current pattern extends the filter object with section-specific booleans:

   ```ts
   const f = {
     ...filters,
     favoritesOnly: section === "favorites",
     archivedOnly: section === "archived",
     pinnedOnly: section === "pinned",
     sort: section === "recent" ? "recent" as const : filters.sort,
   };
   ```

5. If the section is filtered by default, include it in the `EmptyState` `filtered` condition:

   ```tsx
   <EmptyState filtered={hasActive || section === "favorites" || section === "pinned"} ... />
   ```

6. Ensure `filterSnippets` in `@/lib/snippets/filter` understands any new override field before the section behaves correctly.

## Change dialog wiring

The shell keeps dialog ownership centralized in `AppLayout`. To add a new top-level dialog:

1. Add a state value, usually a boolean or a target entity:

   ```ts
   const [exportOpen, setExportOpen] = useState(false);
   ```

2. Mount the dialog as a sibling of `SidebarInset` inside `SidebarProvider`:

   ```tsx
   <ExportDialog open={exportOpen} onOpenChange={setExportOpen} />
   ```

3. Pass a handler to the component that should trigger it. For sidebar triggers, pass the handler through `AppSidebar` props and wrap the click with `go` so the mobile sidebar closes.

The existing wiring pattern is:

- `settingsOpen` is set from `AppSidebar`
- `formOpen` and `editing` are set from `SnippetCard`, `SnippetDetailViewer`, and `EmptyState`
- `deleting` is set from `SnippetCard` and `SnippetDetailViewer`, and consumed by `ConfirmDeleteDialog`
- `viewingId` is set from `SnippetCard` and consumed by `SnippetDetailViewer`

Keep the same convention: dialogs receive ``open` and `onOpenChange` props, while entity dialogs such as `ConfirmDeleteDialog` receive a nullable entity, a boolean `open`, and an `onConfirm` handler. This centralizes dialog state and prevents duplicate or orphaned overlays when the shell unmounts.

## Related

- [Project Tour for New Contributors](doc:26fd6888-1509-4e68-b2d1-25a1c77bf41f) for where the shell sits in the broader repository layout.
- [System Architecture Overview](doc:448db9c4-210e-4e7e-b7fc-25047c8a67f6) for the layered architecture that `AppLayout` orchestrates.