import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as logic from "./iwa-logic.mjs";

const {
  parseList,
  fixOldDefault,
  hostMatches,
  idsToDisable,
  nextSnapshot,
  idsToReenable,
  nextAutoState,
  nextManualClick,
} = logic;

// iwantads.uc.js can't import iwa-logic.mjs, so it carries a copy of each function.
// Fail when a copy differs from the tested one.
// Only indentation may differ: a moved line break can change what the code does.
const squash = (text) => text.split("\n").map((line) => line.trim()).join("\n");
const shipped = squash(readFileSync(new URL("./iwantads.uc.js", import.meta.url), "utf8"));
for (const [name, fn] of Object.entries(logic)) {
  assert.ok(shipped.includes(squash(fn.toString())), `iwantads.uc.js has a different copy of ${name}`);
}

// parseList
assert.deepEqual(parseList("a.com, b.com\nc.com"), ["a.com", "b.com", "c.com"]);
assert.deepEqual(parseList(""), []);
assert.deepEqual(parseList(null), []);
// a pasted URL, a port or a trailing dot keeps only the host
assert.deepEqual(
  parseList("https://Example.com/checkout?step=2, localhost:3000\nexample.org."),
  ["example.com", "localhost", "example.org"]
);
assert.deepEqual(parseList("*.stripe.com"), ["*.stripe.com"]);
// credentials in a URL, and IPv6 literals with or without brackets and a port
assert.deepEqual(parseList("https://user:pw@Example.com:8443/pay"), ["example.com"]);
assert.deepEqual(parseList("2001:db8::1"), ["2001:db8::1"]);
assert.deepEqual(parseList("http://[2001:db8::1]:3000/x\n[::1]"), ["2001:db8::1", "::1"]);
assert.equal(hostMatches("2001:db8::1", parseList("2001:db8::1")), true);
assert.equal(hostMatches("example.com", parseList("https://example.com/checkout")), true);

// fixOldDefault: only the 0.2.2 default as a whole entry, in either form
assert.equal(fixOldDefault("stripe.com\ncheckout.stripe.com"), "stripe.com");
assert.equal(fixOldDefault("stripe.comcheckout.stripe.com, example.com"), "stripe.com, example.com");
assert.equal(fixOldDefault("a.com,stripe.comcheckout.stripe.com"), "a.com,stripe.com");
assert.equal(
  fixOldDefault("payments-stripe.com\ncheckout.stripe.com"),
  "payments-stripe.com\ncheckout.stripe.com"
);
assert.equal(fixOldDefault("xstripe.comcheckout.stripe.com"), "xstripe.comcheckout.stripe.com");
assert.equal(fixOldDefault("stripe.com, example.com"), "stripe.com, example.com");

// hostMatches — exact + DNS suffix + *.domain
assert.equal(hostMatches("stripe.com", ["stripe.com"]), true);
assert.equal(hostMatches("checkout.stripe.com", ["stripe.com"]), true);
assert.equal(hostMatches("evilstripe.com", ["stripe.com"]), false);
assert.equal(hostMatches("pay.checkout.stripe.com", ["*.stripe.com"]), true);
assert.equal(hostMatches("example.com", ["stripe.com"]), false);
assert.equal(hostMatches("", ["stripe.com"]), false);

// snapshot: only disable currently-enabled; only re-enable what we disabled
const configured = ["ublock", "badger", "clearurls"];
const enabled = new Set(["ublock", "clearurls"]); // badger already off
assert.deepEqual(
  idsToDisable(configured, (id) => enabled.has(id)),
  ["ublock", "clearurls"]
);

// a snapshot left by a switch that stopped halfway keeps its ids
assert.deepEqual(nextSnapshot([], ["ublock"]), ["ublock"]);
assert.deepEqual(
  nextSnapshot(["ublock", "badger"], ["clearurls", "ublock"]),
  ["ublock", "badger", "clearurls"]
);

const snapshot = ["ublock", "clearurls"];
const stillDisabled = new Set(["ublock", "clearurls", "badger"]);
assert.deepEqual(
  idsToReenable(snapshot, (id) => stillDisabled.has(id)),
  ["ublock", "clearurls"]
);
// user re-enabled ublock by hand while IWA was on — don't touch
assert.deepEqual(
  idsToReenable(snapshot, (id) => id === "clearurls"),
  ["clearurls"]
);

// auto: on enter allowlist, off on leave; respect lock
assert.deepEqual(
  nextAutoState({ auto: true, locked: false, adsWanted: false, onAllowlist: true }),
  { adsWanted: true, locked: false }
);
assert.deepEqual(
  nextAutoState({ auto: true, locked: false, adsWanted: true, onAllowlist: false }),
  { adsWanted: false, locked: false }
);
assert.equal(
  nextAutoState({ auto: true, locked: true, adsWanted: true, onAllowlist: false }),
  null
);
assert.equal(
  nextAutoState({ auto: false, locked: false, adsWanted: false, onAllowlist: true }),
  null
);
assert.equal(
  nextAutoState({ auto: true, locked: false, adsWanted: true, onAllowlist: true }),
  null
);

// manual: lock+toggle, then unlock+sync
assert.deepEqual(
  nextManualClick({ locked: false, adsWanted: false, onAllowlist: true, auto: true }),
  { adsWanted: true, locked: true }
);
assert.deepEqual(
  nextManualClick({ locked: true, adsWanted: true, onAllowlist: true, auto: true }),
  { adsWanted: true, locked: false }
);
assert.deepEqual(
  nextManualClick({ locked: true, adsWanted: true, onAllowlist: false, auto: true }),
  { adsWanted: false, locked: false }
);
assert.deepEqual(
  nextManualClick({ locked: true, adsWanted: false, onAllowlist: true, auto: false }),
  { adsWanted: false, locked: false }
);

console.log("check.mjs: ok");
