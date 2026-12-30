/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `Temporal.PlainTime` and `PlainDateTime`.
 */

const { defineMethods } = require("./define");
const { TRUNCATE } = require("./rounding");
const {
	HAS_DATE,
	HAS_TIME,
	addToDate,
	compareDates,
	fieldsOf,
	mergeFields,
	readFields
} = require("./temporal-calendars");
const {
	calendarNameOption,
	checkRight,
	defineDateParts,
	toOrder
} = require("./temporal-dates");
const {
	CLASS_DATE_TIME,
	CLASS_TIME,
	TIME_FIELDS,
	calendarArgument,
	checkNew,
	checkPartial,
	checkSameCalendar,
	dataIn,
	dateTimeOfFields,
	defineClass,
	disambiguationOption,
	fillTime,
	isStrictOption,
	makeDifference,
	makeObject,
	makePlainDate,
	makePlainDateTime,
	makePlainTime,
	makeZoned,
	partOfTime,
	spanOfParts,
	timeOfFields,
	toAdded,
	toCalendar,
	toDateTime,
	toTime,
	toTimeOrMidnight
} = require("./temporal-objects");
const {
	DATES,
	DIGITS_AUTO,
	TIMES,
	checkOptions,
	checkWritten,
	differenceSettings,
	digitsOption,
	modeOption,
	precisionOf,
	roundSettings,
	toFinite,
	unitOption
} = require("./temporal-options");
const {
	NO_DATE,
	differenceOfDateTimes,
	newDate
} = require("./temporal-rounding");
const {
	DAY,
	HOUR,
	NANOSECOND,
	addSpans,
	makeSpan,
	roundSpan
} = require("./temporal-spans");
const {
	CALENDAR_AUTO,
	calendarText,
	dateText,
	timeText
} = require("./temporal-texts");
const { checkDateTime, instantFor, toZone } = require("./temporal-zones");

/** @import { Precision } from "./temporal-options.js" */
/** @import { IsoDateTime } from "./temporal-zones.js" */

/**
 * Defines the getters of a time's parts.
 * @param {object} prototype what gets them
 * @param {(value: unknown) => number} timeIn gives the nanoseconds of the day of `this`
 * @returns {void}
 */
const defineTimeParts = (prototype, timeIn) => {
	for (let i = 0; i < TIME_FIELDS.length; i++) {
		defineMethods(prototype, {
			get [TIME_FIELDS[i]]() {
				return partOfTime(timeIn(this), i);
			}
		});
	}
};

/**
 * Reads the parts of a time a constructor is given.
 * @param {unknown[]} args the constructor's arguments
 * @param {number} from the place of the hour among them
 * @returns {() => number} what gives the nanoseconds of the day, once known to be a time
 */
const timeOfArguments = (args, from) => {
	const fields = {
		hour: 0,
		minute: 0,
		second: 0,
		millisecond: 0,
		microsecond: 0,
		nanosecond: 0
	};
	for (let i = 0; i < TIME_FIELDS.length; i++) {
		const value = from + i < args.length ? args[from + i] : undefined;
		if (value !== undefined) fields[TIME_FIELDS[i]] = toFinite(value);
	}
	return () => timeOfFields(fields, true);
};

/**
 * What the options of a time's `toString` say, but the first and last ones.
 * @typedef {object} TextOptions
 * @property {number} mode a rounding mode
 * @property {number | undefined} smallest the smallest unit, not checked yet
 * @property {number} asked how many digits seconds have after the point
 */

/**
 * @param {object | undefined} options the options
 * @returns {Precision & { mode: number }} how to round and write a time
 */
const textOptions = (options) => {
	const asked = digitsOption(options);
	const mode = modeOption(options, TRUNCATE);
	const smallest = checkWritten(unitOption(options, "smallestUnit"));
	const { unit, increment, digits } = precisionOf(smallest, asked);
	return { unit, increment, digits, mode };
};

// The time

/**
 * @param {unknown} value `this` of a method
 * @returns {number} its nanoseconds of the day
 */
const timeIn = (value) => dataIn(value, CLASS_TIME);

/**
 * @param {unknown} value `this` of `add` or `subtract`
 * @param {unknown} duration what that is given
 * @param {boolean} isSubtracted whether it is the latter
 * @returns {object} the sum, of whatever day
 */
const addToTime = (value, duration, isSubtracted) => {
	const time = timeIn(value);
	const { time: more } = spanOfParts(toAdded(duration, isSubtracted), false);
	return makePlainTime(makeSpan(0, time + more).time);
};

/**
 * @param {unknown} value `this` of `since` or `until`
 * @param {unknown} other what that is given
 * @param {unknown} options the options
 * @param {boolean} isSince which of the two it is
 * @returns {object} the `Duration`
 */
const timeBetween = (value, other, options, isSince) => {
	const from = timeIn(value);
	const to = toTime(other);
	const { largest, smallest, increment, mode } = differenceSettings(
		options,
		isSince,
		TIMES,
		() => false,
		NANOSECOND,
		HOUR
	);
	return makeDifference(
		NO_DATE,
		roundSpan(makeSpan(0, to - from), smallest, increment, mode),
		largest,
		isSince
	);
};

