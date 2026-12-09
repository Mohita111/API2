# How to back up and restore snippets with JSON export and import

You can export your entire snippet library as a single JSON file from Settings. Use that file to keep a backup or to restore your snippets later on the same device or another device.

## What you need

- Access to the Snippets library and its Settings area
- A safe place to save the exported JSON file
- For restoration, a JSON file that you previously exported from Snippets

Figure: JSON backup and restore flow

```mermaid
graph LR
  A[Open Snippets library] --> B[Open Settings]
  B --> C[Export JSON]
  C --> D[Save JSON file]
  D --> E[Open Settings later]
  E --> F[Import JSON]
  F --> G["Is the file valid?"]
  G -- Yes --> H[Library updates and success toast appears]
  G -- No --> I[Error toast appears]
```

## Back up your snippets

1. Open the Snippets library.
2. Go to **Settings**.
3. In Settings, select **Export JSON**.
4. Save the downloaded JSON file to a location you can easily find, such as your Documents folder or a backup folder.
5. Keep the file until you need to restore your snippets.

## Restore snippets from a JSON file

1. Open the Snippets library.
2. Go to **Settings**.
3. In Settings, select **Import JSON**.
4. Choose the JSON file you previously exported.
5. Wait for the result toast:
   - If the import succeeds, a success toast appears and the imported snippets become available in your library.
   - If the file is rejected, an error toast appears.

## What to do if a file is rejected

If the import shows an error toast, try these steps:

1. Confirm that the file was created from the Snippets export.
2. Avoid opening and editing the JSON file by hand. Even a small change can make the file invalid.
3. If you still have access to the original library, export a new JSON file and import that file instead.
4. Check that the file you selected is the complete exported JSON file and not an empty or partial download.

> [!NOTE]
> Keep a recent export in a safe place so you can restore your snippets if you ever lose browser data or need to set up a new device.

## Related

- [How to Create, Edit and Tag a Snippet](doc:3c89f77a-77a4-48dc-9e6c-2061e625b450)
- [Troubleshooting Common Snippet Library Issues](doc:936e9614-a9cb-4a3f-96ad-a68012074273)
