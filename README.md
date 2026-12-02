# configs

Shared tooling configs for studio projects, published to npm under
`@mittsstudio`. Projects depend on them by version and extend them with a
one-line config, so a rule change is a version bump instead of an edit in
every project.

| Package                                              | npm                                                                                                                       |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| [`@mittsstudio/tsconfig`](packages/tsconfig)         | [![npm](https://img.shields.io/npm/v/@mittsstudio/tsconfig)](https://www.npmjs.com/package/@mittsstudio/tsconfig)         |
| [`@mittsstudio/biome-config`](packages/biome-config) | [![npm](https://img.shields.io/npm/v/@mittsstudio/biome-config)](https://www.npmjs.com/package/@mittsstudio/biome-config) |

## Development

```sh
pnpm install
pnpm test    # runs every preset against its fixtures in test/
pnpm check   # Biome on this repository, using its own preset
```

Fixtures named `*-fail` must fail. They prove a preset's rules actually reach
a project through `extends`.

Start Claude Code in the repository root. From a subfolder it does not load
`.claude/settings.json`, which keeps customer data away from agents.

## Releasing

Merge pull requests with Conventional Commits titles. release-please keeps a
release pull request open with the next versions and changelogs; merging it
publishes the changed packages to npm from GitHub Actions. Nothing is published
by hand.
