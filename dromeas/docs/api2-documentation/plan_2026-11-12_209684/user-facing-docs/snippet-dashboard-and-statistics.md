# Snippet dashboard and statistics

See your entire snippet library at a glance when you open CodeKnit. The dashboard is the default view when you launch the app, and it gives you a quick overview of what you've saved and how your collection is shaping up.

Once your snippets have finished loading, three statistics appear in prominent cards across the top of your screen:

**Total snippets** shows the total number of code snippets you've saved in your library. This number updates whenever you create or delete a snippet.

**Favorites** displays how many snippets you've starred for quick access. Favoriting is a way to mark snippets that you use frequently or find most valuable, making them easy to find later when you open the Favorites section.

**Languages** tells you how many different programming languages are represented in your library. Below this number, you'll see the full list of languages you've used—for example, "JavaScript, Python, SQL, Markdown"—or "none yet" if you haven't saved any snippets.

Figure: Dashboard statistics at a glance
```mermaid
graph LR
    A[Open CodeKnit] --> B[Dashboard loads]
    B --> C[Total snippets]
    B --> D[Favorites]
    B --> E[Languages]
    C --> C1[Number in your library]
    D --> D1[Starred for quick access]
    E --> E1[Unique languages used]
```

Each card includes a small icon and a helpful hint that explains what the number means in simple terms, such as "in your library" for total snippets or "starred for quick access" for favorites. While your library is still loading, you'll see placeholder cards instead.

Below the statistics, the **Your Snippets** section shows your snippet library with search and filter controls, so you can jump from a summary view directly into finding a specific snippet.

## How the dashboard helps you

The dashboard serves as your library's control center. At a quick glance, you can see:

- Whether your collection is growing and how many snippets you have
- How well-organized you are by favorites
- What programming languages you work with most often

This snapshot is especially useful when you're just opening CodeKnit to refresh your memory about what's stored, or when you want to understand the breadth and depth of your code collection before diving in to search for something specific.

The statistics update automatically as you change your library. Star or unstar a snippet and the Favorites count changes right away. Create or delete a snippet and the Total snippets number adjusts. Save a snippet in a language you haven't used before and the Languages count increases.

Figure: How dashboard statistics stay current
```mermaid
graph TD
    Create[Create or edit a snippet] --> Recalc[Stats recalculate]
    Star[Star or unstar a snippet] --> Recalc
    Delete[Delete a snippet] --> Recalc
    Recalc --> Total[Total snippets updates]
    Recalc --> Favorites[Favorites count updates]
    Recalc --> Languages[Languages count updates]
```

## Related features

Learn more about the actions that affect your statistics in [Snippet Card Actions Menu](doc:1747b034-ccee-417b-9cc0-ddb942f5226b), explore how to create copies with [Snippet Duplication and Copy Management](doc:3e77129c-351e-4a41-84ca-be2cf914bf88), or understand how your data is kept safe with [Local Data Storage and Persistence](doc:8ac3e7b1-9b83-4aed-9705-427ba72c7c1e). For a broader introduction, see the [CodeKnit Product Overview and Key Features](doc:974baa76-075c-4aa7-9deb-832a766575f7).
