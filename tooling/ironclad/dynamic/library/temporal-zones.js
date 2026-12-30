/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * The time zones of `Temporal`: `UTC`, offsets, and those the host knows by
 * name, of which it only tells the offset at a time.
 */

const { RangeError, TypeError, showPlain } = require("./errors");
const {
	checkedDateOfDay,
	dayOfDate,
	zoneReaders
} = require("./temporal-calendars");
const {
	LAST_DAY,
	addSpans,
	checkInstant,
	makeSpan,
	subtractSpans
} = require("./temporal-spans");
const {
	IS_ANY,
	isZoneName,
	offsetText,
	parseOffset,
	parseText
} = require("./temporal-texts");

const { findZone, isOffset, primaryOf, secondsAt } = require("./zones");

/** @import { IsoDate } from "./temporal-calendars.js" */
/** @import { Span } from "./temporal-spans.js" */

const SECOND_LENGTH = 1e9;
const DAY_IN_SECONDS = 86400;
const ONE_DAY = makeSpan(1, 0);

const COMPATIBLE = 0;
const EARLIER = 1;
const LATER = 2;
const REJECT = 3;

/**
 * `ParseTimeZoneIdentifier`, then the identifier of the zone it names.
 * @param {string} text a time zone's name or offset
 * @returns {string} its identifier
 */
const zoneOfName = (text) => {
	const offset = parseOffset(text, false);
	if (offset !== undefined) return offsetText(offset.time);
	const found = isZoneName(text) ? findZone(text) : undefined;
	if (found === undefined) throw new RangeError(`Invalid time zone: ${text}`);
	return found;
};

/**
 * `ToTemporalTimeZoneIdentifier`, of a string.
 * @param {string} text a time zone's name or offset, or a date and time with one
 * @returns {string} its identifier
 */
const zoneOfText = (text) => {
	if (isZoneName(text) || parseOffset(text, false) !== undefined) {
		return zoneOfName(text);
	}
	const parsed = parseText(text, IS_ANY);
	if (parsed !== undefined) {
		if (parsed.zone !== undefined) return zoneOfName(parsed.zone);
		if (parsed.isUtc) return "UTC";
		if (parsed.offset !== undefined) return zoneOfName(parsed.offset);
	}
	throw new RangeError(`Invalid time zone: ${text}`);
};

/**
 * @param {string} text an offset
 * @returns {number} how many nanoseconds after UTC it is
 */
const readOffset = (text) => {
	const offset = parseOffset(text, true);
	if (offset === undefined) throw new RangeError(`Invalid offset: ${text}`);
	return offset.time;
};

/**
 * How to read the time zone of a `ZonedDateTime`, which another file knows.
 * @type {{ zoneOf: ((value: unknown) => string | undefined) | undefined }}
 */
const zonedObjects = { zoneOf: undefined };

/**
 * `ToTemporalTimeZoneIdentifier`.
 * @param {unknown} value what names a time zone, or has one
 * @returns {string} its identifier
 */
const toZone = (value) => {
	const own = zonedObjects.zoneOf(value);
	if (own !== undefined) return own;
	if (typeof value !== "string") {
		throw new TypeError(
			`A time zone must be a string, not ${showPlain(value)}`
		);
	}
	return zoneOfText(value);
};
zoneReaders.readOffset = readOffset;
zoneReaders.readZone = toZone;

/**
 * `GetOffsetNanosecondsFor`.
 * @param {string} zone a time zone
 * @param {Span} instant a time
 * @returns {number} how many nanoseconds after UTC it is then
 */
const offsetAt = (zone, { days, time }) => {
	if (zone === "UTC") return 0;
	if (isOffset(zone)) return readOffset(zone);
	return (
		secondsAt(
			zone,
			days * DAY_IN_SECONDS + runtime.floor(time / SECOND_LENGTH)
		) * SECOND_LENGTH
	);
};

