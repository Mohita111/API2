# Understanding snippet metadata and properties

Every snippet you save in CodeKnit contains several key properties that help you organize, find, and manage your code library. Learning what each property does makes it easier to build a snippet collection that works for you.

## What is snippet metadata?

Metadata is the information about your code—separate from the code itself. It's the details that help you search, sort, and understand your snippets at a glance. When you create a snippet, you're actually storing both the code and its metadata together.

Figure: How snippet properties support your workflow

```mermaid
graph LR
  A["Code you write"] --> B["Snippet properties"]
  B --> C["Organized library"]
  C --> D["Quick searches"]
  D --> E["Reuse when needed"]
```

## Core snippet properties

### Title

The **title** is the name of your snippet. It's the first thing you see when browsing your library and the primary way you'll identify what a snippet does.

- Required for every snippet
- Appears on snippet cards and in the detail view
- Keep it descriptive but concise—for example, "Debounce utility" instead of "Function"
- You can change the title any time by editing the snippet

### Description

The **description** is optional text that explains what the snippet does, why you might use it, or any important notes about it.

- Helps you remember the context when you haven't used a snippet in a while
- Visible on the snippet card and when you view the full snippet details
- Use natural language—this is for future you to understand your own code

### Code

The **code** is the actual text you want to save and reuse. This is the core content of every snippet.

- Required for every snippet
- Syntax-highlighted in the editor based on the language you select
- You can copy it to your clipboard with one click
- Edited directly in the code editor when you create or modify a snippet

### Language

The **language** identifies what programming language your code is written in. CodeKnit supports JavaScript, Python, SQL, and Markdown.

- Every snippet has a language you choose when creating or editing
- Determines how your code is syntax-highlighted with colors and formatting
- Used to filter snippets—you can view only JavaScript snippets, for example
- Choose the language that best matches your code

Supported languages:

- JavaScript
- Python
- SQL
- Markdown

### Category

The **category** is a folder-like label that groups related snippets together. Use categories to organize snippets by their purpose or project.

- Required for every snippet
- CodeKnit includes built-in categories such as **Utilities** to get you started
- You can create custom categories as needed—choose **+ Custom category…** when editing
- Filter by category in the sidebar to find snippets quickly

### Tags

**Tags** are keywords you add to make snippets even easier to find. Unlike categories, you can add multiple tags to a single snippet, and tags are more specific.

- Optional—snippets work fine without tags
- Each tag is prefixed with `#` when you view them (for example, `#async` or `#database`)
- Use tags for specific features or patterns—"regex", "validation", "performance"
- Filter by tag using the tag dropdown in the filter bar

## Activity and tracking properties

### Copy count

The **copy count** shows how many times you've copied the code from a snippet to your clipboard. This tells you which snippets you actually use.

- Starts at zero and appears as **Copied 0 times** until you've copied a snippet
- CodeKnit updates the count when you copy code from the snippet details
- Visible in the snippet detail view, with wording such as **Copied 1 time** or **Copied 3 times**
- Useful for identifying your most-used snippets or finding ones you've forgotten about

### Favorite status

**Favorite** is a simple yes-or-no flag. Mark a snippet as a favorite to star it and add it to your **Favorites** section.

- Toggled by clicking the star icon on any snippet card, or the **Favorite** button in the detail view
- You can also mark a snippet as a favorite when creating or editing it
- Favorited snippets appear in a dedicated **Favorites** view in the sidebar
- Useful for keeping your most important snippets one click away

### Created at and updated at

CodeKnit automatically tracks when you created a snippet and when you last edited it.

- **Created at** is set once when you first save the snippet—it never changes
- **Updated at** changes every time you edit a snippet
- Both are displayed as dates, for example **Jan 15, 2025**
- Used to sort snippets by **Recently Added** or **Oldest First**

### Last copied at

CodeKnit records the date you most recently copied a snippet's code.

- Set automatically when you copy code from the snippet details
- Visible in the snippet detail view as part of the metadata summary
- Helps you see which snippets you've actually reached for recently

## Organization states

Beyond metadata, two additional properties change where a snippet appears in your library.

### Pinned

**Pinned** snippets are marked to appear at the top of your collection.

- Toggled from the **More actions** menu on any snippet card using **Pin to top** or **Unpin snippet**
- Pinned snippets show a **Pinned** badge on their card
- Useful for keeping your most important snippets above the rest

### Archived

**Archived** snippets are hidden from your main views but not deleted.

- Toggled from the **More actions** menu on any snippet card using **Archive snippet** or **Restore snippet**
- Archived snippets appear in the dedicated **Archived** view in the sidebar
- Useful for clearing out snippets you no longer need without losing them permanently

To learn more about these two states, see [Archiving and pinning snippets](doc:272030ad-733c-4c3e-9dfc-a6a94154f17a).

## How properties work together

Figure: Narrowing your library with filters and sorting

```mermaid
graph LR
  A["Your snippet library"] --> B["Filter by language"]
  A --> C["Filter by category"]
  A --> D["Filter by tag"]
  B --> E["Search and sort"]
  C --> E
  D --> E
  E --> F["Snippets you need"]
```

Your snippet properties create multiple ways to find what you need:

1. **Search by text**, type in the search box to match snippet titles, tags, or code
2. **Filter by language**, view only JavaScript snippets, or only SQL, using the sidebar language filters
3. **Filter by category**, narrow down to a specific folder of related code
4. **Filter by tags**, further refine results by specific keywords
5. **Sort by date or name**, order by **Recently Added**, **Oldest First**, or **A–Z**
6. **Mark favorites**, star your most important snippets for quick access

When you combine these properties—for example, filtering to the **JavaScript** language, **Utilities** category, and the `async` tag—CodeKnit shows only the snippets that match all your criteria.

## Managing and updating properties

You can edit the core properties of a snippet any time. When you change a snippet:

1. Click **Edit** on a snippet card or in the detail view
2. Update any of the editable properties—title, description, code, language, category, tags, or favorite status
3. The **updated at** date automatically changes to today
4. Click **Save Snippet** to store your changes

> [!TIP]
> Copy count, creation date, last copied date, and updated date are automatic—you can't change them directly. They're read-only records of your snippet's history.

## Why properties matter

Each property serves a purpose in your workflow:

- **Title and description** help you understand the snippet months later
- **Language and code** make the snippet useful when you need it
- **Category and tags** let you find snippets without scrolling endlessly
- **Copy count and last copied date** show you which snippets actually solve your problems
- **Favorite status** keeps your most-used code one click away
- **Pinned and archived states** control where snippets appear in your library
- **Dates** let you sort and discover patterns in how you code

The more thoughtfully you fill in these properties when you save a snippet, the more powerful your library becomes. To see how these properties work together when duplicating or managing multiple copies, see [Duplicating snippets and managing copies](doc:3e77129c-351e-4a41-84ca-be2cf914bf88).

---

**Related topics:**

- [Getting started with CodeKnit](doc:974baa76-075c-4aa7-9deb-832a766575f7)
- [Duplicating snippets and managing copies](doc:3e77129c-351e-4a41-84ca-be2cf914bf88)
- [Archiving and pinning snippets](doc:272030ad-733c-4c3e-9dfc-a6a94154f17a)
