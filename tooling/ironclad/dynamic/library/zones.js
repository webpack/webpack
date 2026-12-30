/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * The time zones the host knows by name, of which it only tells the offset at a
 * time. `Temporal` and `Intl` share them.
 */

// What `zoneData` of the host is asked for.
const ZONE_OFFSET = 0;
const ZONE_NAME = 1;
const ZONE_PRIMARY = 2;
const ZONE_LOCAL = 3;
const ZONE_LIST = 4;

/**
 * @param {number} what which text, `ZONE_*`
 * @param {string} name a time zone's name
 * @returns {string} what the host gives, unit by unit
 */
const hostText = (what, name) => {
	/** @type {number[]} */
	const units = [];
	for (;;) {
		const unit = runtime.zoneData(what, name, units.length);
		if (unit === 0) return runtime.textOfUnits(units);
		runtime.push(units, unit);
	}
};

// The names asked for so far, by themselves in lower case, and what each is for the host.
const names = runtime.newObject(null, 0);
const primaries = runtime.newObject(null, 0);

/**
 * `GetAvailableNamedTimeZoneIdentifier`.
 * @param {string} name a time zone's name, in any case
 * @returns {string | undefined} its identifier, `undefined` when there is none
 */
const findZone = (name) => {
	const lower = runtime.lowerText(name);
	if (lower === "utc") return "UTC";
	if (names[lower] === undefined) {
		const found = hostText(ZONE_NAME, lower);
		if (found === "") return undefined;
		names[lower] = found;
	}
	return names[lower];
};

/**
 * @param {string} zone a time zone's identifier
 * @returns {boolean} whether it is an offset
 */
const isOffset = (zone) => {
	const unit = runtime.unitAt(zone, 0);
	return unit === 43 || unit === 45;
};

/**
 * @param {string} zone a time zone's identifier
 * @returns {string} that of the one it is another name of
 */
const primaryOf = (zone) => {
	if (zone === "UTC" || isOffset(zone)) return zone;
	if (primaries[zone] === undefined) {
		const found = hostText(ZONE_PRIMARY, zone);
		primaries[zone] =
			found === "Etc/UTC" || found === "Etc/GMT" || found === "GMT"
				? "UTC"
				: found;
	}
	return primaries[zone];
};

/**
 * @returns {string} the identifier of the time zone clocks here show
 */
const localZone = () => {
	const found = findZone(hostText(ZONE_LOCAL, ""));
	return found === undefined || primaryOf(found) === "UTC" ? "UTC" : found;
};

/**
 * @param {string} zone a named time zone
 * @param {number} seconds seconds after 1970 started
 * @returns {number} how many seconds after UTC it is then
 */
const secondsAt = (zone, seconds) =>
	runtime.zoneData(ZONE_OFFSET, zone, seconds);

/**
 * @returns {string} the identifiers of all time zones, separated by spaces
 */
const allZones = () => hostText(ZONE_LIST, "");

module.exports = {
	allZones,
	findZone,
	isOffset,
	localZone,
	primaryOf,
	secondsAt
};