/**
 * A date and a time as clocks show them.
 * @typedef {object} IsoDateTime
 * @property {IsoDate} date the date
 * @property {number} time the nanoseconds of the day
 */

/**
 * @param {IsoDateTime} dateTime a date and time
 * @returns {Span} how long after 1970 started it is in UTC
 */
const spanOfDateTime = ({ date, time }) => ({ days: dayOfDate(date), time });

/**
 * @param {IsoDateTime} dateTime a date and time
 * @returns {IsoDateTime} it, once known to be one `Temporal` has
 */
const checkDateTime = (dateTime) => {
	const { days, time } = spanOfDateTime(dateTime);
	if (
		!(days >= -LAST_DAY - 1 && days <= LAST_DAY) ||
		(days === -LAST_DAY - 1 && time === 0)
	) {
		throw new RangeError("The time is outside the range Temporal supports");
	}
	return dateTime;
};

/**
 * @param {Span} span a time after 1970 started in UTC
 * @returns {IsoDateTime} the date and time then
 */
const dateTimeOfSpan = ({ days, time }) => ({
	date: checkedDateOfDay(days),
	time
});

/**
 * `GetISODateTimeFor`.
 * @param {string} zone a time zone
 * @param {Span} instant a time
 * @returns {IsoDateTime} what clocks show there then
 */
const dateTimeAt = (zone, instant) =>
	dateTimeOfSpan(
		makeSpan(instant.days, instant.time + offsetAt(zone, instant))
	);

/**
 * @param {Span} local a date and time, as in UTC
 * @returns {Span} it, once known to be one a time zone may show
 */
const checkLocal = (local) => {
	if (local.days > LAST_DAY || local.days < -LAST_DAY) {
		throw new RangeError("The time is outside the range Temporal supports");
	}
	return local;
};

/**
 * `GetPossibleEpochNanoseconds`.
 * @param {string} zone a time zone
 * @param {Span} local a date and time, as in UTC
 * @returns {Span[]} when clocks there show it, the first time first
 */
const instantsAt = (zone, local) => {
	if (zone === "UTC" || isOffset(zone)) {
		return [checkedInstant(local, offsetAt(zone, local))];
	}
	const before = offsetAt(zone, subtractSpans(local, ONE_DAY));
	const first = checkedInstant(local, before);
	const after = offsetAt(zone, addSpans(local, ONE_DAY));
	/** @type {Span[]} */
	const found = [];
	if (offsetAt(zone, first) === before) runtime.push(found, first);
	if (after !== before) {
		const second = checkedInstant(local, after);
		if (offsetAt(zone, second) === after) runtime.push(found, second);
	}
	return found;
};

/**
 * @param {Span} local a date and time, as in UTC
 * @param {number} offset nanoseconds after UTC
 * @returns {Span} the time that offset shows it at
 */
const checkedInstant = (local, offset) =>
	checkInstant(makeSpan(local.days, local.time - offset));

/**
 * `DisambiguatePossibleEpochNanoseconds`.
 * @param {Span[]} found what `instantsAt` gave
 * @param {string} zone the time zone
 * @param {Span} local the date and time, as in UTC
 * @param {number} way which to take when there is not just one
 * @returns {Span} the time
 */
const chooseInstant = (found, zone, local, way) => {
	const count = found.length;
	if (count === 1) return found[0];
	if (way === REJECT) {
		throw new RangeError("The clocks show that time not once");
	}
	if (count !== 0) return found[way === LATER ? count - 1 : 0];
	// Skipped: as late as it would be without that, or as early.
	const before = offsetAt(zone, subtractSpans(local, ONE_DAY));
	const after = offsetAt(zone, addSpans(local, ONE_DAY));
	return checkedInstant(local, way === EARLIER ? after : before);
};

/**
 * `GetEpochNanosecondsFor`.
 * @param {string} zone a time zone
 * @param {IsoDateTime} dateTime what clocks there show
 * @param {number} way which to take when they show it not just once
 * @returns {Span} the time
 */
