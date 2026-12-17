# How IWantAds works

IWantAds is browser chrome JavaScript that Sine loads into every browser window. It turns extensions off and on through Firefox's `AddonManager`, keeps its state in preferences, and talks to no server.

## Why it's a Sine mod

Some sites break when an ad blocker is on, and payment pages are the usual case. A normal extension can't switch other extensions off on Firefox, because `management.setEnabled` only works for themes. Code that runs in the browser chrome can use `AddonManager` instead, and Sine is what loads that code into Zen and other Firefox-based browsers.

## What happens on a switch

When the group turns off, IWantAds checks which of the selected extensions are enabled right now, saves that list as a snapshot and disables them. When the group comes back, it re-enables only the extensions in the snapshot that are still disabled. An extension you had already turned off before the switch stays off, and one you turned back on by hand in the meantime is left alone.

The group always comes back from the snapshot, even if you changed or cleared the selection in the picker while it was off. If a switch stops halfway, because the browser quit or an extension refused to change, the extensions it already turned off stay in the snapshot, so they come back on the next time the group does.

The allowlist is checked when you switch tabs and when the selected tab loads a new address. Only `http` and `https` pages count, so `about:` pages and local files never match. With several windows open, only the window you used last follows its selected tab, and every window's button shows the same state.

## What it stores

IWantAds has no account and no server, and it makes no network requests. Everything lives in preferences in your browser profile:

| Preference                      | Holds                                                         |
| ------------------------------- | ------------------------------------------------------------- |
| `extensions.iwantads.ids`       | The extension IDs you picked for the group                    |
| `extensions.iwantads.allowlist` | The allowlisted hosts                                         |
| `extensions.iwantads.auto`      | Whether the allowlist switches the group automatically        |
| `extensions.iwantads.debug`     | Whether the mod logs to the Browser Console                   |
| `extensions.iwantads.adsWanted` | Whether the group is off right now                            |
| `extensions.iwantads.locked`    | Whether a click has locked the state                          |
| `extensions.iwantads.snapshot`  | The extensions IWantAds turned off and will turn back on      |

Sine itself fetches the mod's files from `raw.githubusercontent.com` when you install or update it.
