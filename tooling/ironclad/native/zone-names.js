/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * What time zones are called, for the `Date` of a native program: Node.js's own
 * names, written into the program when it is built. An entry is `|`, the names
 * in winter and in summer, and after a `=` the zones called so, a space around
 * each.
 */

// cspell:disable
// What the time zone database calls some that Node.js lists by an older name.
const RENAMED = [
	"America/Argentina/Buenos_Aires",
	"America/Argentina/Catamarca",
	"America/Argentina/Cordoba",
	"America/Argentina/Jujuy",
	"America/Argentina/Mendoza",
	"America/Atikokan",
	"America/Ciudad_Juarez",
	"America/Indiana/Indianapolis",
	"America/Kentucky/Louisville",
	"America/Nuuk",
	"Africa/Asmara",
	"Asia/Ho_Chi_Minh",
	"Asia/Kathmandu",
	"Asia/Kolkata",
	"Asia/Yangon",
	"Atlantic/Faroe",
	"Etc/UTC",
	"Europe/Kyiv",
	"Pacific/Chuuk",
	"Pacific/Kanton",
	"Pacific/Pohnpei",
	"UTC"
];
// cspell:enable

// The first year a zone's summer time is looked for in, when it has none now.
const FIRST_YEAR = 1971;

/**
 * @param {string} zone a time zone
 * @returns {string} its names in winter and summer, `""` for one Node.js does not know
 */
const namesOf = (zone) => {
	let winter = "";
	let summer = "";
	try {
		const format = new Intl.DateTimeFormat("en-US", {
			timeZone: zone,
			timeZoneName: "long"
		});
		for (let year = new Date().getUTCFullYear(); year >= FIRST_YEAR; year--) {
			for (const month of [0, 6]) {
				const { value: name = "" } =
					format
						.formatToParts(Date.UTC(year, month, 15))
						.find(({ type }) => type === "timeZoneName") || {};
				// Without a name of its own it is written by its offset.
				if (/^GMT./.test(name)) continue;
				if (/Summer|Daylight|Irish/.test(name)) summer = summer || name;
				else winter = winter || name;
			}
			if (winter !== "" && summer !== "") break;
		}
	} catch (_err) {
		return "";
	}
	return `${winter}/${summer}`;
};

/**
 * @returns {string} the names of all time zones
 */
const zoneNames = () => {
	const { supportedValuesOf } =
		/** @type {{ supportedValuesOf?: (key: string) => string[] }} */ (
			/** @type {unknown} */ (Intl)
		);
	const zones =
		supportedValuesOf === undefined ? [] : supportedValuesOf("timeZone");
	/** @type {Map<string, string[]>} */
	const byNames = new Map();
	for (const zone of new Set([...zones, ...RENAMED])) {
		const names = namesOf(zone);
		if (names.length < 2) continue;
		const same = byNames.get(names);
		if (same === undefined) byNames.set(names, [zone]);
		else same.push(zone);
	}
	return Array.from(
		byNames,
		([names, called]) => `|${names}= ${called.join(" ")} `
	).join("");
};

module.exports = { zoneNames };
