# Getting started with the snippet library

The Snippet Library helps you save and reuse pieces of code. Each snippet stores a title, description, language, category, tags, and the code itself. You can mark a snippet as a favorite, pin it, archive it, copy it, or open it to see full details.

## Understand the main layout

When you open the Snippet Library, you'll see the following areas:

- **Sidebar navigation**, move between different parts of the app.
- **Search and filter bar**, narrow down which snippets appear.
- **Stats cards**, show quick summary information about your library.
- **Snippet grid**, displays your saved snippets as cards.

If you haven't saved anything yet, the grid shows an empty-state prompt instead.

## Save your first snippet

Figure: First-time user journey from empty state to saved snippet

```mermaid
graph LR
    A[Open Snippet Library] --> B[See empty state]
    B --> C[Click + New Snippet]
    C --> D[Fill in snippet details]
    D --> E[Click Save Snippet]
    E --> F[See snippet card in grid]
```

1. Open the Snippet Library. If the library is empty, an empty-state prompt invites you to add your first snippet.
2. Click or tap **+ New Snippet**. The **New snippet** dialog opens.
3. In the **Title** field, enter a name for the snippet. This field is required.
4. Optionally, enter a **Description** that explains what the code does.
5. Choose a **Language** from the list.
6. Choose a **Category** from the list, or select **+ Custom category…** to type a new one.
7. Add one or more **Tags** to help identify the snippet later.
8. In the **Code** area, paste or type the code you want to save. This field is required.
9. Optionally, turn on **Mark as favorite** to flag the snippet as a favorite right away.
10. Click **Save Snippet**.

> [!NOTE]
> **Title** and **Code** are required. **Category** also needs a value, either choose an existing one or type a custom category.

After you save, the dialog closes and the new snippet appears in the snippet grid.

## Understand the snippet card

Each snippet card shows the following:

- The snippet **title**, which you can click to open the full view.
- A **language badge** that identifies the programming language.
- The snippet **category**.
- A **Pinned** indicator if the snippet is pinned.
- A short **description**, if you added one.
- Any **tags** you added, shown with a `#` prefix.
- The **Updated** date, or the creation date if the snippet has never been updated.
- A **Copy** button to copy the code to your clipboard.
- A **View** button to open the full snippet details.
- A **star icon** to add or remove the snippet from favorites.
- A **More actions** menu with options to pin, archive, edit, or delete the snippet.

## Find and open a saved snippet

After you save a few snippets, you can locate one by scanning the snippet grid. To see the full details:

1. Click the snippet **title** or click the **View** button on the snippet card.
2. The full snippet view opens, showing the title, description, language, category, tags, full code, and creation and update dates.
3. From this view, you can:
   - Click **Copy code** to copy the entire snippet.
   - Click **Favorite** to mark or unmark the snippet as a favorite.
   - Click **Edit** to change the snippet details.
   - Click **Delete** to remove the snippet.

When you're done, close the view to return to the snippet grid.


Now that you know the basics, see what else you can do:

- [Explore the full feature set](doc:4fc1cdf9-817a-4bf5-870e-8dc6066c0e92) to learn about favorites, pinning, archiving, and more.
- [Resolve common problems](doc:936e9614-a9cb-4a3f-96ad-a68012074273) when something goes wrong.
