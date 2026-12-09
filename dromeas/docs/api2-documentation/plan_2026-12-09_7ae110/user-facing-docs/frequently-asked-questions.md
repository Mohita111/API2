# Frequently asked questions

This FAQ answers common questions about where your snippets live, how they move between devices, and how to protect them from accidental loss. For a hands-on walkthrough to create, edit, and tag snippets, see [How to Create, Edit and Tag a Snippet](doc:3c89f77a-77a4-48dc-9e6c-2061e625b450).

## Where are my snippets stored?

Your snippets are stored in your browser's local storage on the device where you created them. Nothing is uploaded to a CodeKnit server. Each browser profile keeps its own separate library.

## Do my snippets sync across browsers or devices?

No. CodeKnit doesn't automatically move snippets between browsers or devices. To use your snippets in another browser or on another device, export a backup file from the original browser, then import that file in the new browser.

Figure: Where snippets live and how they can move between devices

```mermaid
graph LR
    A[You create a snippet] --> B[Snippet saved in this browser]
    B --> C[Open CodeKnit again to see it]
    B --> D[Export a backup file]
    D --> E[Import on another browser or device]
```

## What happens if I clear my browser storage?

Clearing your browser's cookies and site data can remove the snippets saved in that browser. Make regular export backups and keep at least one backup file outside your browser so you can restore your library if storage is cleared.

## Can I recover a snippet after deleting it?

Deletion is permanent. If you have a backup file that contains the snippet, import that backup to restore it. Exporting your library regularly is the best way to protect against accidental loss.

## Why is copy blocked?

Some browsers block automatic clipboard access. When CodeKnit can't copy for you, you'll see a message asking you to copy manually. Select the snippet text and press `Ctrl+C` on Windows or `Command+C` on Mac.

## Which languages get syntax highlighting?

The built-in syntax highlighter supports SQL and Markdown. When you save a snippet, choose the matching language and CodeKnit color-codes the text to make it easier to read.

## How do I create, edit, and tag a snippet?

You create a snippet by giving it a title, choosing a language and category, entering your code or text, and adding any tags you want. For a step-by-step guide, see [How to Create, Edit and Tag a Snippet](doc:3c89f77a-77a4-48dc-9e6c-2061e625b450).

## Related

- [How to Create, Edit and Tag a Snippet](doc:3c89f77a-77a4-48dc-9e6c-2061e625b450)
