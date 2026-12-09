# Snippet library features

The Snippet Library is your personal collection of reusable code. Save a snippet once, then quickly find it, open it, and copy the code whenever you need it. Every snippet can carry a title, description, language, category, tags, and the code itself. From the library, you can favorite, pin, archive, edit, or delete any snippet. You can also switch between a grid and a list layout, and the library remembers your choice for next time.

Figure: Snippet lifecycle and actions
```mermaid
graph LR
A[Save a snippet] --> B[Appears in library]
B --> C[View details]
B --> D[Card actions]
C --> E[Copy code]
D --> F[Favorite]
D --> G[Pin to top]
D --> H[Archive snippet]
D --> I[Edit]
D --> J[Delete]
```

## Save snippets with the details you need

When you save a snippet, you can provide:

- **Title** – a short name such as “Debounce utility”
- **Description** – optional context about what the code does
- **Language** – the programming language, chosen from a list such as JavaScript, TypeScript, Python, and more
- **Category** – an existing category or a custom one you create
- **Tags** – free-form labels that make snippets easier to find later
- **Code** – the actual code you want to reuse
- **Favorite** – a switch you can turn on right away to mark the snippet as a favorite

Title and code are required. The language defaults to JavaScript but you can change it. If you start to save a snippet and decide not to finish, you can cancel without saving.

## Browse your library in grid or list view

Your snippets appear as cards in a grid by default. Each card shows a preview of the code, the snippet title, language, category, pinned badge when applicable, description, tags, and the last updated date. In list view, the same information is arranged side by side so the code preview sits next to the snippet details.

You can switch between grid and list layout from the library. The layout you choose sticks around for your next visit, so you always start with the view you prefer.

## Take action from a snippet card

Every card gives you quick actions without opening the snippet:

- **Favorite** – star or unstar a snippet to mark it as a favorite
- **More actions** – a menu with pin/unpin, archive/restore, edit, and delete
- **Copy** – copies the snippet’s code to your clipboard
- **View** – opens the full snippet details

Clicking anywhere else on a card also opens the snippet details. The card preview gives you enough at a glance to recognize the snippet without opening it.

## Open a snippet for full details

When you open a snippet, a detail view shows everything:

- Language badge and category
- Title and description
- Tags as small labels
- Full code with syntax highlighting, scrollable within the window
- Dates the snippet was created and last updated
- Buttons for **Favorite**, **Delete**, **Edit**, and **Copy code**

From here you can edit the snippet, delete it, or copy the entire code. The **Copy code** button briefly changes to **Copied!** after you copy, so you know the code is on your clipboard.

## Copy code and track usage

Both the card and the detail view have a copy button. When you copy a snippet’s code, the library records that use. This helps you see which snippets you rely on most, without any extra steps on your part.

## Organize with favorites, pins, and the archive

Use favorites, pins, and the archive to keep your library tidy:

- **Favorites** – star snippets you want to find quickly. Favorited snippets show a filled star.
- **Pinned** – pin important snippets to the top of the library. Pinned snippets show a small **Pinned** badge.
- **Archived** – archive snippets you don’t need front and center, but don’t want to delete. Archived snippets can be restored anytime.

You can manage all three states from the more actions menu on a card, or from the favorite button in the detail view. Deleting a snippet asks for confirmation before it disappears, so you won’t accidentally remove something you meant to keep.

## Filter, sort, and find what you need

Use the search and filter bar to narrow down your snippets by search text, language, category, or tag. Sort options help you order the results in a way that makes sense for the moment. The library also provides dedicated sections so you can jump straight to:

- **Dashboard** – your main snippet library view
- **Favorites** – snippets you have starred
- **Recent** – snippets you added or updated recently
- **Archived** – snippets you have put away

Together, filters, sorting, and sections make it easy to locate the right snippet even as your collection grows.

## Related

- [Getting Started with the Snippet Library](doc:466efee1-40a2-4d78-8557-dbd1b0e93efa)
- [Snippet Library Glossary](doc:1a10b628-38ad-44bf-82a6-c70e96b6a9a1)
