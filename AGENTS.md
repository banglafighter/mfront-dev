# MFront migration workspace

## Permissions

- Wait for explicit permission before inspecting files, making changes, or running commands. Stay within the requested scope.
- A review is read-only. Ask before changing architecture, dependencies, names, order or branch.
- Do not install, run setup, build, test, commit, push or publish unless explicitly authorized.
- Keep personal paths and private project information out of public files.

## Migration workflow

Use the original SEMS implementation as the reference when authorized. Preserve its features, class structure and conventions. Keep changes simple and avoid speculative abstractions.

Work in this order and wait for approval before advancing to the next stage.

1. Finalize the implementation.
2. Write and run test cases.
3. Write documentation.

## Repositories

Respect the requested library order.

1. `mfront-config`
2. `mfront`
3. `mfront-core`
4. `mfront-runtime`

Each checkout under `mfront-dependency/` is a separate repository. Read its local `AGENTS.md` when working there. Preserve existing changes and leave reference projects untouched.

Keep external library implementations in `mfront-runtime`. Use shared versions from `mfront-config/catalog.mjs` and workspace-specific overrides in `pnpm-workspace.yaml`. Do not duplicate the shared catalog in the root.


## Token and Credit Efficiency

- Inspect only files relevant to the current task.
- Avoid unnecessary repository-wide scans.
- Reuse existing implementation patterns.
- Avoid unrelated refactoring.
- Keep responses concise.
- Do not reproduce unchanged code.
- Run targeted tests whenever sufficient.
- Avoid subagents unless explicitly requested.
- Avoid generating documentation unless requested.
- Preserve existing code formatting.