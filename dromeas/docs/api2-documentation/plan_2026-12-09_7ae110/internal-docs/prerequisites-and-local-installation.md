# Prerequisites and local installation

This guide walks you through installing the project locally and starting the Vite development server. The repository is a TanStack Start project built with React, TypeScript, and Tailwind CSS.

You need Node.js and npm. The README recommends installing Node.js and npm with nvm. The repository also includes a `bunfig.toml`, so Bun users have an optional install configuration.

Figure: Local setup workflow

```mermaid
graph TD
    A[Install nvm] --> B["Install Node.js and npm"]
    B --> C[Clone repository]
    C --> D[Run npm i]
    D --> E[Run npm run dev]
    E --> F[Open printed Vite URL]
```

## Step 1: Install Node.js and npm

Install Node.js and npm with nvm. Use an LTS release unless your tooling requires a different current version.

```sh
nvm install --lts
nvm use --lts
```

Verify the tools are available:

```sh
node --version
npm --version
```

## Step 2: Clone the repository

Clone the repository and move into the newly created directory:

```sh
```


## Step 3: Install dependencies

Install the dependencies declared in `package.json` with npm:

```sh
npm i
```

This installs all runtime and development dependencies.

## Step 4: Start the development server

Run the `dev` script from `package.json`:

```sh
npm run dev
```

The `dev` script maps to `vite dev` in `package.json`. Vite starts the development server and prints the local URL in the terminal. By default, Vite uses port 5173, so the URL is usually `http://localhost:5173`.

## Step 5: Verify the app loads

Open the URL that Vite prints in the terminal. If the app renders without errors, the local installation is working.

If port 5173 is already in use, Vite chooses another port and prints the updated URL. Use the URL from your terminal rather than assuming the port.

## Bun install configuration

The repository contains `bunfig.toml` with install settings. These settings apply when you use Bun as your package manager.

```toml
[install]
saveTextLockfile = true
# 24h supply-chain guard: skip package versions published less than a day ago.
minimumReleaseAge = 86400
minimumReleaseAgeExcludes = [
  "@lovable.dev/vite-tanstack-config",
  "@lovable.dev/mcp-js",
  "@lovable.dev/ai-gateway",
  "@lovable.dev/email-js",
  "@lovable.dev/webhooks-js"
]
```

- `saveTextLockfile = true` tells Bun to save a text lockfile instead of a binary lockfile.
- `minimumReleaseAge = 86400` makes Bun skip package versions published less than 24 hours ago.
- `minimumReleaseAgeExcludes` lists packages that bypass the 24-hour guard.

> [!NOTE]
> `minimumReleaseAgeExcludes` bypasses the 24-hour supply-chain guard for the listed packages. Confirm with the maintainers before adding new entries to this list.

## Lovable and GitHub sync

This project is connected to Lovable. Changes made in the Lovable editor are committed to the connected GitHub repository. Commits you push from your local environment to the connected branch sync back into Lovable and appear in the editor.

Figure: Lovable and GitHub sync flow

```mermaid
graph LR
    L[Lovable editor] -->|commits changes| G[GitHub repository]
    G -->|syncs back to editor| L
    D[Local development] -->|clone, push, pull| G
    G -->|clone, pull| D
```

> [!WARNING]
> Do not rewrite published history on the Lovable-connected branch. Force-pushing, rebasing, amending, or squashing commits that are already pushed can rewrite history on Lovable's side and cause project history loss.

For the full branching and history rules, see [Contributing Guide and Git Workflow](doc:9d08dbe9-8faf-4529-a310-22bb346c9e82).

## Related

- [Environment, Tooling and Scripts Configuration](doc:e089be17-d331-4e11-acc4-7b553022eee1)
- [Build, Deployment and Release Process](doc:64ab4654-f3f8-42b4-af55-c70c5d913d52)
- [Project Tour for New Contributors](doc:26fd6888-1509-4e68-b2d1-25a1c77bf41f)