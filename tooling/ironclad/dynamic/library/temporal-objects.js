/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * The objects of `Temporal`: how each class keeps what it is, and how a value a
 * method is given is made one.
 */

const {
	CONFIGURABLE,
	defineMethods,
	defineValue,
	makeConstructor
} = require("./define");
const { RangeError, TypeError, showPlain } = require("./errors");
const {
	HAS_DATE,
	HAS_MONTH,
	HAS_OFFSET,
	HAS_TIME,
	HAS_YEAR,
	HAS_ZONE,
	addToDate,
	canonicalizeCalendar,
	checkDate,
	checkMonth,
	dayOfDate,
	readFields,
	resolveDate,
	resolveMonthDay
} = require("./temporal-calendars");
const { checkOptions, chooseOption } = require("./temporal-options");
const {
	DAY,
	DAY_LENGTH,
	HOUR,
	LENGTHS,
	MICROSECOND,
	MILLISECOND,
	MINUTE,
	NANOSECOND,
	NO_TIME,
	SECOND,
	addSpans,
	checkInstant,
	isSpanAllowed,
	makeSpan,
	negateSpan,
	signOfSpan,
	spanOfUnits,
	wholeOfSpan
} = require("./temporal-spans");
const {
	IS_INSTANT,
	IS_MONTH_DAY,
	IS_PLAIN,
	IS_TIME,
	IS_YEAR_MONTH,
	IS_ZONED,
	calendarOfText,
	parseDuration,
	parseOffset,
	requireText
} = require("./temporal-texts");
const {
	COMPATIBLE,
	checkDateTime,
	checkLocal,
	chooseInstant,
	dateTimeAt,
	instantFor,
	instantsAt,
	readOffset,
	spanOfDateTime,
	startOfDay,
	zoneOfName,
	zonedObjects
} = require("./temporal-zones");

/** @import { DateDuration, DateFields, IsoDate } from "./temporal-calendars.js" */
/** @import { MixedDuration } from "./temporal-rounding.js" */
/** @import { Span } from "./temporal-spans.js" */
/** @import { DurationParts } from "./temporal-texts.js" */
/** @import { IsoDateTime } from "./temporal-zones.js" */

// The classes, in the order of their prototypes among the intrinsics.
const CLASS_INSTANT = 130;
const CLASS_DATE = 131;
const CLASS_TIME = 132;
const CLASS_DATE_TIME = 133;
const CLASS_YEAR_MONTH = 134;
const CLASS_MONTH_DAY = 135;
const CLASS_ZONED = 136;
const CLASS_DURATION = 137;
const PROTOTYPES = 220;
// One text, not one for each, so that none asks for the class it names.
const NAMES =
	"Instant PlainDate PlainTime PlainDateTime PlainYearMonth PlainMonthDay ZonedDateTime Duration";

/**
 * @param {number} type one of `CLASS_*`
 * @returns {string} the class's name
 */
const nameOfClass = (type) =>
	`Temporal.${runtime.splitText(NAMES, " ", 8)[type - CLASS_INSTANT]}`;

/**
 * Defines a class of `Temporal`.
 * @param {number} type one of `CLASS_*`
 * @param {number} length how many arguments its constructor needs
 * @param {Function} constructor its constructor, once known to be called with `new`
 * @param {object} prototype the prototype of its objects
 * @returns {Function} it
 */
const defineClass = (type, length, constructor, prototype) => {
	const name = runtime.splitText(NAMES, " ", 8)[type - CLASS_INSTANT];
	makeConstructor(name, length, constructor, prototype);
	defineMethods(prototype, {
		valueOf() {
			throw new TypeError(
				`A ${nameOfClass(type)} is compared by its compare or equals, not by operators`
			);
		}
	});
	defineValue(
		prototype,
		runtime.SYMBOL_TO_STRING_TAG(),
		nameOfClass(type),
		CONFIGURABLE
	);
	return constructor;
};

/**
 * @param {object} made a new object
 * @param {unknown} data what it is
 * @param {unknown=} extra its calendar, with the time zone of a `ZonedDateTime`
 * @returns {object} the object
 */
const fillObject = (made, data, extra = undefined) => {
	runtime.setData(made, data);
	runtime.setExtra(made, extra);
	return made;
};

/**
 * @param {number} type one of `CLASS_*`
 * @param {unknown} data what the object is
 * @param {unknown} extra its calendar, with the time zone of a `ZonedDateTime`
 * @param {Function} target what `new` was used with
 * @returns {object} an object of that class
 */
const makeObject = (type, data, extra, target) =>
	fillObject(runtime.createFrom(target, type + PROTOTYPES, type), data, extra);

