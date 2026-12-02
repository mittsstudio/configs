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

| Preset         | For                                                                          |
| -------------- | ---------------------------------------------------------------------------- |
| `base.json`    | Strict options shared by every preset. Not used on its own                   |
| `nextjs.json`  | Next.js apps: bundler resolution, DOM, JSX, no emit                          |
| `node.json`    | Node services and scripts: `nodenext`, Node types                            |
| `library.json` | Published TypeScript packages: `node.json` plus declarations and source maps |

Paths (`include`, `outDir`, `paths`) stay in the project's own `tsconfig.json`,
since paths in an extended config resolve relative to this package.
