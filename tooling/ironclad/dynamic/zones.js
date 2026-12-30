/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/* cspell:ignore Comod Rivadavia Urville */

/**
 * What the host knows of time zones: their names and offsets, from the
 * `Intl.DateTimeFormat` of Node.js.
 */

// What `zoneData` is asked for, as `library/temporal-zones.js` numbers it.
const ZONE_OFFSET = 0;
const ZONE_PRIMARY = 2;
const ZONE_LOCAL = 3;
const ZONE_LIST = 4;

// The parts of names not written like the others: a capital letter each.
const SPELLINGS = new Map(
	[
		"au",
		"ComodRivadavia",
		"CST6CDT",
		"DeNoronha",
		"DumontDUrville",
		"EasterIsland",
		"BajaNorte",
		"BajaSur",
		"EST5EDT",
		"es",
		"GB",
		"Eire",
		"MST7MDT",
		"McMurdo",
		"NZ",
		"CHAT",
		"of",
		"PST8PDT",
		"PRC",
		"SU",
		"UTC",
		"WET",
		"IN",
		"ACT",
		"LHI",
		"NSW",
		"US"
	].map((name) => [name.toLowerCase(), name])
);
// The names without a slash; Node.js knows others, which are not of the database.
const SINGLE =
	/^(?:cet|cst6cdt|cuba|eet|egypt|eire|est|est5edt|gb|gb-eire|gmt|gmt[+-]?0|greenwich|hongkong|hst|iceland|iran|israel|jamaica|japan|kwajalein|libya|met|mst|mst7mdt|navajo|nz|nz-chat|poland|portugal|prc|pst8pdt|roc|rok|singapore|turkey|uct|universal|utc|w-su|wet|zulu)$/i;
const SHORT = /^(?:gmt|uct|utc|cet|eet|met|wet|est|mst|hst|rok|roc)$/;

/**
 * @param {string} name a time zone's name, in any case
 * @returns {string} it as the time zone database spells it
 */
const spell = (name) =>
	name
		.toLowerCase()
		.split("/")
		.map((part, i) => {
			if (SHORT.test(part) || part.startsWith("gmt")) return part.toUpperCase();
			return part
				.split(/([-_])/)
				.map((word) => {
					const known = SPELLINGS.get(word);
					// Only the end of a name has a state's letters.
					return known !== undefined && (known !== "IN" || i > 0)
						? known
						: word.charAt(0).toUpperCase() + word.slice(1);
				})
				.join("");
		})
		.join("/");

/**
 * A time zone the host was asked for.
 * @typedef {object} Zone
 * @property {string} name its identifier
 * @property {string} primary that of the one it is another name of
 * @property {(seconds: number) => number} offsetAt how many seconds after UTC it is, at seconds after 1970 started
 */

// Other names since 2024, which older versions of Node.js have as zones.
const LINKS = new Map([
	["CST6CDT", "America/Chicago"],
	["EST5EDT", "America/New_York"],
	["MST7MDT", "America/Denver"],
	["PST8PDT", "America/Los_Angeles"]
]);

// The last time a `Date` may be.
const LAST_SECOND = 8.64e12;

/** @type {Map<string, Zone | null>} */
const zones = new Map();

/**
 * @param {string} name a time zone's name, in any case
 * @returns {Zone | null} it, `null` when there is none
 */
const findZone = (name) => {
	let zone = zones.get(name);
	if (zone !== undefined) return zone;
	try {
		if (!name.includes("/") && !SINGLE.test(name)) throw new RangeError(name);
		// Which ends with the offset: `GMT`, and unless that is none `-08:12:28`.
		const format = new Intl.DateTimeFormat("en-US", {
			timeZone: name,
			timeZoneName: "longOffset"
		});
		const { timeZone } = format.resolvedOptions();
		zone = {
			name: spell(name),
			primary: LINKS.get(timeZone) || timeZone,
			offsetAt: (seconds) => {
				const text = format.format(
					Math.min(Math.max(seconds, -LAST_SECOND), LAST_SECOND) * 1000
				);
				const at = text.lastIndexOf("GMT") + 3;
				const size =
					(Number(text.slice(at + 1, at + 3)) * 60 +
						Number(text.slice(at + 4, at + 6))) *
						60 +
					Number(text.slice(at + 7));
				return text[at] === "-" && size !== 0 ? -size : size;
			}
		};
	} catch (_err) {
		zone = null;
	}
	zones.set(name, zone);
	return zone;
};

/**
 * @param {string} text a text
 * @param {number} index a place in it
 * @returns {number} the unit there, `0` past its end
 */
const unitOf = (text, index) =>
	index < text.length ? text.charCodeAt(index) : 0;

let local = "";

/**
 * @param {number} what one of `ZONE_*`
 * @param {string} name a time zone's name
 * @param {number} at seconds after 1970 started for an offset, else a place in a text
 * @returns {number} the offset in seconds, or the unit there, `0` past the end
 */
const zoneData = (what, name, at) => {
	if (what === ZONE_LOCAL) {
		// Asked for unit by unit, and changed by nobody in between.
		if (at === 0) local = new Intl.DateTimeFormat().resolvedOptions().timeZone;
		return unitOf(local, at);
	}
	if (what === ZONE_LIST) return unitOf(listZones(), at);
	const zone = findZone(name);
	if (zone === null) return 0;
	if (what === ZONE_OFFSET) return zone.offsetAt(at);
	return unitOf(what === ZONE_PRIMARY ? zone.primary : zone.name, at);
};

/** @type {string | undefined} */
let listed;

/**
 * @returns {string} every time zone's identifier, separated by spaces
 */
const listZones = () => {
	if (listed === undefined) {
		const { supportedValuesOf } =
			/** @type {{ supportedValuesOf?: (key: string) => string[] }} */ (
				/** @type {unknown} */ (Intl)
			);
		const names =
			supportedValuesOf === undefined ? [] : supportedValuesOf("timeZone");
		// Which are not among those of Node.js.
		names.push("UTC");
		for (let hours = 1; hours <= 14; hours++) {
			names.push(`Etc/GMT-${hours}`);
			if (hours <= 12) names.push(`Etc/GMT+${hours}`);
		}
		listed = [...new Set(names)].sort().join(" ");
	}
	return listed;
};

module.exports = { zoneData };
