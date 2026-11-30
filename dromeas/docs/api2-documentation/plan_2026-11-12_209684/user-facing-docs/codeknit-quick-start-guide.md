# CodeKnit quick start guide

Get up and running with CodeKnit in just a few minutes. This guide walks you through opening the app, understanding the basics, and creating your first snippet.

## Browser requirements

CodeKnit runs entirely in your web browser with no installation needed. You'll need:

- A modern web browser (Chrome, Firefox, Safari, or Edge from the last two years)
- JavaScript enabled in your browser
- A small amount of local storage space on your device for saving snippets

## Opening CodeKnit

1. Launch your web browser
2. Navigate to the CodeKnit application URL (provided by your administrator or team)
3. The app loads immediately in your browser—no login or setup required

The first time you open CodeKnit, you'll see an empty workspace ready for your first snippet.

> [!NOTE]
> CodeKnit stores all your snippets locally on your device using browser storage. Your snippets stay private to your computer and are never sent to a server.

## Understanding the main interface

When you open CodeKnit, you'll see three main areas:

- **Header**: Contains the search bar and button to create new snippets
- **Sidebar**: Shows your snippet collections and filtering options
- **Main area**: Displays your snippet list or the snippet you're currently editing

Figure: CodeKnit workspace layout

```mermaid
graph TB
    A["CodeKnit App"] --> B["Header<br/>Search & Tools"]
    A --> C["Main Area<br/>Snippet List or Editor"]
    A --> D["Sidebar<br/>Navigation & Filters"]
    B --> B1["Search bar"]
    B --> B2["Create Snippet button"]
    D --> D1["All Snippets"]
    D --> D2["Favorites"]
    D --> D3["Filters"]
```

## Creating your first snippet

Follow these steps to create and save your first snippet:

1. Click the **Create Snippet** button in the header (or top of the sidebar)
2. A new snippet form appears with these fields:
   - **Title**: Give your snippet a descriptive name (for example, "Login Form Validation")
   - **Language**: Choose the programming language for syntax highlighting (JavaScript, Python, HTML, Markdown, and more)
   - **Code**: Paste or type your code in the editor
   - **Tags**: Add labels to organize your snippet (optional)
   - **Description**: Add notes about what this snippet does (optional)
3. Click **Save** to store your snippet

Your snippet now appears in your snippet list and is saved to your device.

Figure: Creating your first snippet flow

```mermaid
graph LR
    A["Click Create Snippet"] --> B["Fill in Title"]
    B --> C["Choose Language"]
    C --> D["Paste or Type Code"]
    D --> E["Add Tags and Description"]
    E --> F["Click Save"]
    F --> G["Snippet appears in list"]
```

> [!TIP]
> The **Language** field includes Markdown. Choose Markdown when you want to save notes, checklists, or documentation snippets rather than program code.

## Quick actions after creating a snippet

Once you've created a snippet, you can:

- **Search**: Use the search bar to find snippets by title, code content, or tags
- **Mark as favorite**: Click the heart icon to save frequently used snippets to your Favorites collection
- **Filter**: Use the sidebar to filter snippets by language or tag
- **Copy code**: Click the copy icon on any snippet to copy the code to your clipboard
- **Edit**: Select a snippet to open it and make changes
- **Delete**: Remove snippets you no longer need

## Organizing your snippets

As you create more snippets, keep them organized by:

- Using clear, descriptive titles that say what the code does
- Adding tags like `frontend`, `validation`, or `api` for easy filtering
- Writing brief descriptions explaining the purpose and how to use the snippet
- Marking your most-used snippets as favorites for quick access

> [!TIP]
> Start with 3–5 snippets of code you use regularly. Once you're comfortable with the basics, you can build a larger library organized by project or language.

## Backing up your snippets

Your snippets are stored safely on your device. To create a backup or move them to another computer:

1. Use the **Export** feature to download all your snippets as a file
2. Keep this file in a safe location (like cloud storage or your downloads folder)
3. On another device, use the **Import** feature to restore your snippets

## What's next?

Now that you've created your first snippet, explore these features:

- Try adding snippets in different programming languages
- Use tags to organize related snippets together
- Search for snippets using keywords from your code
- Export your collection as a backup

For more details about all CodeKnit features, see the [CodeKnit Product Overview and Key Features](doc:974baa76-075c-4aa7-9deb-832a766575f7).

If you need help setting up CodeKnit for the first time, refer to the [Installation and Setup Guide](doc:858983f4-eaa5-424d-8ce9-87f443d33249).