// Each names its prototype, so that a program has the classes it makes objects of.

/**
 * @param {Span} span since 1970 started
 * @returns {object} an `Instant`
 */
const makeInstant = (span) =>
	fillObject(
		runtime.newObject(runtime.INSTANT_PROTOTYPE(), CLASS_INSTANT),
		span
	);

/**
 * @param {IsoDate} date its date
 * @param {string} calendar its calendar
 * @returns {object} a `PlainDate`
 */
const makePlainDate = (date, calendar) =>
	fillObject(
		runtime.newObject(runtime.PLAIN_DATE_PROTOTYPE(), CLASS_DATE),
		date,
		calendar
	);

/**
 * @param {number} time the nanoseconds of its day
 * @returns {object} a `PlainTime`
 */
const makePlainTime = (time) =>
	fillObject(
		runtime.newObject(runtime.PLAIN_TIME_PROTOTYPE(), CLASS_TIME),
		time
	);

/**
 * @param {IsoDateTime} dateTime its date and time
 * @param {string} calendar its calendar
 * @returns {object} a `PlainDateTime`
 */
const makePlainDateTime = (dateTime, calendar) =>
	fillObject(
		runtime.newObject(runtime.PLAIN_DATE_TIME_PROTOTYPE(), CLASS_DATE_TIME),
		dateTime,
		calendar
	);

/**
 * @param {IsoDate} date its date
 * @param {string} calendar its calendar
 * @returns {object} a `PlainYearMonth`
 */
const makePlainYearMonth = (date, calendar) =>
	fillObject(
		runtime.newObject(runtime.PLAIN_YEAR_MONTH_PROTOTYPE(), CLASS_YEAR_MONTH),
		date,
		calendar
	);

/**
 * @param {IsoDate} date its date
 * @param {string} calendar its calendar
 * @returns {object} a `PlainMonthDay`
 */
const makePlainMonthDay = (date, calendar) =>
	fillObject(
		runtime.newObject(runtime.PLAIN_MONTH_DAY_PROTOTYPE(), CLASS_MONTH_DAY),
		date,
		calendar
	);

/**
 * @param {DurationParts} parts its units
 * @returns {object} a `Duration`
 */
const makeDuration = (parts) =>
	fillObject(
		runtime.newObject(runtime.DURATION_PROTOTYPE(), CLASS_DURATION),
		parts
	);

/**
 * @param {Span} instant since 1970 started
 * @param {string} zone its time zone
 * @param {string} calendar its calendar
 * @returns {object} a `ZonedDateTime`
 */
const makeZoned = (instant, zone, calendar) =>
	fillObject(
		runtime.newObject(runtime.ZONED_DATE_TIME_PROTOTYPE(), CLASS_ZONED),
		instant,
		{ zone, calendar }
	);

/**
 * @param {unknown} value `this` of a method
 * @param {number} type one of `CLASS_*`
 * @returns {unknown} what it is
 */
const dataIn = (value, type) => {
	if (runtime.classOf(value) !== type) {
		throw new TypeError(`${showPlain(value)} is not a ${nameOfClass(type)}`);
	}
	return runtime.dataOf(value);
};

/**
 * @param {Function | undefined} target `new.target` of a constructor
 * @param {number} type one of `CLASS_*`
 * @returns {void}
 */
const checkNew = (target, type) => {
	if (target === undefined) {
		throw new TypeError(
			`Class constructor ${nameOfClass(type)} cannot be invoked without 'new'`
		);
	}
};

zonedObjects.zoneOf = (value) =>
	runtime.classOf(value) === CLASS_ZONED
		? runtime.extraOf(value).zone
		: undefined;

// Options

/**
 * `GetTemporalOverflowOption`.
 * @param {object | undefined} options the options
 * @returns {boolean} whether to refuse what is not a date or time
 */
const isStrictOption = (options) =>
	chooseOption(options, "overflow", ["constrain", "reject"], 0) === 1;

/**
 * @param {object | undefined} options the options
 * @returns {number} which time to take when clocks show one not just once
 */
const disambiguationOption = (options) =>
	chooseOption(
		options,
		"disambiguation",
		["compatible", "earlier", "later", "reject"],
		COMPATIBLE
	);

const OFFSET_PREFER = 0;
const OFFSET_USE = 1;
const OFFSET_IGNORE = 2;
const OFFSET_REJECT = 3;

/**
 * @param {object | undefined} options the options
 * @param {number} fallback what it is by default
 * @returns {number} what to do with an offset the time zone does not have then
 */
const offsetOption = (options, fallback) =>
	chooseOption(
		options,
		"offset",
		["prefer", "use", "ignore", "reject"],
		fallback
	);

