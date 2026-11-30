# Local data storage and persistence

CodeKnit stores all your snippets directly in your browser using a technology called local storage. This means your code snippets, favorites, tags, and all other data live entirely on your device. There's no backend server, and no data is sent to external servers. The workspace panel in the sidebar confirms this with the label **Saved on this device**.

## How your data stays on your device

When you create, edit, or delete a snippet in CodeKnit, changes are saved immediately to your browser's local storage. This happens automatically in the background. Your browser maintains a private storage area for each website you visit, and CodeKnit uses this space to keep your entire snippet library accessible only to you.

Since all data remains on your device, you have complete control over your snippets. No one else can access them, and they persist between browser sessions. When you close CodeKnit and come back later, all your snippets are still there.

Figure: How CodeKnit saves snippets on your device

```mermaid
graph LR
    A[You create or edit a snippet] --> B[CodeKnit validates it]
    B --> C[Saves to browser local storage]
    C --> D[Snippet persists on this device]
```

## Data that persists

CodeKnit saves the following information about each snippet you create:

- **Code content**, the actual code you paste or write
- **Title and description**, your snippet's name and what it does
- **Language**, the programming language (JavaScript, Python, SQL, or Markdown)
- **Category**, how you organize your snippets
- **Tags**, keywords you add for filtering and searching
- **Favorite status**, whether you've marked the snippet as a favorite
- **Pinned status**, whether the snippet is pinned to the top
- **Archived status**, whether the snippet is in the archive
- **Copy history**, how many times you've copied each snippet and when you last copied it
- **Timestamps**, when you created and last updated each snippet

CodeKnit also remembers your **layout preference**—whether you prefer grid or list view—so the same view appears the next time you open the app. Search filters and sort order are not saved; they reset to defaults when you close the app.

## Exporting your library

You can download a complete backup of your snippet library as a JSON file at any time. Open the Settings panel and select **Export**. This creates a file called `codeknit-snippets.json` that contains all your snippets in a standard, portable format.

Exporting is useful if you want to:

- Back up your snippets to your computer
- Share your library with someone else
- Move your snippets to a different browser or device
- Keep a version history of your library

Exporting is non-destructive. Your library stays exactly as it is; the export only downloads a copy.

## Importing snippets

You can restore or merge snippets from a previously exported JSON file. In the Settings panel, select **Import JSON** and choose your backup file. CodeKnit adds those snippets to your library.

When importing:

- **Existing snippets are kept**, your current library is not replaced
- **Duplicates are skipped**, CodeKnit detects duplicates and doesn't add them again
- **Validation happens first**, the entire file is checked before any changes are made to your saved data

If the import fails, CodeKnit shows an error message explaining what went wrong—for example, if the JSON format is invalid. You can fix the file and try again without losing any data.

## Resetting your library

The Settings panel includes a **Reset to sample data** option. This permanently replaces all your snippets with CodeKnit's built-in examples. Use this only if you want to start fresh or restore the default snippets. You'll be asked to confirm before the reset happens—select **Reset**, then **Confirm reset** to proceed.

> ![!WARNING]
> Resetting your library deletes all your snippets. Export a backup first if you want to keep them.

Figure: Settings backup and maintenance options

```mermaid
graph LR
    Settings["Settings panel"] --> Export["Export library"]
    Settings --> Import["Import JSON"]
    Settings --> Reset["Reset to sample data"]
    Export --> File["Downloads a JSON backup file"]
    Import --> Merge["Merges into your library"]
    Reset --> Replace["Replaces all snippets"]
```

## Browser-based limitations

Since CodeKnit relies on your browser's local storage, your data is tied to that specific browser and device. This means:

- **Different browsers don't share data**. Snippets saved in Chrome won't appear in Firefox or Safari.
- **Clearing browser data removes snippets**. If you clear your browser's cache or site data, your CodeKnit library may be deleted.
- **Storage is limited**. Browsers typically allow several megabytes of local storage per site, which is enough for thousands of snippets.
- **No automatic sync**. Your snippets don't sync across your devices; export from one device and import on another to move them.

## Privacy and security

Because your snippets never leave your device, CodeKnit doesn't see, store, or transmit your code. No personal data is collected. The only information CodeKnit has access to is what you explicitly save in your library—and that information never leaves your browser.

## Related topics

- [How to Recover from Data Loss or Corruption](doc:4a3c910a-0834-42a3-aa5b-c99243c02ea1)
- [Settings, Import, and Export Features](doc:93828d7d-aee1-4332-b449-4a96a92ccff0)
- [Troubleshooting Snippet Import Failures](doc:d77b5573-f9ec-4856-9376-643a1ef65ada)
- [Snippet Duplication and Copy Management](doc:3e77129c-351e-4a41-84ca-be2cf914bf88)
- [Archiving and Pinning Snippets](doc:272030ad-733c-4c3e-9dfc-a6a94154f17a)
