# Core concepts: Snippets, languages, categories, tags and states

A snippet is a saved piece of code you want to keep and reuse. You can give it a title, description, language, category, tags, and code. After saving, the snippet appears in your library as a card with a code preview and quick actions such as **Copy**, **View**, and **More actions**.

## What a snippet holds

A snippet stores both the code and the information that helps you find it again:

- **Title**, a short name for the snippet
- **Description**, optional details about what it does
- **Language**, the type of code
- **Category**, a single grouping
- **Tags**, one or more optional labels
- **Code**, the saved code itself
- **States**, favorite, pinned, and archived flags

Figure: Anatomy of a snippet
```mermaid
graph LR
    S["Snippet"] --> Info["Labeling details"]
    S --> Code["Code"]
    S --> State["State flags"]
    Info --> Title["Title"]
    Info --> Desc["Optional description"]
    Info --> Lang["Language"]
    Info --> Cat["Category"]
    Info --> Tags["Tags"]
```

## Languages

A language is the type of code a snippet contains. Each snippet has one language. You choose the language when you create or edit the snippet. The supported choices are:

- JavaScript
- Python
- SQL
- Markdown

The language appears as a badge with a colored dot on snippet cards and in the snippet details. It helps the library display the code in a way that fits the chosen type.

## Categories

A category groups snippets by purpose or topic. Each snippet has one category. You can pick from the default categories or add your own by choosing **+ Custom category…** in the category selector. The category appears next to a folder icon on snippet cards and in snippet details.

Languages and categories serve different purposes. A language is a fixed, single choice that describes the code type. A category is a flexible, single grouping that describes how you organize your library.

## Tags

Tags are optional labels that help you describe a snippet from more than one angle. A snippet can have many tags. You add them in the **Tags** field by typing a word and pressing **Enter** or typing a comma.

Tags appear as chips with `#` in front, such as `#react`. They are saved in lowercase, and duplicate tags are not added. You can remove a tag by selecting its **x**, or press **Backspace** when the field is empty to remove the last tag.

## States and what they mean

### Favorite

A favorited snippet is one you want to reach quickly. You can mark a snippet as favorite when saving with **Mark as favorite**, or toggle the star button on a snippet card or detail view. When a snippet is favorited, the star appears highlighted, and the snippet is available in the Favorites section.

### Pinned

A pinned snippet stays near the top of the section or list where it appears. You can pin a snippet from the **More actions** menu with **Pin to top**, and unpin it with **Unpin snippet**. Pinned snippets show a **Pinned** badge on the card.

### Archived

An archived snippet is set aside from your main library. You can archive a snippet from the **More actions** menu with **Archive snippet**, and bring it back with **Restore snippet**. Archived snippets appear in the Archived section rather than in active views.

### Usage count

Usage count is tied to copy activity. Each time you use **Copy** or **Copy code**, the app records that copy action. This helps you see how often a snippet gets used.

## How states affect library sections

The library sections use these states to decide where a snippet appears:

- **Archived** shows snippets that are archived.
- **Favorites** shows snippets that are favorited.
- **Dashboard**, **All**, and **Recent** show active snippets; pinned snippets appear at the top.
- **Recent** orders snippets by their latest activity, based on when they were created or updated.

Figure: Where states lead in the library
```mermaid
graph LR
    A["Snippet"] --> B{"Archived?"}
    B -->|Yes| C["Archived section"]
    B -->|No| D{"Favorite?"}
    D -->|Yes| E["Favorites section"]
    D -->|No| F["Dashboard, All, and Recent"]
    A --> G{"Pinned?"}
    G -->|Yes| H["Top of the section where it appears"]
    G -->|No| I["Normal position"]
```

A snippet can be favorited, pinned, archived, or any combination. The actions in the library let you change these states without rewriting the snippet.

Now that you understand the vocabulary, see [How to Create, Edit and Tag a Snippet](doc:3c89f77a-77a4-48dc-9e6c-2061e625b450) for a step-by-step guide.