// Calendars

/**
 * @param {unknown} value an object
 * @returns {string | undefined} its calendar, when it is one of `Temporal` that has one
 */
const calendarIn = (value) => {
	const type = runtime.classOf(value);
	if (type === CLASS_ZONED) return runtime.extraOf(value).calendar;
	return type === CLASS_DATE ||
		type === CLASS_DATE_TIME ||
		type === CLASS_YEAR_MONTH ||
		type === CLASS_MONTH_DAY
		? runtime.extraOf(value)
		: undefined;
};

/**
 * `ToTemporalCalendarIdentifier`.
 * @param {unknown} value what names a calendar, or has one
 * @returns {string} its identifier
 */
const toCalendar = (value) => {
	const own = calendarIn(value);
	if (own !== undefined) return own;
	if (typeof value !== "string") {
		throw new TypeError(`A calendar must be a string, not ${showPlain(value)}`);
	}
	return calendarOfText(value);
};

/**
 * `GetTemporalCalendarIdentifierWithISODefault`.
 * @param {object} object what may have a calendar
 * @returns {string} its identifier
 */
const calendarOf = (object) => {
	const own = calendarIn(object);
	if (own !== undefined) return own;
	const { calendar } = object;
	return calendar === undefined ? "iso8601" : toCalendar(calendar);
};

/**
 * @param {unknown} value the calendar a constructor is given
 * @returns {string} its identifier
 */
const calendarArgument = (value) => {
	if (value === undefined) return "iso8601";
	if (typeof value !== "string") {
		throw new TypeError(`A calendar must be a string, not ${showPlain(value)}`);
	}
	return canonicalizeCalendar(value);
};

/**
 * @param {string} first a calendar
 * @param {string} second another
 * @returns {void}
 */
const checkSameCalendar = (first, second) => {
	if (first !== second) {
		throw new RangeError(`Calendars ${first} and ${second} do not match`);
	}
};

/**
 * @param {string | undefined} name a calendar a text named
 * @returns {string} its identifier
 */
const namedCalendar = (name) =>
	name === undefined ? "iso8601" : canonicalizeCalendar(name);

/**
 * `IsPartialTemporalObject`.
 * @param {unknown} value what `with` is given
 * @returns {object} it, once known to be neither a calendar's nor a time zone's
 */
const checkPartial = (value) => {
	if (
		!runtime.isObject(value) ||
		calendarIn(value) !== undefined ||
		runtime.classOf(value) === CLASS_TIME ||
		value.calendar !== undefined ||
		value.timeZone !== undefined
	) {
		throw new TypeError(
			"The properties to change must be in an object without calendar and timeZone"
		);
	}
	return value;
};

/**
 * @param {unknown} value a value that is no object
 * @param {number} type the class wanted, one of `CLASS_*`
 * @returns {string} it, once known to be a string
 */
const checkText = (value, type) => {
	if (typeof value !== "string") {
		throw new TypeError(
			`Cannot convert ${showPlain(value)} to a ${nameOfClass(type)}`
		);
	}
	return value;
};

// Times

const TIME_FIELDS = [
	"hour",
	"minute",
	"second",
	"millisecond",
	"microsecond",
	"nanosecond"
];
const TIME_LIMITS = [23, 59, 59, 999, 999, 999];

/**
 * `RegulateTime`.
 * @param {DateFields} fields the parts of a time, each without a fraction
 * @param {boolean} isStrict whether to refuse what is not a time, instead of taking the closest one
 * @returns {number} the nanoseconds of the day
 */
const timeOfFields = (fields, isStrict) => {
	let time = 0;
	for (let i = 0; i < TIME_FIELDS.length; i++) {
		const given = fields[TIME_FIELDS[i]];
		const limit = TIME_LIMITS[i];
		const part = given < 0 ? 0 : given > limit ? limit : given;
		if (isStrict && part !== given) throw new RangeError("Not a valid time");
		time += part * LENGTHS[HOUR + i];
	}
	return time;
};

/**
 * @param {number} time the nanoseconds of a day
 * @param {number} i the place of a part among `TIME_FIELDS`
 * @returns {number} the part
 */
const partOfTime = (time, i) =>
	runtime.floor(time / LENGTHS[HOUR + i]) % (TIME_LIMITS[i] + 1);

/**
 * @param {DateFields} fields where they go, unless already there
 * @param {number} time the nanoseconds of a day
 * @returns {DateFields} the fields
 */
const fillTime = (fields, time) => {
	for (let i = 0; i < TIME_FIELDS.length; i++) {
		const name = TIME_FIELDS[i];
		if (fields[name] === undefined) fields[name] = partOfTime(time, i);
	}
	return fields;
};