const timePrototype = runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0);
runtime.PLAIN_TIME_PROTOTYPE(timePrototype);
const TimeClass = defineClass(
	CLASS_TIME,
	0,
	function () {
		checkNew(new.target, CLASS_TIME);
		const time = timeOfArguments(runtime.argumentList(0), 0)();
		return makeObject(CLASS_TIME, time, undefined, new.target);
	},
	timePrototype
);
defineMethods(TimeClass, {
	compare(one, two) {
		const first = toTime(one);
		return toOrder(first - toTime(two));
	},
	from(item, options = undefined) {
		return makePlainTime(toTime(item, options));
	}
});
defineMethods(timePrototype, {
	add(temporalDurationLike) {
		return addToTime(this, temporalDurationLike, false);
	},
	equals(other) {
		const time = timeIn(this);
		return time === toTime(other);
	},
	round(roundTo) {
		const time = timeIn(this);
		const { smallest, increment, mode } = roundSettings(roundTo, false, false);
		return makePlainTime(
			roundSpan(makeSpan(0, time), smallest, increment, mode).time
		);
	},
	since(other, options = undefined) {
		return timeBetween(this, other, options, true);
	},
	subtract(temporalDurationLike) {
		return addToTime(this, temporalDurationLike, true);
	},
	toJSON() {
		return timeText(timeIn(this), DIGITS_AUTO);
	},
	toLocaleString() {
		return timeText(timeIn(this), DIGITS_AUTO);
	},
	toString(options = undefined) {
		const time = timeIn(this);
		const { unit, increment, digits, mode } = textOptions(
			checkOptions(options)
		);
		return timeText(
			roundSpan(makeSpan(0, time), unit, increment, mode).time,
			digits
		);
	},
	until(other, options = undefined) {
		return timeBetween(this, other, options, false);
	},
	with(temporalTimeLike, options = undefined) {
		const time = timeIn(this);
		const changes = readFields(
			"iso8601",
			checkPartial(temporalTimeLike),
			HAS_TIME,
			true
		);
		const isStrict = isStrictOption(checkOptions(options));
		return makePlainTime(timeOfFields(fillTime(changes, time), isStrict));
	}
});
defineTimeParts(timePrototype, timeIn);

// The date and time

/**
 * @param {unknown} value `this` of a method
 * @returns {IsoDateTime} its date and time
 */
const dateTimeIn = (value) => dataIn(value, CLASS_DATE_TIME);

/**
 * @param {IsoDateTime} dateTime a date and time
 * @param {string} calendar its calendar
 * @param {number} digits how many digits seconds have after the point, or one of `DIGITS_*`
 * @param {number} show when to write the calendar
 * @returns {string} it as ISO 8601 writes it
 */
const dateTimeText = ({ date, time }, calendar, digits, show) =>
	`${dateText(date)}T${timeText(time, digits)}${calendarText(calendar, show)}`;

/**
 * `RoundISODateTime`.
 * @param {IsoDateTime} dateTime a date and time
 * @param {number} unit a unit, a day or smaller
 * @param {number} increment how many of it
 * @param {number} mode a rounding mode
 * @returns {IsoDateTime} the closest one
 */
const roundDateTime = ({ date, time }, unit, increment, mode) => {
	const { days, time: rounded } = roundSpan(
		makeSpan(0, time),
		unit,
		increment,
		mode
	);
	return {
		date: days === 0 ? date : addToDate(date, newDate(0, 0, 0, days), false),
		time: rounded
	};
};

/**
 * @param {unknown} value `this` of `add` or `subtract`
 * @param {unknown} duration what that is given
 * @param {unknown} options the options
 * @param {boolean} isSubtracted whether it is the latter
 * @returns {object} the sum
 */
