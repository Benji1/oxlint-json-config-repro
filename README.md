# oxlint JSON config repro — typeAware **works** ✅

This repo demonstrates that when oxlint is configured via `.oxlintrc.json`, the VSCode oxc
extension correctly picks up `options.typeAware: true` and fires type-aware rules such as
`typescript/no-deprecated` in the editor.

## Setup

```sh
npm install
```

## Observe

1. Open `src/index.ts` in VSCode with the [OXC extension](https://marketplace.visualstudio.com/items?itemName=oxc.oxc-vscode) installed.
2. You should see a `typescript/no-deprecated` error squiggle on the `oldFunction()` call —
   this rule requires type information and only fires because the extension correctly reads
   `options.typeAware: true` from `.oxlintrc.json`.

## CLI check

```sh
npm run lint
```

## Why it works

The extension can statically parse `.oxlintrc.json` (plain JSON). It reads the `options.typeAware`
field and passes `--type-aware` to the oxlint binary. The type-aware rule fires.

## Contrast

See [oxlint-mts-config-repro](https://github.com/Benji1/oxlint-mts-config-repro) for the broken
case: the same config expressed as `.oxlintrc.mts` is silently ignored.
