# Archiving and pinning snippets

Archiving and pinning help you keep your snippet library tidy. Archive snippets you no longer use so they stop cluttering your main views. Pin the snippets you reach for most so they are easier to spot.

This page explains how each state works, where you find it, and how it interacts with favorites, search, and the counts shown in the sidebar and on the Dashboard.

## Pin a snippet to keep it prominent

Pinning marks a snippet as important to you. A pinned snippet shows a **Pinned** label on its card, so you can spot it quickly.

To pin or unpin a snippet, open the **More actions** menu on the snippet card and choose **Pin to top** or **Unpin snippet**. CodeKnit confirms the change with a short message, such as "Snippet pinned to top."

Pinning is separate from favorites. You can pin a snippet, favorite it, both, or neither.

> [!NOTE]
> You can pin or unpin a snippet only from the **More actions** menu on its card. The snippet details window and the new or edit snippet form do not include pin or archive controls.

## Archive a snippet you no longer need

Archiving moves a snippet out of your active library without deleting it. Archived snippets keep all their code, tags, and history, and you can restore them at any time.

To archive a snippet, open the **More actions** menu on the snippet card and choose **Archive snippet**. CodeKnit confirms with "Snippet archived."

> [!NOTE]
> Archiving is reversible. Only deleting a snippet removes it permanently.

## View archived snippets

Archived snippets have their own place in the sidebar. Select **Archived** in the sidebar to see every snippet you have archived. The page title reads **Archived Snippets**, and the count next to **Archived** shows how many snippets are in that section.

Archived snippets do not appear in the main snippet lists for **Dashboard**, **All Snippets**, **Favorites**, or **Recently Added**. The following diagram shows how a snippet moves between the active library and the archive.

Figure: Snippet archive and restore lifecycle

```mermaid
stateDiagram-v2
    [*] --> Active
    Active --> Archived: Archive snippet
    Archived --> Active: Restore snippet
    Active --> [*]: Delete snippet
    Archived --> [*]: Delete snippet
```

## Restore an archived snippet

To bring a snippet back, select **Archived** in the sidebar, open the **More actions** menu on the snippet, and choose **Restore snippet**. CodeKnit confirms with "Snippet restored," and the snippet returns to your active library.

## How archiving and pinning work with other features

Archiving and pinning affect what you see in different parts of the app. The table below summarizes the interactions.

| Feature | Archived snippets | Pinned snippets |
|---|---|---|
| **All Snippets** | Hidden | Shown with a **Pinned** label |
| **Favorites** | Hidden, even if favorited | Shown with a **Pinned** label |
| **Recently Added** | Hidden | Shown with a **Pinned** label |
| **Search and filters** | Hidden from the main list | Shown with a **Pinned** label |
| **Archived** section | Shown | Shown with a **Pinned** label if still pinned |
| **Sidebar counts** | Counted only under **Archived** | Counted in the normal sections |
| **Dashboard statistics** | Included in total and favorite counts | Not affected |

Some details to know:

- **Favorites:** The **Favorites** count and list in the sidebar skip archived snippets. A favorited snippet that you archive stays favorited, and it reappears in **Favorites** after you restore it.
- **Search:** The search box and filters work on the section you are viewing. Searching **All Snippets** does not return archived snippets. When you are in the **Archived** section, search and filters apply to archived snippets.
- **Dashboard statistics:** The totals on the Dashboard page count all snippets on the device, including archived ones. The **Total snippets** and **Favorites** statistics do not exclude archived items.
- **Sidebar counts:** The **All Snippets** and **Favorites** counts in the sidebar exclude archived snippets. The **Archived** count shows only archived snippets.

> [!NOTE]
> Archived snippets are kept on this device, just like the rest of your library. Export your library from **Settings** if you want a backup of archived items too.

## Related

- [Understanding snippet metadata and properties](doc:83ad6eea-198e-4ef0-8796-8820c3ef129a)
- [Snippet duplication and copy management](doc:3e77129c-351e-4a41-84ca-be2cf914bf88)
- [Snippet Dashboard and statistics](doc:a057a523-3c24-4a31-b48d-251a36b47e36)
- [How to use advanced search and multi-filter workflows](doc:41bcd2ac-8788-4305-af23-e43ee3861cb8)
- [Local data storage and persistence](doc:8ac3e7b1-9b83-4aed-9705-427ba72c7c1e)
