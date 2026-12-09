# How to create, edit and tag a snippet

This guide walks you through saving a piece of code as a snippet, adding tags to find it later, and updating or removing it when you no longer need it. For a broader look at how snippets, tags, categories, and states fit together, see [Core Concepts: Snippets, Languages, Categories, Tags and States](doc:dd7f3aac-1b09-4acb-99ad-f9677817e5cd).

## Before you begin

- Have the code you want to save ready to paste, or plan to type it directly in the editor.
- To edit or delete, you need at least one saved snippet.

## Create a snippet

The new snippet form includes these fields:

- **Title** (required)
- **Description**
- **Language** (required)
- **Category**
- **Tags**
- **Code** (required)
- **Mark as favorite** toggle

1. Open the form for a new snippet. The dialog appears with the title **New snippet**.
2. Enter a **Title**, for example, `Debounce utility`.
3. Optionally, add a **Description** that explains what the code does.
4. Choose a **Language** from the dropdown.
5. Choose a **Category** from the dropdown. To use a new category, select **+ Custom category…**, type a name, and continue. Select **Back** to return to the category list and choose **Utilities** instead.
6. Type or paste your code in the **Code** field. Pressing **Tab** inserts two spaces, so you can indent code without leaving the field.
8. Turn on **Mark as favorite** if you want this snippet to appear in your favorites.
9. Select **Save Snippet**.

Figure: Creating a snippet from start to finish
```mermaid
graph LR
    A["Open the New Snippet form"] --> B["Enter a title"]
    B --> C["Choose a language"]
    C --> D["Choose a category"]
    D --> E["Write or paste code"]
    E --> F["Add tags"]
    F --> G["Select Save Snippet"]
    G --> H["Confirmation: Snippet saved"]
```

After you save, the form closes and the snippet appears in your library. You see the confirmation message **Snippet saved**.

> [!NOTE]
> **Title** and **Code** are required. If either is empty, the form shows an error message and does not save the snippet.

## Add tags

Tags help you organize and find snippets later. Use the **Tags** field in the snippet form.

1. Type a tag into the **Tags** field.
2. Press **Enter** or type a comma. The tag is added as a chip.
3. Repeat for each tag you want to add.

The chip shows a `#` symbol in front of the tag name. For example, typing `#Utilities` or `UTILITIES` creates the tag `Utilities`.

Keep these behaviors in mind:

- A leading `#` is removed automatically.
- Tags are saved in lowercase.
- Duplicate tags are ignored.
- To remove a single tag, select the **X** on its chip.
- To remove the last tag, press **Backspace** while the tag field is empty.
- If you type a tag and then click elsewhere in the form without pressing **Enter**, the tag is added automatically.

Figure: Tag input behavior
```mermaid
flowchart TD
    A["Type in the Tags field"] --> B{"Press Enter or comma?"}
    B -->|Yes| C["Tag is added"]
    B -->|No| A
    C --> D["Tag appears as a #tag chip"]
    D --> E["Select X on a chip to remove it"]
```

## Edit a snippet

You can start an edit from either the snippet card or the snippet detail view.

1. Find the snippet you want to change in your library.
2. Do one of the following:
   - On the snippet card, open the **More actions** menu and select **Edit**.
   - Select **View** on the card, then select **Edit** in the detail view.
3. The form opens with the title **Edit snippet** and shows the current values.
4. Change any fields you need.
5. Select **Save Snippet**. While the app saves, the button label changes to **Saving…**.
6. After saving, you see the confirmation message **Snippet updated**.

Figure: Editing a snippet
```mermaid
graph LR
    A["Open More actions"] --> B["Select Edit"]
    B --> C["Edit form opens prefilled"]
    C --> D["Change fields"]
    D --> E["Select Save Snippet"]
    E --> F["Confirmation: Snippet updated"]
```

## Delete a snippet

1. Find the snippet you want to remove.
2. Do one of the following:
   - On the snippet card, open the **More actions** menu and select **Delete**.
   - Select **View** on the card, then select **Delete** in the detail view.
3. The snippet is removed from your library.

## Common issues

- **The form won't save**, enter a title and code. If you selected a custom category, enter a category name too.
- **A tag looks different than what you typed**, leading `#` symbols are removed and all tags are stored in lowercase. For example, `#API` and `api` become the same tag.
- **A duplicate tag did not appear**, the form does not add a tag that is already present.

## Related

- [Core Concepts: Snippets, Languages, Categories, Tags and States](doc:dd7f3aac-1b09-4acb-99ad-f9677817e5cd)
- [How to Back Up and Restore Snippets with JSON Export and Import](doc:23e8ecc0-8e28-4bdf-abf2-eaab4b03df11)
- [Frequently Asked Questions](doc:dd8bd22d-09fe-4bc1-ac5e-3fecb42a1684)