/**
 * `ToTemporalTime`.
 * @param {unknown} value what is a time, or says one
 * @param {unknown=} given the options
 * @returns {number} the nanoseconds of the day
 */
const toTime = (value, given = undefined) => {
	if (!runtime.isObject(value)) {
		const parsed = requireText(checkText(value, CLASS_TIME), IS_TIME);
		isStrictOption(checkOptions(given));
		return /** @type {number} */ (parsed.time);
	}
	const type = runtime.classOf(value);
	const own =
		type === CLASS_TIME
			? runtime.dataOf(value)
			: type === CLASS_DATE_TIME
				? runtime.dataOf(value).time
				: type === CLASS_ZONED
					? dateTimeIn(value).time
					: undefined;
	if (own !== undefined) {
		isStrictOption(checkOptions(given));
		return own;
	}
	const fields = readFields("iso8601", value, HAS_TIME, true);
	return timeOfFields(fillTime(fields, 0), isStrictOption(checkOptions(given)));
};

/**
 * `ToTimeRecordOrMidnight`.
 * @param {unknown} value a time, or nothing for midnight
 * @returns {number} the nanoseconds of the day
 */
const toTimeOrMidnight = (value) => (value === undefined ? 0 : toTime(value));

// Dates

/**
 * @param {object} value a `ZonedDateTime`
 * @returns {IsoDateTime} what clocks show in its time zone
 */
const dateTimeIn = (value) =>
	dateTimeAt(runtime.extraOf(value).zone, runtime.dataOf(value));

/**
 * A date, a time or both with their calendar.
 * @template T
 * @typedef {object} WithCalendar
 * @property {T} data the date, or date and time
 * @property {string} calendar the calendar
 */

/**
 * `ToTemporalDate`.
 * @param {unknown} value what is a date, or says one
 * @param {unknown=} given the options
 * @returns {WithCalendar<IsoDate>} the date
 */
const toDate = (value, given = undefined) => {
	if (!runtime.isObject(value)) {
		const parsed = requireText(checkText(value, CLASS_DATE), IS_PLAIN);
		const calendar = namedCalendar(parsed.calendar);
		isStrictOption(checkOptions(given));
		return { data: checkDate(parsed.date), calendar };
	}
	const type = runtime.classOf(value);
	const own =
		type === CLASS_DATE
			? runtime.dataOf(value)
			: type === CLASS_DATE_TIME
				? runtime.dataOf(value).date
				: type === CLASS_ZONED
					? dateTimeIn(value).date
					: undefined;
	const calendar = calendarOf(value);
	if (own !== undefined) {
		isStrictOption(checkOptions(given));
		return { data: own, calendar };
	}
	const fields = readFields(calendar, value, HAS_DATE, false);
	const isStrict = isStrictOption(checkOptions(given));
	return {
		data: checkDate(resolveDate(calendar, fields, HAS_DATE, isStrict)),
		calendar
	};
};

/**
 * `InterpretTemporalDateTimeFields`.
 * @param {string} calendar the calendar
 * @param {DateFields} fields the fields of a date and time
 * @param {boolean} isStrict whether to refuse what is not one, instead of taking the closest
 * @returns {IsoDateTime} the date and time
 */
const dateTimeOfFields = (calendar, fields, isStrict) => {
	const date = checkDate(resolveDate(calendar, fields, HAS_DATE, isStrict));
	return { date, time: timeOfFields(fields, isStrict) };
};

/**
 * `ToTemporalDateTime`.
 * @param {unknown} value what is a date and time, or says one
 * @param {unknown=} given the options
 * @returns {WithCalendar<IsoDateTime>} the date and time
 */
const toDateTime = (value, given = undefined) => {
	if (!runtime.isObject(value)) {
		const { date, time, calendar } = requireText(
			checkText(value, CLASS_DATE_TIME),
			IS_PLAIN
		);
		const name = namedCalendar(calendar);
		isStrictOption(checkOptions(given));
		return {
			data: checkDateTime({ date, time: time === undefined ? 0 : time }),
			calendar: name
		};
	}
	const type = runtime.classOf(value);
	const own =
		type === CLASS_DATE_TIME
			? runtime.dataOf(value)
			: type === CLASS_DATE
				? { date: runtime.dataOf(value), time: 0 }
				: type === CLASS_ZONED
					? dateTimeIn(value)
					: undefined;
	const calendar = calendarOf(value);
	if (own !== undefined) {
		isStrictOption(checkOptions(given));
		return { data: checkDateTime(own), calendar };
	}
	const fields = readFields(calendar, value, HAS_DATE | HAS_TIME, false);
	const isStrict = isStrictOption(checkOptions(given));
	return {
		data: checkDateTime(dateTimeOfFields(calendar, fields, isStrict)),
		calendar
	};
};

