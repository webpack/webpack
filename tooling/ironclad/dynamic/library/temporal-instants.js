/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `Temporal.Instant`.
 */

const { toBigInt } = require("./bigints");
const { defineMethods } = require("./define");
const { RangeError } = require("./errors");
const { TRUNCATE } = require("./rounding");
const {
	CLASS_INSTANT,
	checkNew,
	dataIn,
	defineClass,
	makeDifference,
	makeInstant,
	makeObject,
	makeZoned,
	spanOfParts,
	toAdded,
	toInstant
} = require("./temporal-objects");
const {
	DIGITS_AUTO,
	TIMES,
	checkOptions,
	checkWritten,
	differenceSettings,
	digitsOption,
	modeOption,
	precisionOf,
	roundSettings,
	unitOption
} = require("./temporal-options");
const { NO_DATE } = require("./temporal-rounding");
const {
	NANOSECOND,
	SECOND,
	addSpans,
	checkInstant,
	compareSpans,
	makeSpan,
	nanosecondsOf,
	roundSpan,
	spanOf,
	subtractSpans
} = require("./temporal-spans");
const { dateText, offsetText, timeText } = require("./temporal-texts");
const { dateTimeOfSpan, offsetAt, toZone } = require("./temporal-zones");

/** @import { Span } from "./temporal-spans.js" */

const DAY_IN_MILLISECONDS = 86400000;

/**
 * Rounds as if all times were after the first one.
 * @param {Span} instant a time
 * @param {number} unit a unit smaller than a day
 * @param {number} increment how many of it
 * @param {number} mode a rounding mode
 * @returns {Span} the time it rounds to
 */
const roundInstant = ({ days, time }, unit, increment, mode) => {
	const { days: more, time: rounded } = roundSpan(
		// The parity of days, which half of an even increment may need.
		{ days: ((days % 2) + 2) % 2, time },
		unit,
		increment,
		mode
	);
	return { days: days + more - (((days % 2) + 2) % 2), time: rounded };
};

/**
 * @param {Span} span a time
 * @param {string | undefined} zone the time zone it is written for, `undefined` for a `Z`
 * @param {number} digits how many digits seconds have after the point, or one of `DIGITS_*`
 * @returns {string} it as ISO 8601 writes it
 */
const instantText = (span, zone, digits) => {
	const offset = zone === undefined ? 0 : offsetAt(zone, span);
	const { date, time } = dateTimeOfSpan(
		makeSpan(span.days, span.time + offset)
	);
	const minutes = roundOffset(offset);
	return `${dateText(date)}T${timeText(time, digits)}${zone === undefined ? "Z" : offsetText(minutes)}`;
};

/**
 * @param {number} offset nanoseconds after UTC
 * @returns {number} it to the minute, a half one away from zero
 */
const roundOffset = (offset) => {
	const size = runtime.floor((offset < 0 ? -offset : offset) / 6e10 + 0.5);
	return size * (offset < 0 ? -6e10 : 6e10) + 0;
};

/**
 * @param {Span} instant a time
 * @returns {number} the milliseconds after 1970 started then
 */
const millisecondsOf = ({ days, time }) =>
	days * DAY_IN_MILLISECONDS + runtime.floor(time / 1e6);

/**
 * @param {number} milliseconds milliseconds after 1970 started, an integer
 * @returns {Span} the time
 */
const instantOfMilliseconds = (milliseconds) => {
	const days = runtime.floor(milliseconds / DAY_IN_MILLISECONDS);
	return checkInstant({
		days,
		time: (milliseconds - days * DAY_IN_MILLISECONDS) * 1e6
	});
};

/**
 * @param {unknown} instant `this` of `since` or `until`
 * @param {unknown} other what that is given
 * @param {unknown} options the options
 * @param {boolean} isSince which of the two it is
 * @returns {object} the `Duration`
 */
const differenceOf = (instant, other, options, isSince) => {
	const from = dataIn(instant, CLASS_INSTANT);
	const to = toInstant(other);
	const { largest, smallest, increment, mode } = differenceSettings(
		options,
		isSince,
		TIMES,
		() => false,
		NANOSECOND,
		SECOND
	);
	const span = roundSpan(subtractSpans(to, from), smallest, increment, mode);
	return makeDifference(NO_DATE, span, largest, isSince);
};

