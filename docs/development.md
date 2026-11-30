# Development Guide

## Available Scripts

| Script               | Description                                            |
| -------------------- | ------------------------------------------------------ |
| `pnpm dev`           | Start Vite dev server with HMR                         |
| `pnpm build`         | Type-check and build for production (`dist/`)          |
| `pnpm check`         | Format, lint and type-check with auto-fix (`vp check`) |
| `pnpm lint`          | Run Oxlint only (`vp lint`)                            |
| `pnpm format`        | Run Oxfmt formatter (writes files)                     |
| `pnpm lint:md`       | Lint Markdown files with markdownlint-cli2             |
| `pnpm fmt`           | Format all files with Oxfmt (alias of `format`)        |
| `pnpm format:md`     | Format Markdown files with Oxfmt                       |
| `pnpm generate-icon` | Generate PNG icon from text (see [icons.md](icons.md)) |
| `pnpm mcp:sync`      | Generate agent MCP configs (see [mcp.md](mcp.md))      |

## Toolchain

| Tool                                                                 | Purpose                                    |
| -------------------------------------------------------------------- | ------------------------------------------ |
| [Vite+](https://viteplus.dev)                                        | Unified toolchain (`vp` CLI) — see below   |
| [Vite](https://vite.dev)                                             | Build tool and dev server                  |
| [CRXJS](https://crxjs.dev/vite-plugin)                               | Chrome extension HMR and manifest bundling |
| [React 19](https://react.dev)                                        | UI framework                               |
| [TypeScript](https://www.typescriptlang.org)                         | Type safety                                |
| [Tailwind CSS v4](https://tailwindcss.com)                           | Utility-first CSS                          |
| [Oxlint](https://oxc.rs/docs/guide/usage/linter)                     | Type-aware linting (via `vp lint`)         |
| [Oxfmt](https://oxc.rs/docs/guide/usage/formatter)                   | Formatting incl. Markdown/YAML (`vp fmt`)  |
| [markdownlint-cli2](https://github.com/DavidAnson/markdownlint-cli2) | Markdown linting                           |
| [mise](https://mise.jdx.dev/)                                        | Node.js, pnpm and uv version management    |

## Pre-commit Hooks

Git hooks are managed by Vite+. Hook scripts live in `.vite-hooks/` and are installed by
`vp config` (run from the `prepare` script on `pnpm install`). The `pre-commit` hook runs
`vp staged`, which applies the `staged` rules in `vite.config.ts` to staged files:

- **JS/TS/JSON/CSS/YAML** — `vp check --fix` (format + lint + type-check)
- **Markdown** — `markdownlint-cli2 --fix` then `vp fmt`
- **`mcp-servers.json`** — `pnpm mcp:sync` (regenerates agent MCP configs)

The hooks also run `pnpm mcp:sync` after `git checkout` and `git merge` (`post-checkout` and
`post-merge` hooks), so the generated MCP configs follow the branch you are on. See
[mcp.md](mcp.md).

Set `VP_GIT_HOOKS=0` to skip hooks temporarily.

## Vite Dev Server

The dev server is fixed to port **5173** (`server.strictPort: true`). CRXJS uses this port for
HMR WebSocket connections. The `host_permissions` in the manifest (development mode only) allows
the extension to connect to `http://localhost:5173/*`.

Do not change the port without also updating the `host_permissions` entry in `src/manifest.ts`.

## TypeScript Configuration

| File                 | Covers                                      |
| -------------------- | ------------------------------------------- |
| `tsconfig.json`      | Project references root                     |
| `tsconfig.app.json`  | All `src/` files (includes `@types/chrome`) |
| `tsconfig.node.json` | Vite config and `scripts/`                  |

## Build Output

`pnpm build` outputs the packaged extension to `dist/`. Load this folder in Chrome via
**Extensions → Developer mode → Load unpacked** for production testing.

For Chrome Web Store submission, zip the `dist/` directory.

## Adding New Pages

1. Create a directory under `src/pages/<page-name>/`.
2. Add `index.html`, `main.tsx`, and `App.tsx` (copy from an existing page).
3. Register the page in `src/manifest.ts` under the appropriate manifest key.
4. If it is a DevTools panel, also add it as a Rollup input in `vite.config.ts`.
