# MFront migration workspace

This workspace brings the MFront library repositories together for migration. Each library keeps its own Git history.

## Setup

Use Node.js 24 or later, pnpm 12.4.2 and Git. Run the following commands from the workspace root. Review [mfsm.yml](mfsm.yml) before running setup because it selects the repositories and branches to clone or update.

If `mfcli` is not already installed, install it once with `npm install -g mfront-cli`.

```sh
mfcli setup
pnpm install
```

Run setup first. The root [.pnpmfile.mjs](.pnpmfile.mjs) imports the shared version catalog from the local `mfront-config` checkout before pnpm installs dependencies. If the import fails, check that `mfront-dependency/mfront-config/catalog.mjs` exists.

## Libraries

The [manifest](mfsm.yml) selects the `ai-support-migration` branch for these repositories.

- `mfront-config`
- `mfront`
- `mfront-core`
- `mfront-runtime`

The root ignores `mfront-dependency/`. Review and commit library changes in their respective repositories.

## Workspace configuration

- [package.json](package.json) declares the tool versions and workspace commands.
- [pnpm-workspace.yaml](pnpm-workspace.yaml) discovers packages under `application/*/ui`, `dependency/*/ui`, `mfront-dependency/*` and `mweb-dependency/*/ui`. It allows the esbuild installation script.
- [.pnpmfile.mjs](.pnpmfile.mjs) loads shared dependency ranges. A package opts in with `"catalog:"`. To add or override a version for this workspace, set it under `catalog` in `pnpm-workspace.yaml`.
- The TypeScript presets and Vite configuration are opt-in. Each package chooses which presets to extend and which functions to import.

After setup, see `mfront-dependency/mfront-config/docs/mfront-config.adoc` for the catalog hook and configuration examples.

## Workspace commands

Run these from the root. Each command runs only in workspace packages that define the corresponding script.

| Command | Purpose |
| --- | --- |
| `pnpm build` | Build the packages |
| `pnpm typecheck` | Check TypeScript |
| `pnpm test` | Run package tests |
