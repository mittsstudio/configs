# @mittsstudio/biome-config

[![npm](https://img.shields.io/npm/v/@mittsstudio/biome-config)](https://www.npmjs.com/package/@mittsstudio/biome-config)

Shared Biome config: formatting, the recommended lint rules and import sorting.

```sh
pnpm add -D @mittsstudio/biome-config @biomejs/biome
```

`biome.json`:

```json
{
  "extends": ["@mittsstudio/biome-config/biome"]
}
```

Run `biome check .` to lint and check formatting, `biome check --write .` to
fix what can be fixed.

Biome turns on framework rules (React, Next.js and others) by itself when it
sees those packages in the project's `package.json`, so there is one preset
for every stack.

The project needs a `.gitignore`, which the `standards` baseline provides:
Biome skips what git ignores, and fails if the file is missing.