/**
 * `ToTemporalYearMonth`.
 * @param {unknown} value what is a month of a year, or says one
 * @param {unknown=} given the options
 * @returns {WithCalendar<IsoDate>} its first day
 */
const toYearMonth = (value, given = undefined) => {
	if (!runtime.isObject(value)) {
		const { date, calendar } = requireText(
			checkText(value, CLASS_YEAR_MONTH),
			IS_YEAR_MONTH
		);
		const name = namedCalendar(calendar);
		isStrictOption(checkOptions(given));
		return {
			data: checkMonth({ year: date.year, month: date.month, day: 1 }),
			calendar: name
		};
	}
	const calendar = calendarOf(value);
	if (runtime.classOf(value) === CLASS_YEAR_MONTH) {
		isStrictOption(checkOptions(given));
		return { data: runtime.dataOf(value), calendar };
	}
	const fields = readFields(calendar, value, HAS_YEAR | HAS_MONTH, false);
	const isStrict = isStrictOption(checkOptions(given));
	return {
		data: checkMonth(resolveDate(calendar, fields, HAS_YEAR, isStrict)),
		calendar
	};
};

/**
 * `ToTemporalMonthDay`.
 * @param {unknown} value what is a day of a month, or says one
 * @param {unknown=} given the options
 * @returns {WithCalendar<IsoDate>} it in 1972
 */
const toMonthDay = (value, given = undefined) => {
	if (!runtime.isObject(value)) {
		const { date, calendar } = requireText(
			checkText(value, CLASS_MONTH_DAY),
			IS_MONTH_DAY
		);
		const name = namedCalendar(calendar);
		isStrictOption(checkOptions(given));
		if (name !== "iso8601") checkDate(date);
		return {
			data: { year: 1972, month: date.month, day: date.day },
			calendar: name
		};
	}
	const calendar = calendarOf(value);
	if (runtime.classOf(value) === CLASS_MONTH_DAY) {
		isStrictOption(checkOptions(given));
		return { data: runtime.dataOf(value), calendar };
	}
	const fields = readFields(calendar, value, HAS_DATE, false);
	const isStrict = isStrictOption(checkOptions(given));
	return { data: resolveMonthDay(calendar, fields, isStrict), calendar };
};

// Instants and times in a time zone

/**
 * `ToTemporalInstant`.
 * @param {unknown} value what is a time, or says one
 * @returns {Span} it since 1970 started
 */
const toInstant = (value) => {
	const type = runtime.classOf(value);
	if (type === CLASS_INSTANT || type === CLASS_ZONED) {
		return runtime.dataOf(value);
	}
	const text = checkText(
		runtime.isObject(value) ? runtime.toPrimitive(value, 2) : value,
		CLASS_INSTANT
	);
	const { date, time, offset } = requireText(text, IS_INSTANT);
	const after = offset === undefined ? 0 : readOffset(offset);
	return checkInstant(makeSpan(dayOfDate(date), time - after));
};

// What the offset of a date and time means.
const BY_WALL = 0;
const BY_OFFSET = 1;
const BY_BOTH = 2;

/**
 * `InterpretISODateTimeOffset`.
 * @param {IsoDate} date a date
 * @param {number | undefined} time the nanoseconds of the day, `undefined` for its start
 * @param {number} behavior what the offset means, `BY_*`
 * @param {number} offset nanoseconds after UTC
 * @param {string} zone the time zone
 * @param {number} way which time to take when clocks show it not just once
 * @param {number} option what to do with an offset the time zone does not have then, `OFFSET_*`
 * @param {boolean} isExact whether an offset must match to the nanosecond, not the minute
 * @returns {Span} the time
 */
const interpret = (
	date,
	time,
	behavior,
	offset,
	zone,
	way,
	option,
	isExact
) => {
	if (time === undefined) return startOfDay(zone, date);
	const dateTime = { date, time };
	if (
		behavior === BY_WALL ||
		(behavior === BY_BOTH && option === OFFSET_IGNORE)
	) {
		return instantFor(zone, dateTime, way);
	}
	const local = spanOfDateTime(dateTime);
	if (behavior === BY_OFFSET || option === OFFSET_USE) {
		return checkInstant(checkLocal(makeSpan(local.days, time - offset)));
	}
	const found = instantsAt(zone, checkLocal(local));
	for (let i = 0; i < found.length; i++) {
		const other =
			(local.days - found[i].days) * DAY_LENGTH + time - found[i].time;
		const minutes = LENGTHS[MINUTE];
		const size = other < 0 ? -other : other;
		const rounded =
			runtime.floor((size + minutes / 2) / minutes) *
			(other < 0 ? -minutes : minutes);
		if (other === offset || (!isExact && rounded === offset)) return found[i];
	}
	if (option === OFFSET_REJECT) {
		throw new RangeError(`The offset is not one ${zone} has then`);
	}
	return chooseInstant(found, zone, local, way);
};

