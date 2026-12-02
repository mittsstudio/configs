# configs

Monorepo of small config packages published to public npm under
`@mittsstudio`. Every package here is a public, versioned dependency of client
projects: a change to a preset changes type-checking or linting in every
project that upgrades.

## Notes for agents

- Changing a preset's behaviour is a breaking change for consumers unless it
  only relaxes a rule. Use `feat!:` or `fix!:` in that case.
- Every preset needs a fixture in `test/`. Add a `-fail` fixture when a preset
  is meant to reject something.
- Paths do not belong in presets; they resolve relative to the package, not the
  project.
