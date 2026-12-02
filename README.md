# configs

Shared tooling configs for studio projects, published to npm under
`@mittsstudio`. Projects depend on them by version and extend them with a
one-line config, so a rule change is a version bump instead of an edit in
every project.

| Package                                              | Status                   |
| ---------------------------------------------------- | ------------------------ |
| [`@mittsstudio/tsconfig`](packages/tsconfig)         | 0.1.0, not yet published |
| [`@mittsstudio/biome-config`](packages/biome-config) | 0.1.0, not yet published |

## Development

```sh
pnpm install
pnpm test    # runs every preset against its fixtures in test/
pnpm check   # Biome on this repository, using its own preset
```

Fixtures named `*-fail` must fail. They prove a preset's rules actually reach
a project through `extends`.

## Releasing

Merge pull requests with Conventional Commits titles. release-please keeps a
release pull request open with the next versions and changelogs; merging it
publishes the changed packages to npm from GitHub Actions. Nothing is published
by hand.
