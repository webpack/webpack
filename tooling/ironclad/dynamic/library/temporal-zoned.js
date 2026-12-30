/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `Temporal.ZonedDateTime`.
 */

const { toBigInt } = require("./bigints");
const { defineMethods } = require("./define");
const { RangeError, TypeError } = require("./errors");
const { TRUNCATE, roundsAway } = require("./rounding");
const {
	HAS_DATE,
	HAS_OFFSET,
	HAS_TIME,
	checkedDateOfDay,
	dayOfDate,
	fieldsOf,
	mergeFields,
	readFields
} = require("./temporal-calendars");
const {
	calendarNameOption,
	defineDateParts,
	toOrder
} = require("./temporal-dates");
const {
	millisecondsOf,
	roundInstant,
	roundOffset
} = require("./temporal-instants");
const {
	BY_BOTH,
	CLASS_ZONED,
	OFFSET_PREFER,
	addToZoned,
	calendarArgument,
	checkNew,
	checkPartial,
	checkSameCalendar,
	dataIn,
	dateTimeIn: dateTimeOf,
	dateTimeOfFields,
	defineClass,
	disambiguationOption,
	fillTime,
	interpret,
	isStrictOption,
	makeDifference,
	makeInstant,
	makeObject,
	makePlainDate,
	makePlainDateTime,
	makePlainTime,
	makeZoned,
	mixedOfParts,
	offsetOption,
	toAdded,
	toCalendar,
	toTime,
	toZoned
} = require("./temporal-objects");
const {
	DATES,
	DIGITS_AUTO,
	TIMES,
	checkOptions,
	checkWritten,
	chooseOption,
	differenceSettings,
	digitsOption,
	modeOption,
	optionsOf,
	precisionOf,
	roundSettings,
	unitOption
} = require("./temporal-options");
const { differenceOfZoned } = require("./temporal-rounding");
const {
	DAY,
	HOUR,
	NANOSECOND,
	addSpans,
	checkInstant,
	compareSpans,
	nanosecondsOf,
	spanOf,
	subtractSpans,
	totalOfSpan
} = require("./temporal-spans");
const {
	CALENDAR_AUTO,
	calendarText,
	dateText,
	offsetText,
	timeText
} = require("./temporal-texts");
const { defineTimeParts, roundDateTime } = require("./temporal-times");
const {
	COMPATIBLE,
	checkDateTime,
	dateTimeAt,
	findChange,
	instantFor,
	offsetAt,
	readOffset,
	startOfDay,
	toZone,
	zoneOfName
} = require("./temporal-zones");
const { primaryOf } = require("./zones");

/** @import { ZonedTime } from "./temporal-objects.js" */
/** @import { IsoDateTime } from "./temporal-zones.js" */

const ZONE_NEVER = 1;
const ZONE_CRITICAL = 2;

/**
 * @param {unknown} value `this` of a method
 * @returns {ZonedTime} its time, time zone and calendar
 */
const zonedIn = (value) => {
	const instant = dataIn(value, CLASS_ZONED);
	const { zone, calendar } = runtime.extraOf(value);
	return { instant, zone, calendar };
};

/**
 * @param {unknown} value `this` of a method
 * @returns {IsoDateTime} what clocks show in its time zone
 */
const dateTimeIn = (value) => {
	dataIn(value, CLASS_ZONED);
	return dateTimeOf(value);
};

/**
 * `TemporalZonedDateTimeToString`.
 * @param {ZonedTime} zoned the time
 * @param {number} digits how many digits seconds have after the point, or one of `DIGITS_*`
 * @param {number} showCalendar when to write the calendar
 * @param {number} showZone when to write the time zone
 * @param {boolean} showOffset whether to write the offset
 * @returns {string} it as RFC 9557 writes it
 */
const zonedText = (
	{ instant, zone, calendar },
	digits,
	showCalendar,
	showZone,
	showOffset
) => {
	const { date, time } = dateTimeAt(zone, instant);
	const offset = showOffset
		? offsetText(roundOffset(offsetAt(zone, instant)))
		: "";
	const name =
		showZone === ZONE_NEVER
			? ""
			: `[${showZone === ZONE_CRITICAL ? "!" : ""}${zone}]`;
	return `${dateText(date)}T${timeText(time, digits)}${offset}${name}${calendarText(calendar, showCalendar)}`;
};

/**
 * @param {unknown} value `this` of `add` or `subtract`
 * @param {unknown} duration what that is given
 * @param {unknown} options the options
 * @param {boolean} isSubtracted whether it is the latter
 * @returns {object} the sum
 */
