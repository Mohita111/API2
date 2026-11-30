# Snippet duplication and copy management

Duplicate snippets to create variations and manage multiple copies of your code. This feature helps you build templates, maintain different versions, and track how often snippets are reused.

## What you can do

When you duplicate a snippet, CodeKnit creates a copy with a unique title so you can experiment with variations without affecting the original. Each duplicate is a completely independent snippet—you can edit, delete, or organize it separately from the source.

**Common use cases:**

- **Templating**: Create a base snippet, then duplicate it and customize for different scenarios
- **Version management**: Keep multiple implementations of the same logic and compare or switch between them
- **Language variations**: Duplicate a snippet to adapt the same algorithm for a different programming language
- **Testing changes**: Duplicate before making experimental edits, so you always have a working original to refer to

## How duplication works

Figure: Snippet duplication and copy tracking flow

```mermaid
graph LR
  A["View or select<br/>a snippet"] --> B["Choose Duplicate<br/>from menu"]
  B --> C["New copy created<br/>with unique title"]
  C --> D["Edit independently"]
  D --> E["Track copy count<br/>and last used date"]
```

When you select the **Duplicate** option from a snippet's menu (available in grid view, list view, or the detail panel), CodeKnit:

1. Creates an exact copy of the code, language, description, tags, and category
2. Generates a unique title by appending a number (for example, if you duplicate "API Fetch Utility," the copy becomes "API Fetch Utility 2")
3. Resets the copy count and last-copied date to reflect that this is a new snippet
4. Saves the duplicate with today's date as the creation date

The duplicate appears in your library immediately and is ready to edit.

## Managing multiple copies

You can track and organize duplicates just like any other snippet:

- **Edit independently**: Each copy is separate. Changes to a duplicate don't affect the original or other copies.
- **Organize by category or tags**: Assign copies to different categories to group variants (for example, "Database Queries - PostgreSQL" and "Database Queries - MySQL").
- **Mark favorites**: Star the versions you use most frequently for quick access from the Favorites section.
- **Delete freely**: Remove copies you no longer need without impacting other versions.

> [!TIP]
> Give duplicates descriptive titles that indicate their purpose or variation. For example, instead of "Format Date 2" and "Format Date 3," use "Format Date - Locale Support" and "Format Date - ISO 8601" so you can quickly find the version you need.

## Copy tracking and statistics

Each snippet tracks how many times its code has been copied to your clipboard. This metric helps you identify your most-used snippets and understand which versions are most valuable.

**What's tracked:**

- **Copy count**: Total number of times the **Copy** button was pressed for this snippet
- **Last copied date**: The most recent date you copied this snippet's code
- **Created and updated dates**: When the snippet was first saved and last edited

You can see these statistics in three places:

- On the snippet card in grid or list view (shown as "Copied X times")
- In the detail panel when you view the full snippet
- On the dashboard when browsing your library

This information helps you decide which duplicates are truly useful and which can be archived or removed to keep your library focused.

## Naming conventions for duplicates

CodeKnit automatically appends numbers to duplicate titles to prevent conflicts. If you create multiple duplicates of the same snippet, each gets a sequential number:

- Original: "Parse JSON Response"
- First duplicate: "Parse JSON Response 2"
- Second duplicate: "Parse JSON Response 3"

You can rename any duplicate after creation by opening the edit form. This is recommended so your library stays organized and you can quickly identify what each version does.

## Related concepts

- [Understanding Snippet Metadata and Properties](doc:83ad6eea-198e-4ef0-8796-8820c3ef129a), Learn how copy count, favorites, and other properties help organize your library
- [How to Duplicate Code Snippets and Manage Copies](doc:abcba59a-d04f-454b-af35-17edd3fe0503), Step-by-step guide to creating and managing duplicates
- [Snippet Dashboard and Statistics](doc:a057a523-3c24-4a31-b48d-251a36b47e36), Overview of library statistics and usage insights