/**
 * @param {unknown} instant `this` of `add` or `subtract`
 * @param {unknown} duration what that is given
 * @param {boolean} isSubtracted whether it is the latter
 * @returns {object} the sum
 */
const addTo = (instant, duration, isSubtracted) => {
	const from = dataIn(instant, CLASS_INSTANT);
	const parts = toAdded(duration, isSubtracted);
	if (
		parts.years !== 0 ||
		parts.months !== 0 ||
		parts.weeks !== 0 ||
		parts.days !== 0
	) {
		throw new RangeError("An Instant is moved by hours and smaller units only");
	}
	return makeInstant(checkInstant(addSpans(from, spanOfParts(parts, false))));
};

const prototype = runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0);
runtime.INSTANT_PROTOTYPE(prototype);
const InstantClass = defineClass(
	CLASS_INSTANT,
	1,
	function (epochNanoseconds) {
		checkNew(new.target, CLASS_INSTANT);
		return makeObject(
			CLASS_INSTANT,
			checkInstant(spanOf(toBigInt(epochNanoseconds))),
			undefined,
			new.target
		);
	},
	prototype
);
defineMethods(InstantClass, {
	compare(one, two) {
		const first = toInstant(one);
		const order = compareSpans(first, toInstant(two));
		return order < 0 ? -1 : order > 0 ? 1 : 0;
	},
	from(item) {
		return makeInstant(toInstant(item));
	},
	fromEpochMilliseconds(epochMilliseconds) {
		const milliseconds = runtime.toNumber(epochMilliseconds);
		if (
			milliseconds - milliseconds !== 0 ||
			runtime.trunc(milliseconds) !== milliseconds
		) {
			throw new RangeError(`${milliseconds} is not an integer`);
		}
		return makeInstant(instantOfMilliseconds(milliseconds));
	},
	fromEpochNanoseconds(epochNanoseconds) {
		return makeInstant(checkInstant(spanOf(toBigInt(epochNanoseconds))));
	}
});
defineMethods(prototype, {
	add(temporalDurationLike) {
		return addTo(this, temporalDurationLike, false);
	},
	get epochMilliseconds() {
		return millisecondsOf(dataIn(this, CLASS_INSTANT));
	},
	get epochNanoseconds() {
		return nanosecondsOf(dataIn(this, CLASS_INSTANT));
	},
	equals(other) {
		const instant = dataIn(this, CLASS_INSTANT);
		return compareSpans(instant, toInstant(other)) === 0;
	},
	round(roundTo) {
		const instant = dataIn(this, CLASS_INSTANT);
		const { smallest, increment, mode } = roundSettings(roundTo, false, true);
		return makeInstant(
			checkInstant(roundInstant(instant, smallest, increment, mode))
		);
	},
	since(other, options = undefined) {
		return differenceOf(this, other, options, true);
	},
	subtract(temporalDurationLike) {
		return addTo(this, temporalDurationLike, true);
	},
	toJSON() {
		return instantText(dataIn(this, CLASS_INSTANT), undefined, DIGITS_AUTO);
	},
	toLocaleString() {
		return instantText(dataIn(this, CLASS_INSTANT), undefined, DIGITS_AUTO);
	},
	toString(options = undefined) {
		const instant = dataIn(this, CLASS_INSTANT);
		const given = checkOptions(options);
		const asked = digitsOption(given);
		const mode = modeOption(given, TRUNCATE);
		const smallest = unitOption(given, "smallestUnit");
		const timeZone = given === undefined ? undefined : given.timeZone;
		checkWritten(smallest);
		const zone = timeZone === undefined ? undefined : toZone(timeZone);
		const { unit, increment, digits } = precisionOf(smallest, asked);
		const rounded = checkInstant(roundInstant(instant, unit, increment, mode));
		return instantText(rounded, zone, digits);
	},
	toZonedDateTimeISO(timeZone) {
		const instant = dataIn(this, CLASS_INSTANT);
		return makeZoned(instant, toZone(timeZone), "iso8601");
	},
	until(other, options = undefined) {
		return differenceOf(this, other, options, false);
	}
});

module.exports = {
	InstantClass,

	instantOfMilliseconds,
	millisecondsOf,
	roundInstant,
	roundOffset
};
