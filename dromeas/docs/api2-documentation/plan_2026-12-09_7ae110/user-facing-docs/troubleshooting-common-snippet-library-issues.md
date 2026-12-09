# Troubleshooting common snippet library issues

This guide helps you recover from common issues you might see while using the Snippet Library. If an action doesn’t behave as you expect, start with the symptom that matches your situation.

Figure: Troubleshooting decision tree

```mermaid
graph TD
    A["Encounter an issue?"] --> B["Snippet won't save"]
    A --> C["Tag missing after save"]
    A --> D["Copy shows clipboard message"]
    A --> E["Import file rejected"]
    A --> F["Snippets missing from view"]
    A --> G["Layout choice lost"]
    B --> B1["Check required fields"]
    C --> C1["Reopen snippet and save"]
    D --> D1["Allow clipboard access"]
    E --> E1["Use a valid backup file"]
    F --> F1["Clear filters"]
    G --> G1["Choose layout again"]
```

## A snippet won’t save

When you create or edit a snippet, some details are required. If any required detail is missing, the form shows an error and doesn’t close.

You may see one of these messages:

- **Title is required.**
- **Code is required.**
- **Enter a category name.**

To fix the issue:

1. Look for the error message under the **Title**, **Code**, or **Category** field.
2. Enter a title.
3. Add your code in the code area.
4. Choose a category from the list, or select **+ Custom category…** and type a category name.
5. Select **Save Snippet** again.

If the save succeeds, a confirmation message appears. If something else prevents saving, you’ll see an error message with more detail.

> [!TIP]
> The Title and Code fields are marked with an asterisk (*) to show they are required. Don’t leave either field blank.

## A tag doesn’t appear on a snippet

Tags become part of a snippet only when you save the snippet. If you add a tag and then close the form without saving, the tag is not kept.

To make sure a tag appears:

1. Open the snippet by selecting its title or the **View** button.
2. Check the tags shown below the snippet details.
3. If the tag is missing, open the snippet for editing and add the tag again in the **Tags** field.
4. Select **Save Snippet**.

If you select **Cancel** instead of saving, any changes you made on the form, including new tags, are discarded.

## Copying code shows a clipboard message

When you select **Copy**, the library tries to put the code onto your clipboard. A successful copy changes the button text to **Copied!** briefly.

If you see a message about blocked clipboard access instead:

1. Allow clipboard access when your browser asks for permission.
2. If the message still appears, check your browser settings for the Snippet Library site and allow clipboard permission.
3. Select **Copy** again.

## An import file is rejected

The Snippet Library can import a backup file that was previously exported from the library. If an import is rejected, the file may not be a valid backup.

To resolve the issue:

1. Make sure the file you’re importing was created by the Snippet Library export feature.
2. If the file came from another app or was edited outside the library, use a clean backup file instead.
3. Export a fresh backup from the library, then try importing that file.

For the full steps to export and import, see [How to Back Up and Restore Snippets with JSON Export and Import](doc:23e8ecc0-8e28-4bdf-abf2-eaab4b03df11).

## Filters hide snippets you expect

If the snippet list looks empty or some snippets seem missing, active filters may be hiding them.

To show your snippets again:

1. Locate the filter controls above the snippet list.
2. Remove each active filter, or select the clear option if one is available.
3. Check whether your expected snippets now appear.

If you still don’t see a snippet, make sure you’re looking in the right area of the library. The main layout and navigation are described in [Getting Started with the Snippet Library](doc:466efee1-40a2-4d78-8557-dbd1b0e93efa).

## A layout choice doesn’t persist after you clear browser data

The Snippet Library remembers your layout preference, such as grid or list view, in your browser. Clearing browser data can remove that saved preference.

After clearing browser data:

1. Open the Snippet Library.
2. Choose your preferred layout again from the layout control.
3. Continue using the library. Your new choice is saved for the next visit.

> [!NOTE]
> Clearing browser data also removes other saved preferences for the site. You may need to set them again after clearing.
