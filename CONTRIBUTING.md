# Contributing

## Development

Node.js and pnpm are provided by the Nix flake (`nix develop` or direnv). Without Nix, use Node.js 22 or later with Corepack.

```bash
pnpm i
pnpm build      # packages, examples and docs
pnpm test       # build and test
pnpm typecheck
pnpm lint
pnpm docs:start # documentation site
```

| Directory                                                | Content                              |
| -------------------------------------------------------- | ------------------------------------ |
| `packages/filelist`, `packages/browser`, `packages/node` | The published packages               |
| `examples/*`                                             | One example project for each package |
| `docs`                                                   | Documentation site (Docusaurus)      |

### Git hooks

[lefthook](https://github.com/evilmartians/lefthook) runs the type check, Prettier, the lint, the build and gitleaks before every commit ([lefthook.yml](lefthook.yml)). `pnpm i` installs the hooks. gitleaks comes from the Nix dev shell; without Nix, install it yourself.

In CI, the `test` workflow calls the [lefthook workflow](.github/workflows/lefthook.yaml), which runs the hooks on all files, fails if they change a file, and scans the history with gitleaks.

### Dependencies

The published packages must not have runtime `dependencies`. This keeps the users out of reach of compromised or vulnerable dependencies.

## Release

The [release workflow](.github/workflows/release.yaml) runs every Sunday, and can be started manually from the Actions tab. For each package it compares the build of `main` with the latest version on npm:

| State                                               | Result                          |
| --------------------------------------------------- | ------------------------------- |
| `version` in `package.json` is higher than on npm   | Releases that version           |
| The code, the types or the manifest differ from npm | Releases the next patch version |
| No difference (README, tests, tools, ...)           | Nothing                         |

- For a minor or major release, update `version` in `packages/*/package.json` and add the changes to [CHANGELOG.md](CHANGELOG.md).
- For a patch release, change nothing. The number is computed from npm and is not written back to `package.json`.

The workflow stops before publishing and waits for an approval of the `npm` environment. **Read the diff in the summary of the `plan` job before approving**: it shows exactly what changes for the users. After the approval, the packages are published to npm with provenance, and a GitHub Release `<package>@<version>` is created for each of them.

To see the plan locally, run `pnpm build && node scripts/plan-release.mjs`.

### Setup (once)

1. On GitHub, create the environment `npm` with a required reviewer, and allow only the `main` branch.
2. On npm, add a [trusted publisher](https://docs.npmjs.com/trusted-publishers) to each package: GitHub Actions, repository `Myxogastria0808/mock-filelist`, workflow `release.yaml`, environment `npm`, with `npm publish` allowed. The first publish has to succeed within 2 days, otherwise the configuration expires.
3. After the first release, set "Publishing access" of each package to "Require two-factor authentication and disallow tokens", and revoke the old npm tokens.

## Dependency updates

[Renovate](renovate.json) updates the dependencies. There are two opposite risks: a new version may be malicious, and an old version may have a known vulnerability.

| Update                                                                              | Wait    | Merge                                             |
| ----------------------------------------------------------------------------------- | ------- | ------------------------------------------------- |
| Minor and patch (0.x: patch only) of development dependencies, lockfile maintenance | 7 days  | Automatic on Saturday, only if every check passes |
| Major                                                                               | 14 days | Manual                                            |
| `tsup`, `typescript`, `pnpm` (they generate the published files) and GitHub Actions | 14 days | Manual                                            |
| Fix of a known vulnerability (label `security`)                                     | None    | Manual, as soon as possible                       |

- Malicious versions are usually found within hours or days, so the waiting time filters out most of them. `pnpm-workspace.yaml` enforces it again during the installation, including the transitive dependencies which Renovate cannot see.
- A fix of a vulnerability is never merged automatically because it skips the waiting time. If pnpm refuses it for being too new, check the release and add the exact version to `minimumReleaseAgeExclude` in `pnpm-workspace.yaml`.
- If the installation fails with `ERR_PNPM_TRUST_DOWNGRADE`, do not simply exclude the package. Compare the version with its predecessor first, and exclude only that exact version.
- Merging an update does not publish anything by itself. The weekly release publishes only if the update changed the built files, and only after an approval.