const addTo = (value, duration, options, isSubtracted) => {
	const { instant, zone, calendar } = zonedIn(value);
	const parts = toAdded(duration, isSubtracted);
	const isStrict = isStrictOption(checkOptions(options));
	return makeZoned(
		addToZoned(instant, zone, mixedOfParts(parts), isStrict),
		zone,
		calendar
	);
};

/**
 * @param {unknown} value `this` of `since` or `until`
 * @param {unknown} other what that is given
 * @param {unknown} options the options
 * @param {boolean} isSince which of the two it is
 * @returns {object} the `Duration`
 */
const between = (value, other, options, isSince) => {
	const { instant, zone, calendar } = zonedIn(value);
	const second = toZoned(other);
	checkSameCalendar(calendar, second.calendar);
	const settings = differenceSettings(
		options,
		isSince,
		DATES | TIMES,
		() => false,
		NANOSECOND,
		HOUR
	);
	const { largest } = settings;
	if (largest <= DAY && primaryOf(zone) !== primaryOf(second.zone)) {
		throw new RangeError(`Days in ${zone} and ${second.zone} are not the same`);
	}
	const { date, span } = differenceOfZoned(
		instant,
		second.instant,
		zone,
		settings
	);
	return makeDifference(date, span, largest <= DAY ? HOUR : largest, isSince);
};