const addToDateTime = (value, duration, options, isSubtracted) => {
	const { date, time } = dateTimeIn(value);
	const parts = toAdded(duration, isSubtracted);
	const isStrict = isStrictOption(checkOptions(options));
	const span = addSpans(makeSpan(0, time), spanOfParts(parts, true));
	const { years, months, weeks } = parts;
	return makePlainDateTime(
		checkDateTime({
			date: addToDate(date, newDate(years, months, weeks, span.days), isStrict),
			time: span.time
		}),
		runtime.extraOf(value)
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
	const dateTime = dateTimeIn(value);
	const { data, calendar } = toDateTime(other);
	checkSameCalendar(runtime.extraOf(value), calendar);
	const settings = differenceSettings(
		options,
		isSince,
		DATES | TIMES,
		() => false,
		NANOSECOND,
		DAY
	);
	const { date, span } = differenceOfDateTimes(dateTime, data, settings);
	return makeDifference(date, span, settings.largest, isSince);
};

const dateTimePrototype = runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0);
runtime.PLAIN_DATE_TIME_PROTOTYPE(dateTimePrototype);
const DateTimeClass = defineClass(
	CLASS_DATE_TIME,
	3,
	function (isoYear, isoMonth, isoDay) {
		checkNew(new.target, CLASS_DATE_TIME);
		const year = toFinite(isoYear);
		const month = toFinite(isoMonth);
		const day = toFinite(isoDay);
		const args = runtime.argumentList(0);
		const time = timeOfArguments(args, 3);
		const calendar = calendarArgument(args.length > 9 ? args[9] : undefined);
		const dateTime = { date: checkRight({ year, month, day }), time: time() };
		return makeObject(
			CLASS_DATE_TIME,
			checkDateTime(dateTime),
			calendar,
			new.target
		);
	},
	dateTimePrototype
);
defineMethods(DateTimeClass, {
	compare(one, two) {
		const first = toDateTime(one).data;
		const second = toDateTime(two).data;
		return toOrder(
			compareDates(first.date, second.date) || first.time - second.time
		);
	},
	from(item, options = undefined) {
		const { data, calendar } = toDateTime(item, options);
		return makePlainDateTime(data, calendar);
	}
});
defineMethods(dateTimePrototype, {
	add(temporalDurationLike, options = undefined) {
		return addToDateTime(this, temporalDurationLike, options, false);
	},
	get calendarId() {
		dateTimeIn(this);
		return runtime.extraOf(this);
	},
	equals(other) {
		const { date, time } = dateTimeIn(this);
		const { data, calendar } = toDateTime(other);
		return (
			compareDates(date, data.date) === 0 &&
			time === data.time &&
			calendar === runtime.extraOf(this)
		);
	},
	round(roundTo) {
		const dateTime = dateTimeIn(this);
		const { smallest, increment, mode } = roundSettings(roundTo, true, false);
		return makePlainDateTime(
			checkDateTime(roundDateTime(dateTime, smallest, increment, mode)),
			runtime.extraOf(this)
		);
	},
	since(other, options = undefined) {
		return between(this, other, options, true);
	},
	subtract(temporalDurationLike, options = undefined) {
		return addToDateTime(this, temporalDurationLike, options, true);
	},
	toJSON() {
		const dateTime = dateTimeIn(this);
		return dateTimeText(
			dateTime,
			runtime.extraOf(this),
			DIGITS_AUTO,
			CALENDAR_AUTO
		);
	},
	toLocaleString() {
		const dateTime = dateTimeIn(this);
		return dateTimeText(
			dateTime,
			runtime.extraOf(this),
			DIGITS_AUTO,
			CALENDAR_AUTO
		);
	},
	toPlainDate() {
		return makePlainDate(dateTimeIn(this).date, runtime.extraOf(this));
	},
	toPlainTime() {
		return makePlainTime(dateTimeIn(this).time);
	},
	toString(options = undefined) {
		const dateTime = dateTimeIn(this);
		const given = checkOptions(options);
		const show = calendarNameOption(given);
		const { unit, increment, digits, mode } = textOptions(given);
		const rounded = checkDateTime(
			roundDateTime(dateTime, unit, increment, mode)
		);
		return dateTimeText(rounded, runtime.extraOf(this), digits, show);
	},
	toZonedDateTime(temporalTimeZoneLike, options = undefined) {
		const dateTime = dateTimeIn(this);
		const zone = toZone(temporalTimeZoneLike);
		const way = disambiguationOption(checkOptions(options));
		return makeZoned(
			instantFor(zone, dateTime, way),
			zone,
			runtime.extraOf(this)
		);
	},
	until(other, options = undefined) {
		return between(this, other, options, false);
	},
	with(temporalDateTimeLike, options = undefined) {
		const { date, time } = dateTimeIn(this);
		const calendar = runtime.extraOf(this);
		const changes = readFields(
			calendar,
			checkPartial(temporalDateTimeLike),
			HAS_DATE | HAS_TIME,
			true
		);
		const fields = mergeFields(
			fillTime(fieldsOf(calendar, date, HAS_DATE), time),
			changes
		);
		const isStrict = isStrictOption(checkOptions(options));
		return makePlainDateTime(
			checkDateTime(dateTimeOfFields(calendar, fields, isStrict)),
			calendar
		);
	},
	withCalendar(calendarLike) {
		const dateTime = dateTimeIn(this);
		return makePlainDateTime(dateTime, toCalendar(calendarLike));
	},
	withPlainTime(plainTimeLike = undefined) {
		const { date } = dateTimeIn(this);
		const time = toTimeOrMidnight(plainTimeLike);
		return makePlainDateTime(
			checkDateTime({ date, time }),
			runtime.extraOf(this)
		);
	}
});
defineDateParts(dateTimePrototype, (value) => dateTimeIn(value).date);
defineTimeParts(dateTimePrototype, (value) => dateTimeIn(value).time);

module.exports = {
	DateTimeClass,
	TimeClass,
	defineTimeParts,
	roundDateTime
};
