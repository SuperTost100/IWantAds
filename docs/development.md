# Developing IWantAds

Sine reads the mod straight from this repository: `theme.json` and the files it lists. The toggle and allowlist rules also live in a separate module that Node can test. There is no `package.json`, and Node is the only thing you need.

## Files

| File               | What it is                                                                      |
| ------------------ | ------------------------------------------------------------------------------- |
| `theme.json`       | The Sine manifest: name, version, the script, the stylesheet and the settings   |
| `iwantads.uc.js`   | The browser code: the button, the picker, `AddonManager` calls and listeners    |
| `iwa-logic.mjs`    | The toggle and allowlist rules as plain functions that Node can import          |
| `userChrome.css`   | The button icons and the picker's layout                                        |
| `preferences.json` | The settings Sine shows for the mod                                             |
| `check.mjs`        | Tests for `iwa-logic.mjs`, and a check that `iwantads.uc.js` has the same copy  |

`iwantads.uc.js` can't import a module, so it carries a copy of the functions in `iwa-logic.mjs`. When you change a rule, change it in both files. `check.mjs` fails if a copy in `iwantads.uc.js` differs from the function in `iwa-logic.mjs`.

## Run the checks

```bash
node check.mjs
```

```text
check.mjs: ok
```

CI runs the same test on Node 24, and also parses every JSON file in the repository root, runs `node --check` on every `.js` and `.mjs` file there and lints `userChrome.css` with stylelint 18.2.0. The workflow is [`.github/workflows/ci.yml`](../.github/workflows/ci.yml).

## Why the repository stays public

Sine reads `theme.json` and the files it lists from `raw.githubusercontent.com`, so installs and updates stop working if the repository goes private.

## Release a new version

Sine updates an installed copy of the mod only when `updatedAt` in `theme.json` on `main` is later than the installed copy's `updatedAt`. It doesn't compare `version`. So for every release:

1. Bump `version` in `theme.json`.
2. Set `updatedAt` to the current time as a full ISO timestamp, such as `2026-12-17T12:00:00Z`, and check that it's later than the `updatedAt` on `main`. Sine skips an update whose timestamp isn't later than the installed copy's, so a date alone, such as `2026-12-17`, or a time before the last release's stops the release from reaching anyone.
3. Merge to `main`. Sine reads the files from there, so the merge is the release.