/**
 * A time in a time zone.
 * @typedef {object} ZonedTime
 * @property {Span} instant the time
 * @property {string} zone the time zone
 * @property {string} calendar the calendar
 */

/**
 * @param {string | undefined} offset an offset a text has
 * @returns {boolean} whether it has seconds, so that it must match exactly
 */
const isExactOffset = (offset) => {
	const parsed = offset === undefined ? undefined : parseOffset(offset, true);
	return parsed !== undefined && parsed.isExact;
};

/**
 * `ToTemporalZonedDateTime`.
 * @param {unknown} value what is a time in a time zone, or says one
 * @param {unknown=} given the options
 * @returns {ZonedTime} it
 */
const toZoned = (value, given = undefined) => {
	let date;
	let time;
	let zone;
	let calendar;
	let offset;
	let isExact = true;
	let isUtc = false;
	let way;
	let option;
	/**
	 * @returns {boolean} whether to refuse what is not a date or time
	 */
	const readOptions = () => {
		const options = checkOptions(given);
		way = disambiguationOption(options);
		option = offsetOption(options, OFFSET_REJECT);
		return isStrictOption(options);
	};
	if (runtime.isObject(value)) {
		calendar = calendarOf(value);
		if (runtime.classOf(value) === CLASS_ZONED) {
			readOptions();
			({ zone } = runtime.extraOf(value));
			return { instant: runtime.dataOf(value), zone, calendar };
		}
		const fields = readFields(
			calendar,
			value,
			HAS_DATE | HAS_TIME | HAS_OFFSET | HAS_ZONE,
			false,
			HAS_ZONE
		);
		({ timeZone: zone, offset } = fields);
		({ date, time } = dateTimeOfFields(calendar, fields, readOptions()));
	} else {
		const parsed = requireText(checkText(value, CLASS_ZONED), IS_ZONED);
		zone = zoneOfName(parsed.zone);
		({ date, time, offset, isUtc } = parsed);
		calendar = namedCalendar(parsed.calendar);
		isExact = isExactOffset(offset);
		readOptions();
	}
	return {
		instant: interpret(
			date,
			time,
			isUtc ? BY_OFFSET : offset === undefined ? BY_WALL : BY_BOTH,
			offset === undefined ? 0 : readOffset(offset),
			zone,
			way,
			option,
			isExact
		),
		zone,
		calendar
	};
};

/**
 * `GetTemporalRelativeToOption`.
 * @param {object | undefined} options the options
 * @returns {{ date: IsoDate | undefined, zoned: ZonedTime | undefined }} what a duration is relative to
 */
const relativeOption = (options) => {
	const value = options === undefined ? undefined : options.relativeTo;
	if (value === undefined) return { date: undefined, zoned: undefined };
	let date;
	let time;
	let zone;
	let calendar;
	let offset;
	let isExact = true;
	let isUtc = false;
	if (runtime.isObject(value)) {
		const type = runtime.classOf(value);
		if (type === CLASS_ZONED) {
			({ zone, calendar } = runtime.extraOf(value));
			return {
				date: undefined,
				zoned: { instant: runtime.dataOf(value), zone, calendar }
			};
		}
		if (type === CLASS_DATE) {
			return { date: runtime.dataOf(value), zoned: undefined };
		}
		if (type === CLASS_DATE_TIME) {
			return { date: runtime.dataOf(value).date, zoned: undefined };
		}
		calendar = calendarOf(value);
		const fields = readFields(
			calendar,
			value,
			HAS_DATE | HAS_TIME | HAS_OFFSET | HAS_ZONE,
			false
		);
		({ date, time } = dateTimeOfFields(calendar, fields, false));
		({ timeZone: zone, offset } = fields);
	} else {
		const parsed = requireText(
			checkText(value, CLASS_DATE),
			IS_ZONED | IS_PLAIN
		);
		({ date, time, offset, isUtc } = parsed);
		if (parsed.zone !== undefined) zone = zoneOfName(parsed.zone);
		calendar = namedCalendar(parsed.calendar);
		isExact = isExactOffset(offset);
	}
	if (zone === undefined) return { date: checkDate(date), zoned: undefined };
	return {
		date: undefined,
		zoned: {
			instant: interpret(
				date,
				time,
				isUtc ? BY_OFFSET : offset === undefined ? BY_WALL : BY_BOTH,
				offset === undefined ? 0 : readOffset(offset),
				zone,
				COMPATIBLE,
				OFFSET_REJECT,
				isExact
			),
			zone,
			calendar
		}
	};
};

