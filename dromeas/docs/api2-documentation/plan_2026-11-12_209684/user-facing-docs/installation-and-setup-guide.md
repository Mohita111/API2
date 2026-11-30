# Installation and setup guide

Get CodeKnit running on your computer in just a few minutes. This guide walks you through downloading the project, installing dependencies, and launching the app in your browser.

## System requirements

Before you begin, make sure you have:

- **Node.js and npm**, CodeKnit runs on Node.js. If you don't have these installed, install them with nvm, which includes both.
- **Git**, needed to download the project from the repository.
- **A web browser**, any modern browser works for opening the app after you start it.

> [!NOTE]
> CodeKnit is a client-side app, so there's no server setup or complex configuration needed. Once you start it, it's ready to use.

## Install CodeKnit

Follow these steps to get CodeKnit running locally.

Figure: Local setup flow
```mermaid
graph LR
    A["Install Node.js"] --> B[Clone repository]
    B --> C[Open project folder]
    C --> D[Install dependencies]
    D --> E[Start dev server]
    E --> F[Open in browser]
```

1. Install Node.js and npm if you don't already have them, using nvm.

   ```sh
   ```


   ```sh
   ```

4. Install the dependencies.

   ```sh
   npm i
   ```

5. Start the development server.

   ```sh
   npm run dev
   ```

The terminal displays the local address where the app is running, typically starting with `http://localhost:`. Open that address in your browser to use CodeKnit.

## Use the lovable editor

CodeKnit was built with Lovable, an online editor that lets you keep building without writing code by hand. If you prefer not to set up the app locally, you can open your project directly in the Lovable editor and start building right away.

- **Describe what you want**, type what you'd like to change or add, and Lovable handles it.
- **Stay in sync**, connect the project to GitHub, and every change made in Lovable is committed to your repository automatically.
- **Full ownership**, the code is yours. Push changes from your repository back into Lovable whenever you want to continue with your next prompt.

To keep building in the Lovable editor, open your project in Lovable and start describing changes.

## First launch

When you open CodeKnit for the first time, you'll see the main app interface. The app is ready to use immediately—there's no additional setup or account creation required.

You can now start creating and organizing your code snippets.

## What's next

Ready to create your first snippet? Head to the [CodeKnit Quick Start Guide](doc:41505f41-83d3-4d30-a339-3621e671d025) to learn how to save and manage your code.

For an overview of what CodeKnit can do, see [CodeKnit Product Overview and Key Features](doc:974baa76-075c-4aa7-9deb-832a766575f7).
