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

CI runs the same test on Node 24, and also parses every JSON file in the repository root, runs `node --check` on every `.js` and `.mjs` file there and lints `userChrome.css` with stylelint 17.16.0. The workflow is [`.github/workflows/ci.yml`](../.github/workflows/ci.yml).

## Why the repository stays public

Sine reads `theme.json` and the files it lists from `raw.githubusercontent.com`, so installs and updates stop working if the repository goes private.