const instantFor = (zone, dateTime, way) => {
	const local = spanOfDateTime(dateTime);
	return chooseInstant(instantsAt(zone, local), zone, local, way);
};

// Few zones changed before, and rules only repeat after this many years from now.
const FIRST_CHANGE = -4e9;
const YEARS_AHEAD = 10;
const YEAR_IN_SECONDS = 31556952;
// Two changes closer than a step that undo each other are not seen: some were
// but a week apart from 1915 to 2011, and since then a month.
const STEP = 28 * DAY_IN_SECONDS;
const SHORT_STEP = 6 * DAY_IN_SECONDS;
const FIRST_SHORT = -1.75e9;
const LAST_SHORT = 1.3e9;

/**
 * `GetNamedTimeZoneNextTransition` or `GetNamedTimeZonePreviousTransition`.
 * @param {string} zone a time zone
 * @param {Span} instant a time
 * @param {boolean} isNext whether to look after it, not before
 * @returns {Span | undefined} when its offset changes next, or did last
 */
const findChange = (zone, instant, isNext) => {
	if (isOffset(zone) || primaryOf(zone) === "UTC") return undefined;
	// Which are offsets by another name.
	if (runtime.isTextAt(zone, "Etc/", 0)) return undefined;
	const { days, time } = instant;
	const last =
		runtime.floor(runtime.now() / 1000) + YEARS_AHEAD * YEAR_IN_SECONDS;
	const whole = days * DAY_IN_SECONDS + runtime.floor(time / SECOND_LENGTH);
	// A change right at the time is not one before it.
	let from = isNext || time % SECOND_LENGTH > 0 ? whole : whole - 1;
	if (isNext && from < FIRST_CHANGE) from = FIRST_CHANGE;
	let offset = secondsAt(zone, from);
	const start = from;
	for (;;) {
		if (
			isNext
				? from > last && from - start > YEAR_IN_SECONDS
				: from < FIRST_CHANGE
		) {
			return undefined;
		}
		// Past the last known change, a year without one means there are no rules.
		if (!isNext && from > last && start - from > YEAR_IN_SECONDS) {
			from = last;
			offset = secondsAt(zone, from);
		}
		const step = from > FIRST_SHORT && from < LAST_SHORT ? SHORT_STEP : STEP;
		const to = isNext ? from + step : from - step;
		const other = secondsAt(zone, to);
		if (other !== offset) {
			let low = isNext ? from : to;
			let high = isNext ? to : from;
			const under = isNext ? offset : other;
			while (high - low > 1) {
				const middle = runtime.floor((low + high) / 2);
				if (secondsAt(zone, middle) === under) low = middle;
				else high = middle;
			}
			if (high > LAST_DAY * DAY_IN_SECONDS) return undefined;
			const day = runtime.floor(high / DAY_IN_SECONDS);
			return makeSpan(day, (high - day * DAY_IN_SECONDS) * SECOND_LENGTH);
		}
		from = to;
	}
};

/**
 * `GetStartOfDay`.
 * @param {string} zone a time zone
 * @param {IsoDate} date a date
 * @returns {Span} when it starts there
 */
const startOfDay = (zone, date) => {
	const local = { days: dayOfDate(date), time: 0 };
	const found = instantsAt(zone, local);
	if (found.length > 0) return found[0];
	return /** @type {Span} */ (
		findChange(zone, subtractSpans(local, ONE_DAY), true)
	);
};

module.exports = {
	COMPATIBLE,
	checkDateTime,
	checkLocal,
	chooseInstant,
	dateTimeAt,
	dateTimeOfSpan,
	findChange,
	instantFor,
	instantsAt,
	offsetAt,
	readOffset,
	spanOfDateTime,
	startOfDay,
	toZone,
	zoneOfName,
	zonedObjects
};