/**
 * `AddZonedDateTime`.
 * @param {Span} instant a time
 * @param {string} zone the time zone
 * @param {MixedDuration} duration what to add
 * @param {boolean} isStrict whether to refuse a day the month does not have
 * @returns {Span} the sum
 */
const addToZoned = (instant, zone, { date, span }, isStrict) => {
	const { years, months, weeks, days } = date;
	let from = instant;
	if (years !== 0 || months !== 0 || weeks !== 0 || days !== 0) {
		const start = dateTimeAt(zone, instant);
		from = instantFor(
			zone,
			checkDateTime({
				date: addToDate(start.date, date, isStrict),
				time: start.time
			}),
			COMPATIBLE
		);
	}
	return checkInstant(addSpans(from, span));
};

// Durations

// In the order of the units of `temporal-spans.js`.
const DURATION_PARTS = [
	"years",
	"months",
	"weeks",
	"days",
	"hours",
	"minutes",
	"seconds",
	"milliseconds",
	"microseconds",
	"nanoseconds"
];
// The places of those above in the order an object's properties are read.
const SORTED_PARTS = [3, 4, 8, 7, 5, 1, 9, 6, 2, 0];
const MOST_CALENDAR_UNITS = 4294967296;

/**
 * @param {DurationParts} parts a duration
 * @param {boolean} hasDays whether to count its days, as 24 hours
 * @returns {Span} its time
 */
const spanOfParts = (parts, hasDays) => {
	let span = NO_TIME;
	for (let unit = hasDays ? DAY : HOUR; unit <= NANOSECOND; unit++) {
		const count = parts[DURATION_PARTS[unit]];
		if (count !== 0) span = addSpans(span, spanOfUnits(count, unit));
	}
	return span;
};

/**
 * @param {DurationParts} parts a duration
 * @returns {number} `-1`, `0` or `1`
 */
const signOfParts = (parts) => {
	for (let i = 0; i < DURATION_PARTS.length; i++) {
		const count = parts[DURATION_PARTS[i]];
		if (count !== 0) return count < 0 ? -1 : 1;
	}
	return 0;
};

/**
 * `IsValidDuration`.
 * @param {DurationParts} parts the parts of a duration
 * @returns {DurationParts} them, once known to be one
 */
const checkParts = (parts) => {
	const sign = signOfParts(parts);
	let isRight = true;
	for (let unit = 0; unit <= NANOSECOND; unit++) {
		const size = parts[DURATION_PARTS[unit]] * sign;
		// Nothing infinite is below the last limit either.
		if (!(size >= 0 && size < (unit < DAY ? MOST_CALENDAR_UNITS : 1e25))) {
			isRight = false;
		}
	}
	if (!isRight || !isSpanAllowed(spanOfParts(parts, true))) {
		throw new RangeError("Not a valid duration");
	}
	return parts;
};

/**
 * `TemporalDurationFromInternal`.
 * @param {DateDuration} date the calendar units
 * @param {Span} span the time
 * @param {number} largest the largest unit the time is counted in
 * @returns {DurationParts} the duration's parts
 */
const partsOfSpan = ({ years, months, weeks, days }, span, largest) => {
	const isNegative = signOfSpan(span) < 0;
	const sign = isNegative ? -1 : 1;
	const size = isNegative ? negateSpan(span) : span;
	const first = largest < DAY ? DAY : largest;
	const counts = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
	counts[first] = wholeOfSpan(size, first);
	let left = size.time % LENGTHS[first];
	for (let unit = first + 1; unit <= NANOSECOND; unit++) {
		counts[unit] = runtime.floor(left / LENGTHS[unit]);
		left %= LENGTHS[unit];
	}
	const countOf = (/** @type {number} */ unit) => counts[unit] * sign + 0;
	return checkParts({
		years,
		months,
		weeks,
		days: days + countOf(DAY),
		hours: countOf(HOUR),
		minutes: countOf(MINUTE),
		seconds: countOf(SECOND),
		milliseconds: countOf(MILLISECOND),
		microseconds: countOf(MICROSECOND),
		nanoseconds: countOf(NANOSECOND)
	});
};

/**
 * @param {DurationParts} parts a duration
 * @returns {MixedDuration} its calendar units, and its time
 */
