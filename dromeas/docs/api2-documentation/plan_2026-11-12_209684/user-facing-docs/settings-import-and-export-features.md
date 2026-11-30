# Settings, import, and export features

The Settings dialog gives you control over your CodeKnit library. You can back up all your snippets, restore from a backup, or reset to sample data. All your data stays on this device—there's no cloud storage or account needed.

## Overview

Open Settings from the sidebar: at the bottom, next to the **My workspace** area, click the **Settings** gear icon. The dialog that opens offers three main actions:

- **Export library**: Download every snippet as a JSON file for backup or sharing
- **Import library**: Merge snippets from a previously exported JSON file into your current library
- **Reset to sample data**: Replace your entire library with fresh sample snippets

For more on how sidebar navigation works, see [Sidebar Navigation and Section Filtering](doc:9de8a8e8-6245-46ef-9e60-7d39b0fc3162). For details on how dialogs and other overlay windows behave across CodeKnit, see [Dialogs, Menus, and Popovers](doc:b6887397-9b95-4212-a3d1-757629b9bf8c).

Figure: Settings dialog workflow

```mermaid
graph LR
    A["Settings dialog opens"] --> B["Choose an action"]
    B --> C["Export library"]
    B --> D["Import library"]
    B --> E["Reset to sample data"]
    C --> F["JSON file downloads"]
    D --> G["Select JSON file"]
    G --> H{"Validation passes?"}
    H -->|Yes| I["Snippets merged, duplicates skipped"]
    H -->|No| J["Error shown, library unchanged"]
    E --> K["Click Confirm reset"]
    K --> L["Library replaced with samples"]
```

## Export your library

Exporting downloads all of your snippets to a JSON file on your computer. Use this to create backups or move your library between devices.

1. Open Settings by clicking the **Settings** icon in the sidebar footer
2. Click **Export** next to **Export library**
3. A file named `codeknit-snippets.json` downloads to your computer
4. A confirmation message shows how many snippets were exported

The exported file contains your entire library, including archived and pinned snippets. It preserves all descriptions, code, language, categories, tags, favorite status, and copy history. You can store the file anywhere, rename it, or share it—anyone using CodeKnit can import it into their own workspace.

## Import a library

Importing merges snippets from a JSON file into your current library. Your existing snippets stay intact, and duplicate snippets are automatically skipped.

1. Open Settings by clicking the **Settings** icon in the sidebar footer
2. Click **Import JSON** next to **Import library**
3. Select a `.json` file from your computer, usually one previously exported from CodeKnit
4. CodeKnit validates the file and merges any valid snippets into your library

After the import, a message confirms how many snippets were added and how many duplicates were skipped. If every snippet was a duplicate, you'll see a note telling you no new snippets were imported.

> [!IMPORTANT]
> Import validates the entire file before changing your library. If the file is invalid or corrupted, you'll see an error, and your library remains exactly as it was.

Figure: Import validation flow

```mermaid
stateDiagram-v2
    [*] --> Selecting : Click Import JSON
    Selecting --> Validating : File chosen
    Validating --> Merging : File is valid
    Validating --> ShowingError : File is invalid
    Merging --> Success : Snippets added
    Merging --> InfoNote : All duplicates skipped
    ShowingError --> [*]
    Success --> [*]
    InfoNote --> [*]
```

## Reset to sample data

Resetting replaces your entire library with fresh sample snippets. Use this to start over or to explore CodeKnit's features with examples.

1. Open Settings by clicking the **Settings** icon in the sidebar footer
2. Click **Reset** next to **Reset to sample data**
3. The button changes to **Confirm reset**—click it to complete the action
4. Your library is replaced with sample snippets, and the dialog closes

> [!WARNING]
> Resetting replaces all your snippets. If you want to keep them, use **Export library** first to download a backup.

## Understanding your data

Your snippets are stored only in your browser's local storage. CodeKnit has no backend server and doesn't sync data to the cloud. That means:

- Your data never leaves this device
- You have complete privacy
- Clearing your browser data deletes your snippets, so export first if you want to keep them
- Your snippets are specific to this browser and device

For more on how data persists and what happens when storage is cleared, see [Local Data Storage and Persistence](doc:8ac3e7b1-9b83-4aed-9705-427ba72c7c1e).

## Troubleshoot import failures

If an import fails, check that your JSON file:

- Was exported from CodeKnit (the file name usually starts with `codeknit-`)
- Hasn't been edited or corrupted
- Contains valid JSON syntax

For step-by-step help with import errors and validation requirements, see [Troubleshooting Snippet Import Failures](doc:d77b5573-f9ec-4856-9376-643a1ef65ada).

## Best practices

- **Back up regularly.** Export your library periodically to prevent loss if you clear your browser data.
- **Keep export files organized.** Store exports in a dedicated folder and rename them with a date, like `codeknit-snippets-2025-01-15.json`.
- **Test imports before resetting.** When moving between devices, import on the new device first, then reset the old one.
- **Use export for recovery.** If snippets are accidentally deleted, restore them from a backup by importing. See [How to Recover from Data Loss or Corruption](doc:4a3c910a-0834-42a3-aa5b-c99243c02ea1) and [How to Recover Deleted Snippets](doc:a7a9fecc-9af1-4408-a5bb-3fc0a74193f9).
