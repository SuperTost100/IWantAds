<p align="center">
  <img src="docs/icon.svg" width="80" height="80" alt="">
</p>

<h1 align="center">IWantAds</h1>

<p align="center">
  A Sine mod for Zen and Firefox that switches your ad blockers off together.<br>
  Click once when a site breaks, or list sites like stripe.com to do it automatically.
</p>

<p align="center">
  <a href="https://github.com/SuperTost100/IWantAds/actions/workflows/ci.yml"><img alt="CI" src="https://img.shields.io/github/actions/workflow/status/SuperTost100/IWantAds/ci.yml?branch=main&label=checks"></a>
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-c2410c"></a>
</p>

<p align="center">
  <a href="#install">Install</a> ·
  <a href="#clicks-and-the-lock">Clicks and the lock</a> ·
  <a href="#allowlisted-sites">Allowlisted sites</a> ·
  <a href="#documentation">Documentation</a>
</p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/picker-dark.png">
  <img alt="Zen Browser with the IWantAds picker open under the lightbulb button. ClearURLs, Privacy Badger and uBlock Origin are ticked, Bitwarden Password Manager and Dark Reader are not." src="docs/screenshots/picker-light.png">
</picture>

## Install

1. Install [Sine](https://github.com/CosmoCreeper/Sine) in Zen or another Firefox-based browser.
2. Open the browser's Settings and go to **Sine Mods**.
3. Click the gear next to the install field and turn on **Enable installing JS from unofficial sources**. IWantAds isn't in Sine's marketplace, and Sine runs a mod's JavaScript only for marketplace mods unless this is on.
4. Type `SuperTost100/IWantAds` in the field that says `username/repo (folder if needed)` and click **Install**.

The button appears within a few seconds. On Zen it's a lightbulb in the row of icons at the top of the sidebar, above the tabs. On other Firefox-based browsers it goes at the start of the main toolbar. It isn't in the Customize Toolbar palette, so you can't move it.

If the button doesn't show up, restart the browser. If it still doesn't, update or reinstall the mod in **Sine Mods** and restart again.

## What the button does

**Turn your blockers off when a site breaks.** Click the button and every extension in the group turns off, in every tab. When the group comes back, IWantAds turns on only the extensions it turned off, so one you had already disabled stays off.

**Choose the extensions in the group.** Right-click the button, or Shift+click it, to open the picker. Tick the ad blockers and privacy extensions that belong in the group and click **Save**. The filter box, **All visible** and **Clear** help when you have many extensions.

**Let listed sites switch it for you.** With the automatic option on, IWantAds turns the group off while the selected tab is on a listed host and back on when you switch to a tab or page that isn't. See [Allowlisted sites](#allowlisted-sites).

<table>
  <tr>
    <td width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/button-on-dark.png"><img alt="Zen's sidebar on en.wikipedia.org: the IWantAds lightbulb, with the uBlock Origin and Privacy Badger icons below the address bar." src="docs/screenshots/button-on-light.png"></picture></td>
    <td width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/button-off-dark.png"><img alt="Zen's sidebar on stripe.com: the lightbulb is now an orange warning icon and the extension icons are gone." src="docs/screenshots/button-off-light.png"></picture></td>
  </tr>
  <tr>
    <td>On an ordinary site the group is on and the button is a lightbulb.</td>
    <td>On stripe.com, which is on the default list, the group is off and the button turns into an orange warning icon.</td>
  </tr>
</table>

## Clicks and the lock

A click switches the group and locks it, so the allowlist leaves it alone while you browse. The button shows an outline while it's locked. The next click unlocks it:

| You do                      | Automatic option on                                         | Automatic option off                      |
| --------------------------- | ----------------------------------------------------------- | ----------------------------------------- |
| Click while unlocked        | Switches the group off or on and locks it                   | Switches the group off or on and locks it |
| Click while locked          | Unlocks, and the group follows the allowlist for this tab   | Unlocks, and the group stays as it is     |
| Right-click, or Shift+click | Opens the picker                                            | Opens the picker                          |

With the automatic option on, the second click on an ordinary site brings your blockers back, and on a listed site such as stripe.com it turns them off again, because that's what the allowlist says for that tab. With the option off, the second click leaves the blockers as they are, and the third click switches them.

## Allowlisted sites

In **Sine Mods**, click the gear on the IWantAds entry. Type the hosts in **Allowlist hosts**, separated by commas, because the field is a single line. `stripe.com` matches the site and all its subdomains, such as `checkout.stripe.com`, and `*.stripe.com` does the same. A host that only ends in the same letters, such as `evilstripe.com`, doesn't match.

The default list is `stripe.com`. You can also paste a full address, such as `https://example.com/checkout`, and IWantAds keeps only the host. IPv6 addresses work with or without brackets. The automatic option, **Auto-disable IWA extensions when the selected tab is on an allowlisted host**, is on by default. **Log to Browser Console** prints what the mod does, for debugging.

## Documentation

| Read this                            | To learn                                                                    |
| ------------------------------------ | --------------------------------------------------------------------------- |
| [How it works](docs/how-it-works.md) | Why it's a Sine mod and not an extension, and what it stores                |
| [Development](docs/development.md)   | How the code is split, how to run the checks, and why the repo stays public |

## License

[MIT](LICENSE).
