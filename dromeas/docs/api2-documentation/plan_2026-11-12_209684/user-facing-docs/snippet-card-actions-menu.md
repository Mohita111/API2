# Snippet card actions menu

Use the actions menu on each snippet card to copy, edit, duplicate, favorite, archive, pin, or delete a snippet without opening it first. The menu keeps the most common tasks one click away from your library.

## What the menu does

Each snippet card has its own actions menu. The menu offers these actions:

- **Copy**: Copy the snippet's code so you can paste it somewhere else.
- **Edit**: Open the snippet so you can change its title, code, or other details.
- **Duplicate**: Make a new copy of the snippet to use as a starting point for a variation. See [Snippet duplication and copy management](doc:3e77129c-351e-4a41-84ca-be2cf914bf88) for more on working with copies.
- **Favorite**: Mark or unmark the snippet as a favorite so it's easier to find later.
- **Archive** or **Pin**: Move a snippet out of your main list, or keep an important snippet at the top. See [Archiving and pinning snippets](doc:272030ad-733c-4c3e-9dfc-a6a94154f17a) for details.
- **Delete**: Remove the snippet from your library. A confirmation step appears first. See [Snippet deletion and recovery](doc:ceecf7fd-f503-4ff7-a0f2-2926e5ea39be) to learn how deletion and recovery work.

Figure: Actions available from the snippet card menu
```mermaid
graph LR
    A["Snippet card"] --> B["Actions menu"]
    B --> C["Work with code"]
    B --> D["Organize"]
    B --> E["Remove"]
    C --> F["Copy"]
    C --> G["Edit"]
    C --> H["Duplicate"]
    D --> I["Favorite"]
    D --> J["Archive or pin"]
    E --> K["Delete"]
    K --> L["Confirmation dialog"]
```

## Where the menu appears

The menu is part of each snippet card, so you can use it in both the grid and list views of your library. The actions stay the same in either layout.

## When actions change

The menu adapts to the snippet's current state. A snippet that is already favorited shows an option to unfavorite it, and an archived snippet shows an option to unarchive it. If an action doesn't apply to a snippet in its current state, the menu shows the action that moves the snippet to its next state instead.

## Who it's for

The actions menu helps anyone who manages a growing collection of snippets. Use it when you want to act on a single snippet quickly, without switching to its full view.

## Working with the menu

The menu opens over your snippet library, so it works like other menus in the app. For more on how these overlays behave, see [Dialogs, menus, and popovers](doc:b6887397-9b95-4212-a3d1-757629b9bf8c).

Your changes stay on your device. The app saves snippet changes in your browser, so actions such as favoriting, archiving, or deleting take effect in your local library. See [Local data storage and persistence](doc:8ac3e7b1-9b83-4aed-9705-427ba72c7c1e).

## Next steps

- [Snippet duplication and copy management](doc:3e77129c-351e-4a41-84ca-be2cf914bf88)
- [Archiving and pinning snippets](doc:272030ad-733c-4c3e-9dfc-a6a94154f17a)
- [Snippet deletion and recovery](doc:ceecf7fd-f503-4ff7-a0f2-2926e5ea39be)
- [Keyboard shortcuts reference](doc:bcc89e2f-3b40-40b5-8c1e-bdb1df296fb1)