const mixedOfParts = (parts) => {
	const { years, months, weeks, days } = parts;
	return {
		date: { years, months, weeks, days },
		span: spanOfParts(parts, false)
	};
};

/**
 * @param {DurationParts} parts a duration
 * @returns {DurationParts} it the other way
 */
const negateParts = (parts) => ({
	years: 0 - parts.years,
	months: 0 - parts.months,
	weeks: 0 - parts.weeks,
	days: 0 - parts.days,
	hours: 0 - parts.hours,
	minutes: 0 - parts.minutes,
	seconds: 0 - parts.seconds,
	milliseconds: 0 - parts.milliseconds,
	microseconds: 0 - parts.microseconds,
	nanoseconds: 0 - parts.nanoseconds
});

/**
 * `ToIntegerIfIntegral`.
 * @param {unknown} value a value
 * @returns {number} the integer it is
 */
const toIntegral = (value) => {
	const number = runtime.toNumber(value);
	if (number - number !== 0 || runtime.trunc(number) !== number) {
		throw new RangeError(`${number} is not an integer`);
	}
	return number + 0;
};

/**
 * @param {object} object an object with parts of a duration
 * @param {DurationParts} parts what the others are, which is changed
 * @returns {DurationParts} it, once known to be a duration
 */
const readParts = (object, parts) => {
	let isAny = false;
	for (let i = 0; i < SORTED_PARTS.length; i++) {
		const name = DURATION_PARTS[SORTED_PARTS[i]];
		const value = object[name];
		if (value === undefined) continue;
		isAny = true;
		parts[name] = toIntegral(value);
	}
	if (!isAny) {
		throw new TypeError("None of the properties of a duration is given");
	}
	return checkParts(parts);
};

/**
 * `ToTemporalDuration`.
 * @param {unknown} value what is a duration, or says one
 * @returns {DurationParts} its parts
 */
const toDuration = (value) => {
	if (runtime.classOf(value) === CLASS_DURATION) return runtime.dataOf(value);
	if (!runtime.isObject(value)) {
		const parts = parseDuration(checkText(value, CLASS_DURATION));
		if (parts === undefined) throw new RangeError(`Cannot parse: ${value}`);
		return checkParts(parts);
	}
	return readParts(value, {
		years: 0,
		months: 0,
		weeks: 0,
		days: 0,
		hours: 0,
		minutes: 0,
		seconds: 0,
		milliseconds: 0,
		microseconds: 0,
		nanoseconds: 0
	});
};

/**
 * @param {unknown} value what `add` or `subtract` is given
 * @param {boolean} isSubtracted whether it is the latter
 * @returns {DurationParts} what to add
 */
const toAdded = (value, isSubtracted) => {
	const parts = toDuration(value);
	return isSubtracted ? negateParts(parts) : parts;
};

/**
 * @param {DateDuration} date the calendar units of a difference
 * @param {Span} span its time
 * @param {number} largest the largest unit the time is counted in
 * @param {boolean} isSince whether it is wanted the other way
 * @returns {object} the `Duration`
 */
const makeDifference = (date, span, largest, isSince) => {
	const parts = partsOfSpan(date, span, largest);
	return makeDuration(isSince ? negateParts(parts) : parts);
};

module.exports = {
	BY_BOTH,
	CLASS_DATE,
	CLASS_DATE_TIME,
	CLASS_DURATION,
	CLASS_INSTANT,
	CLASS_MONTH_DAY,
	CLASS_TIME,
	CLASS_YEAR_MONTH,
	CLASS_ZONED,
	DURATION_PARTS,
	OFFSET_PREFER,
	TIME_FIELDS,
	addToZoned,
	calendarArgument,
	checkNew,
	checkPartial,
	checkParts,
	checkSameCalendar,
	dataIn,
	dateTimeIn,
	dateTimeOfFields,
	defineClass,
	disambiguationOption,
	fillTime,
	interpret,
	isStrictOption,
	makeDifference,
	makeDuration,
	makeInstant,
	makeObject,
	makePlainDate,
	makePlainDateTime,
	makePlainMonthDay,
	makePlainTime,
	makePlainYearMonth,
	makeZoned,
	mixedOfParts,
	negateParts,
	offsetOption,
	partOfTime,
	partsOfSpan,
	readParts,
	relativeOption,
	signOfParts,
	spanOfParts,
	timeOfFields,
	toAdded,
	toCalendar,
	toDate,
	toDateTime,
	toDuration,
	toInstant,
	toIntegral,
	toMonthDay,
	toTime,
	toTimeOrMidnight,
	toYearMonth,
	toZoned
};
