# Settings, import, and export features

The Settings dialog gives you control over your CodeKnit library. You can back up all your snippets, restore from a backup, or reset to sample data. All your data stays on this device—there's no cloud storage or account needed.

## Overview

Access Settings by clicking the **Settings** icon in the bottom-right corner of the sidebar (next to "My workspace"). The Settings dialog offers three main actions:

- **Export library**: Download your snippets as a JSON file for backup or sharing
- **Import library**: Restore snippets from a previously exported JSON file
- **Reset to sample data**: Replace your entire library with fresh sample snippets

Figure: Settings dialog workflow

```mermaid
graph LR
    A["Settings Dialog<br/>opens"] --> B["Choose action"]
    B --> C["Export library"]
    B --> D["Import library"]
    B --> E["Reset to sample"]
    C --> F["JSON file<br/>downloads"]
    D --> G["Select JSON file"]
    G --> H{"Validation<br/>passes?"}
    H -->|Yes| I["Snippets merged<br/>Duplicates skipped"]
    H -->|No| J["Error shown"]
    E --> K["Confirm reset"]
    K --> L["Library replaced"]
```

## Export your library

Exporting saves all your snippets to a JSON file on your computer. Use this to create backups or move your library to another device.

1. Open the Settings dialog by clicking the **Settings** icon in the sidebar
2. Click **Export** next to "Export library"
3. A file named `codeknit-snippets.json` downloads to your computer
4. You'll see a confirmation message showing how many snippets were exported

The exported file contains your complete library—all code, descriptions, tags, categories, favorites, and copy history. You can store this file anywhere, rename it, or share it with others who can import it into their own CodeKnit workspace.

## Import a library

Importing merges snippets from a JSON file into your current library. Your existing snippets stay intact, and duplicate snippets are automatically skipped.

1. Open the Settings dialog
2. Click **Import JSON** next to "Import library"
3. Select a `.json` file from your computer (typically a file exported from CodeKnit)
4. The import process validates the file and merges the snippets

After import, you'll see a message confirming how many snippets were added and how many duplicates were skipped. If no new snippets were added, you'll see an informational message letting you know.

> [!IMPORTANT]
> Import validates the entire file before making any changes to your library. If the file is invalid or corrupted, you'll see an error message and your library remains unchanged.

## Reset to sample data

Resetting replaces your entire library with fresh sample snippets. This is useful if you want to start fresh or explore CodeKnit's features with examples.

1. Open the Settings dialog
2. Click **Reset** next to "Reset to sample data"
3. The button changes to **Confirm reset**—click it to proceed
4. Your library is replaced with sample snippets, and the dialog closes

All your previous snippets are replaced. If you want to keep them, use **Export library** on this page before resetting.

## Understanding your data

Your snippets are stored only in your browser using local storage. CodeKnit has no backend server and doesn't sync data to the cloud. This means:

- Your data never leaves your device
- You have complete privacy
- Clearing your browser storage deletes your snippets (export first if you want to keep them)
- Your snippets are specific to this browser and device

For details on how data persists and what happens if you clear storage, see [Local Data Storage and Persistence](doc:8ac3e7b1-9b83-4aed-9705-427ba72c7c1e).

## Troubleshooting import failures

If import fails, check that your JSON file:

- Was exported from CodeKnit (file name usually starts with `codeknit-`)
- Hasn't been edited or corrupted
- Contains valid JSON syntax

For more detailed help on import errors and validation requirements, see [Troubleshooting Snippet Import Failures](doc:d77b5573-f9ec-4856-9376-643a1ef65ada).

## Best practices

**Back up regularly**: Export your library periodically to prevent loss if you clear your browser data.

**Keep export files organized**: Store exports in a dedicated folder with dates in the filename (for example, `codeknit-snippets-2025-01-15.json`).

**Test imports before resetting**: If you're moving between devices, import on the new device first, then reset the old one.

**Use export for recovery**: If snippets are accidentally deleted, you can restore them by importing from a backup. See [How to Recover from Data Loss or Corruption](doc:4a3c910a-0834-42a3-aa5b-c99243c02ea1). For guidance on recovering deleted snippets specifically, see [How to Recover Deleted Snippets](doc:a7a9fecc-9af1-4408-a5bb-3fc0a74193f9).
