# Dialogs, menus, and popovers

CodeKnit uses a set of pop-up panels to help you confirm actions, pick options, and see extra details without leaving the page you're on. This page explains each type of overlay you might see, how it opens and closes, and how to use it with a keyboard.

## Who this is for

This page is for anyone using CodeKnit for the first time, and for anyone who wants to understand why some panels close when they select outside them and others don't. You don't need any technical background to follow along.

## The overlay types at a glance

CodeKnit shows overlays in several forms. Each one has a specific job:

- **Confirmation dialogs** ask you to approve or review something before it happens.
- **Alert dialogs** appear before a destructive action, such as deleting a snippet or resetting your library. They need a clear decision from you before anything changes.
- **Dropdown menus** open from a button and list a set of actions or options.
- **Context menus** open when you right-click an area and offer actions for that item.
- **Popovers** show a small panel of extra content or controls anchored to a button or field.
- **Hover cards** show a short preview when you rest your pointer on an element. You don't need to choose anything.
- **Selects** let you choose one value from a list, such as a language or category.

Figure: Overlay types and what they do

```mermaid
graph LR
  A["Action or element"] --> B["Dialog or alert dialog"]
  A --> C["Dropdown or context menu"]
  A --> D["Popover"]
  A --> E["Hover card"]
  A --> F["Select list"]
```

This diagram shows how each overlay connects to the control that opens it.

## Confirmation dialogs

A confirmation dialog appears in the middle of the screen and covers the rest of the page. It asks you to confirm an action or enter details before CodeKnit continues.

**How you close it:**

- Select the button that confirms or cancels the action.
- Select the **Close** icon in the corner of the dialog.
- Press **Esc** on your keyboard.
- Select the dimmed area behind the dialog.

Focus stays inside the dialog while it's open. Press **Tab** to move through its buttons and fields. When the dialog closes, focus returns to the control that opened it.

## Alert dialogs for destructive actions

Alert dialogs protect your work. CodeKnit uses them before actions that remove or overwrite data, such as deleting a snippet or resetting all of your data.

> [!WARNING]
> Deleting a snippet or resetting your data can't be undone. Export your library first if you want a backup.

Unlike a standard dialog, an alert dialog doesn't close when you select the dimmed area behind it. This stops you from dismissing it by accident. You need to choose one of the buttons, or press **Esc**, to leave it.

- Select the action button, such as **Delete**, to confirm.
- Select **Cancel** or press **Esc** to keep your data as it is.

Figure: Alert dialog decision flow

```mermaid
stateDiagram-v2
  [*] --> Trigger: You start a destructive action
  Trigger --> Dialog: Alert dialog appears
  Dialog --> Confirm: You select Delete
  Dialog --> Cancel: You select Cancel or press Esc
  Confirm --> [*]: Action runs
  Cancel --> [*]: No changes are made
```

The decision to confirm or cancel is always explicit—you never leave an alert dialog by accident.

## Dropdown menus

A dropdown menu opens when you select a button with a small arrow or a **More** icon. It lists related actions, such as copying, editing, or deleting.

- Select the trigger button to open the menu.
- Select an option to run it. The menu closes after you choose.
- Select anywhere outside the menu, or press **Esc**, to close it without choosing.

**Keyboard behavior:**

- Press **Enter** or **Space** on the trigger to open the menu.
- Press **Arrow Down** and **Arrow Up** to move between options.
- Press **Enter** to run the highlighted option.
- Press **Esc** to close the menu and return focus to the trigger.

## Context menus

A context menu opens when you right-click an item, such as a snippet card. It offers actions for that item only.

- Right-click the item to open the menu at your pointer.
- Select an action to run it.
- Select anywhere else, or press **Esc**, to close the menu.

Context menus use the same arrow-key and **Esc** behavior as dropdown menus. If you prefer a keyboard, you can often open a context menu with the **Menu** key or **Shift+F10** while focus is on the item.

## Popovers

A popover is a small panel attached to a button or field. It shows extra content, such as filter options or a short form.

- Select the button to open the popover.
- Select the button again, select outside the panel, or press **Esc** to close it.

Focus moves into the popover when it opens. Press **Tab** to move through its controls. Press **Esc** to close it and return focus to the button that opened it.

## Hover cards

A hover card gives you a quick preview of an item, such as a snippet's details, without opening it. It appears after you rest your pointer on the element for a short moment.

- Move your pointer over the element to show the card.
- Move your pointer away to hide it.

> [!NOTE]
> Hover cards are for viewing only. They don't contain buttons you need to use. Because they depend on a pointer, keyboard users should open the full item instead to see the same details.

## Selects

A select shows your current choice in a field. When you open it, a list of options appears.

- Select the field to open the list.
- Select an option to choose it. The list closes and the field shows your choice.
- Select outside the list, or press **Esc**, to close it without changing your choice.

**Keyboard behavior:**

- Press **Enter**, **Space**, or **Arrow Down** on the focused field to open the list.
- Press **Arrow Down** and **Arrow Up** to move through options.
- Press **Enter** to choose the highlighted option.
- Type a letter to jump to an option that starts with that letter.

## Keyboard summary

| Key | What it does |
| --- | --- |
| **Tab** | Moves focus through the controls inside an open overlay |
| **Arrow Down** and **Arrow Up** | Moves through menu items and select options |
| **Enter** or **Space** | Opens a trigger or chooses the highlighted item |
| **Esc** | Closes the open overlay and returns focus to the control that opened it |

## Related

- [Snippet card actions menu](doc:1747b034-ccee-417b-9cc0-ddb942f5226b)
- [Snippet deletion and recovery](doc:ceecf7fd-f503-4ff7-a0f2-2926e5ea39be)
- [Settings, import, and export features](doc:93828d7d-aee1-4332-b449-4a96a92ccff0)
- [Snippet duplication and copy management](doc:3e77129c-351e-4a41-84ca-be2cf914bf88)
- [Local data storage and persistence](doc:8ac3e7b1-9b83-4aed-9705-427ba72c7c1e)
