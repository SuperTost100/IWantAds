/**
 * Pure helpers for IWantAds — shared by Node check and mirrored in iwantads.uc.js.
 */

/**
 * Split the allowlist on commas and newlines and keep only the host of each
 * entry, so a pasted URL, credentials, a port or a trailing dot still match.
 * An IPv6 address keeps its colons, with or without brackets.
 * @param {string} raw
 */
export function parseList(raw) {
  if (!raw || typeof raw !== "string") return [];
  return raw
    .split(/[\n,]+/)
    .map((s) =>
      s
        .trim()
        .toLowerCase()
        .replace(/^[a-z][a-z0-9+.-]*:\/\//, "")
        .replace(/[/?#].*$/, "")
        .replace(/^.*@/, "")
        .replace(/^\[([^\]]*)\].*$/, "$1")
        .replace(/^([^:]*):\d*$/, "$1")
        .replace(/\.$/, "")
    )
    .filter(Boolean);
}

/**
 * Up to 0.2.2 the default allowlist was "stripe.com\ncheckout.stripe.com", and
 * Sine's one-line field joins it into "stripe.comcheckout.stripe.com", which
 * matches nothing. Replace either form with "stripe.com" when it is a whole
 * entry, and leave every other entry as it is.
 * @param {string} raw
 */
export function fixOldDefault(raw) {
  return raw.replace(/(^|[\s,])stripe\.com\n?checkout\.stripe\.com(?=$|[\s,])/g, "$1stripe.com");
}

/**
 * Exact host, DNS-label suffix (foo.stripe.com ↔ stripe.com), or *.domain.
 * @param {string} host
 * @param {string[]} patterns
 */
export function hostMatches(host, patterns) {
  if (!host) return false;
  const h = host.toLowerCase().replace(/\.$/, "");
  for (const raw of patterns) {
    const p = raw.toLowerCase().replace(/^\*\./, "");
    if (!p) continue;
    if (h === p || h.endsWith("." + p)) return true;
  }
  return false;
}

/**
 * When turning adsWanted on: disable every configured id that is currently enabled.
 * Returns the list of ids we actually disable (snapshot).
 * @param {string[]} configuredIds
 * @param {(id: string) => boolean} isEnabled
 */
export function idsToDisable(configuredIds, isEnabled) {
  return configuredIds.filter((id) => isEnabled(id));
}

/**
 * The snapshot to save when adsWanted turns on: the ids an earlier switch saved
 * and never re-enabled, plus the ids this switch disables. Keeping the earlier
 * ids means a switch that stopped halfway can't drop them from the list.
 * @param {string[]} previous
 * @param {string[]} toDisable
 */
export function nextSnapshot(previous, toDisable) {
  return [...new Set([...previous, ...toDisable])];
}

/**
 * When turning adsWanted off: re-enable only ids we previously disabled.
 * @param {string[]} snapshot
 * @param {(id: string) => boolean} isCurrentlyDisabled
 */
export function idsToReenable(snapshot, isCurrentlyDisabled) {
  return snapshot.filter((id) => isCurrentlyDisabled(id));
}

/**
 * Auto policy for selected-tab host.
 * @returns {{ adsWanted: boolean, locked: boolean } | null} null = no change
 */
export function nextAutoState({ auto, locked, adsWanted, onAllowlist }) {
  if (!auto || locked) return null;
  if (onAllowlist && !adsWanted) return { adsWanted: true, locked: false };
  if (!onAllowlist && adsWanted) return { adsWanted: false, locked: false };
  return null;
}

/**
 * Manual click: first click locks+toggles; second unlocks and syncs to allowlist.
 * @returns {{ adsWanted: boolean, locked: boolean }}
 */
export function nextManualClick({ locked, adsWanted, onAllowlist, auto }) {
  if (locked) {
    const synced = auto ? onAllowlist : adsWanted;
    return { adsWanted: synced, locked: false };
  }
  return { adsWanted: !adsWanted, locked: true };
}