const prototype = runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0);
runtime.ZONED_DATE_TIME_PROTOTYPE(prototype);
const ZonedClass = defineClass(
	CLASS_ZONED,
	2,
	function (epochNanoseconds, timeZone, calendar = undefined) {
		checkNew(new.target, CLASS_ZONED);
		const instant = checkInstant(spanOf(toBigInt(epochNanoseconds)));
		if (typeof timeZone !== "string") {
			throw new TypeError("A time zone must be a string");
		}
		const zone = zoneOfName(timeZone);
		return makeObject(
			CLASS_ZONED,
			instant,
			{ zone, calendar: calendarArgument(calendar) },
			new.target
		);
	},
	prototype
);
defineMethods(ZonedClass, {
	compare(one, two) {
		const first = toZoned(one).instant;
		return toOrder(compareSpans(first, toZoned(two).instant));
	},
	from(item, options = undefined) {
		const { instant, zone, calendar } = toZoned(item, options);
		return makeZoned(instant, zone, calendar);
	}
});
defineMethods(prototype, {
	add(temporalDurationLike, options = undefined) {
		return addTo(this, temporalDurationLike, options, false);
	},
	get calendarId() {
		return zonedIn(this).calendar;
	},
	get epochMilliseconds() {
		return millisecondsOf(dataIn(this, CLASS_ZONED));
	},
	get epochNanoseconds() {
		return nanosecondsOf(dataIn(this, CLASS_ZONED));
	},
	equals(other) {
		const { instant, zone, calendar } = zonedIn(this);
		const second = toZoned(other);
		return (
			compareSpans(instant, second.instant) === 0 &&
			primaryOf(zone) === primaryOf(second.zone) &&
			calendar === second.calendar
		);
	},
	getTimeZoneTransition(directionParam) {
		const { instant, zone, calendar } = zonedIn(this);
		const direction = chooseOption(
			optionsOf(directionParam, "direction"),
			"direction",
			["next", "previous"],
			-1
		);
		if (direction === -1) throw new RangeError("direction is required");
		const found = findChange(zone, instant, direction === 0);
		return found === undefined ? null : makeZoned(found, zone, calendar);
	},
	get hoursInDay() {
		const { instant, zone } = zonedIn(this);
		const { date } = dateTimeAt(zone, instant);
		const start = startOfDay(zone, date);
		const end = startOfDay(zone, checkedDateOfDay(dayOfDate(date) + 1));
		return totalOfSpan(subtractSpans(end, start), HOUR);
	},
	get offset() {
		const { instant, zone } = zonedIn(this);
		return offsetText(offsetAt(zone, instant));
	},
	get offsetNanoseconds() {
		const { instant, zone } = zonedIn(this);
		return offsetAt(zone, instant);
	},
	round(roundTo) {
		const { instant, zone, calendar } = zonedIn(this);
		const { smallest, increment, mode } = roundSettings(roundTo, true, false);
		if (smallest === NANOSECOND && increment === 1) {
			return makeZoned(instant, zone, calendar);
		}
		const { date, time } = dateTimeAt(zone, instant);
		if (smallest === DAY) {
			const start = startOfDay(zone, date);
			const end = startOfDay(zone, checkedDateOfDay(dayOfDate(date) + 1));
			const past = subtractSpans(instant, start);
			const half = compareSpans(
				addSpans(past, past),
				subtractSpans(end, start)
			);
			const isAway =
				(past.days !== 0 || past.time !== 0) &&
				roundsAway(mode, false, half, false);
			return makeZoned(isAway ? end : start, zone, calendar);
		}
		const rounded = checkDateTime(
			roundDateTime({ date, time }, smallest, increment, mode)
		);
		return makeZoned(
			interpret(
				rounded.date,
				rounded.time,
				BY_BOTH,
				offsetAt(zone, instant),
				zone,
				COMPATIBLE,
				OFFSET_PREFER,
				true
			),
			zone,
			calendar
		);
	},
	since(other, options = undefined) {
		return between(this, other, options, true);
	},
	startOfDay() {
		const { instant, zone, calendar } = zonedIn(this);
		const { date } = dateTimeAt(zone, instant);
		return makeZoned(startOfDay(zone, date), zone, calendar);
	},
	subtract(temporalDurationLike, options = undefined) {
		return addTo(this, temporalDurationLike, options, true);
	},
	get timeZoneId() {
		return zonedIn(this).zone;
	},
	toInstant() {
		return makeInstant(dataIn(this, CLASS_ZONED));
	},
	toJSON() {
		return zonedText(zonedIn(this), DIGITS_AUTO, CALENDAR_AUTO, 0, true);
	},
	toLocaleString() {
		return zonedText(zonedIn(this), DIGITS_AUTO, CALENDAR_AUTO, 0, true);
	},
	toPlainDate() {
		const { date } = dateTimeIn(this);
		return makePlainDate(date, zonedIn(this).calendar);
	},
	toPlainDateTime() {
		const dateTime = dateTimeIn(this);
		return makePlainDateTime(dateTime, zonedIn(this).calendar);
	},
	toPlainTime() {
		return makePlainTime(dateTimeIn(this).time);
	},
	toString(options = undefined) {
		const { instant, zone, calendar } = zonedIn(this);
		const given = checkOptions(options);
		const showCalendar = calendarNameOption(given);
		const asked = digitsOption(given);
		const showOffset =
			chooseOption(given, "offset", ["auto", "never"], 0) === 0;
		const mode = modeOption(given, TRUNCATE);
		const smallest = unitOption(given, "smallestUnit");
		const showZone = chooseOption(
			given,
			"timeZoneName",
			["auto", "never", "critical"],
			0
		);
		const { unit, increment, digits } = precisionOf(
			checkWritten(smallest),
			asked
		);
		return zonedText(
			{
				instant: checkInstant(roundInstant(instant, unit, increment, mode)),
				zone,
				calendar
			},
			digits,
			showCalendar,
			showZone,
			showOffset
		);
	},
	until(other, options = undefined) {
		return between(this, other, options, false);
	},
	with(temporalZonedDateTimeLike, options = undefined) {
		const { instant, zone, calendar } = zonedIn(this);
		checkPartial(temporalZonedDateTimeLike);
		const { date, time } = dateTimeAt(zone, instant);
		const fields = fillTime(fieldsOf(calendar, date, HAS_DATE), time);
		fields.offset = offsetText(offsetAt(zone, instant));
		mergeFields(
			fields,
			readFields(
				calendar,
				temporalZonedDateTimeLike,
				HAS_DATE | HAS_TIME | HAS_OFFSET,
				true
			)
		);
		const given = checkOptions(options);
		const way = disambiguationOption(given);
		const option = offsetOption(given, OFFSET_PREFER);
		const changed = dateTimeOfFields(calendar, fields, isStrictOption(given));
		return makeZoned(
			interpret(
				changed.date,
				changed.time,
				BY_BOTH,
				readOffset(fields.offset),
				zone,
				way,
				option,
				true
			),
			zone,
			calendar
		);
	},
	withCalendar(calendarLike) {
		const { instant, zone } = zonedIn(this);
		return makeZoned(instant, zone, toCalendar(calendarLike));
	},
	withPlainTime(plainTimeLike = undefined) {
		const { instant, zone, calendar } = zonedIn(this);
		const { date } = dateTimeAt(zone, instant);
		return makeZoned(
			plainTimeLike === undefined
				? startOfDay(zone, date)
				: instantFor(
						zone,
						checkDateTime({ date, time: toTime(plainTimeLike) }),
						COMPATIBLE
					),
			zone,
			calendar
		);
	},
	withTimeZone(timeZoneLike) {
		const { instant, calendar } = zonedIn(this);
		return makeZoned(instant, toZone(timeZoneLike), calendar);
	}
});
defineDateParts(prototype, (value) => dateTimeIn(value).date);
defineTimeParts(prototype, (value) => dateTimeIn(value).time);

module.exports = { ZonedClass };
