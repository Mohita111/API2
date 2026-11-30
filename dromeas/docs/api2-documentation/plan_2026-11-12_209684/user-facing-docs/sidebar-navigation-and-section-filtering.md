# Sidebar navigation and section filtering

The **sidebar** helps you move around your snippet library. Use it to jump between sections of your collection and to narrow the snippet list so you can find what you need faster.

> [!NOTE]
> The exact section names and layout in your sidebar can vary by version. The navigation described here reflects the standard CodeKnit experience.

## Who this is for

This page is for anyone who keeps code snippets in CodeKnit and wants to get around a growing library without scrolling through everything. If you're new to CodeKnit, the sidebar is a good place to start. It shows the main areas of your library at a glance.

## What the sidebar lets you do

- **Move between sections.** Use the sidebar to go to different areas of CodeKnit, such as your snippets and your dashboard.
- **Narrow your snippet list.** Pick a section filter to show only the snippets that match it.
- **Keep your place.** Moving between areas doesn't change your saved snippets. Your library stays the same no matter which section you view.

The navigation flow from one area to another looks like this:

Figure: Moving between sections with the sidebar
```mermaid
graph LR
    A[Open the sidebar] --> B[Choose a section]
    B --> C[Dashboard]
    B --> D[Snippet library]
    D --> E[Pick a section filter]
    E --> F[Filtered snippet list]
    F --> G[Clear the filter]
    G --> D
```

## Filtering the snippet list

Section filters work as a focus tool. They reduce the visible list and leave your library untouched. When you clear a filter, the full list returns.

Filtering is a view-level change only. Your snippets, favorites, and archived items stay exactly where they are, no matter which section or filter you're currently viewing.

## Working across screen sizes

The sidebar adapts to the width of your browser window. On wide screens, it stays visible next to your content. On smaller screens, it may collapse so you have more room to read and edit code. Open it again whenever you need to switch sections.

## Related

- [Snippet dashboard and statistics](doc:a057a523-3c24-4a31-b48d-251a36b47e36)
- [Archiving and pinning snippets](doc:272030ad-733c-4c3e-9dfc-a6a94154f17a)
- [Local data storage and persistence](doc:8ac3e7b1-9b83-4aed-9705-427ba72c7c1e)
