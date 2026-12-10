# @mittsstudio/tsconfig

[![npm](https://img.shields.io/npm/v/@mittsstudio/tsconfig)](https://www.npmjs.com/package/@mittsstudio/tsconfig)

Shared TypeScript configs.

```sh
pnpm add -D @mittsstudio/tsconfig typescript
```

```json
{
  "extends": "@mittsstudio/tsconfig/nextjs.json",
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

| Preset         | For                                                                                       |
| -------------- | ----------------------------------------------------------------------------------------- |
| `base.json`    | Strict options shared by every preset. Not used on its own                                |
| `nextjs.json`  | Next.js apps: bundler resolution, DOM, JSX, no emit                                       |
| `react.json`   | React on the web built by a bundler (Vite, an Electron renderer): DOM, JSX, `.ts` imports |
| `node.json`    | Node services and scripts: `nodenext`, Node types, erasable syntax, `.ts` imports         |
| `library.json` | Published TypeScript packages: `node.json` plus declarations and source maps              |

`node.json` allows only syntax Node can strip without compiling, so a file runs
with `node file.ts` as written. Enums, namespaces and parameter properties fail.
Relative imports name the `.ts` file; `tsc` rewrites them to `.js` when it emits.

Each project still sets its own `types` (`vite/client`, `react`) and any `lib`
it adds.

Paths (`include`, `outDir`, `paths`) stay in the project's own `tsconfig.json`,
since paths in an extended config resolve relative to this package.
