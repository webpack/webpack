/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `Temporal.PlainDate`, `PlainYearMonth` and `PlainMonthDay`.
 */

const { defineMethods } = require("./define");
const { RangeError, TypeError } = require("./errors");
const {
	HAS_DATE,
	HAS_DAY,
	HAS_MONTH,
	HAS_YEAR,
	PARTS,
	addToDate,
	checkDate,
	checkMonth,
	compareDates,
	daysInMonth,
	fieldsOf,
	mergeFields,
	readFields,
	resolveDate,
	resolveMonthDay,
	twoDigits,
	untilDate
} = require("./temporal-calendars");
const {
	CLASS_DATE,
	CLASS_MONTH_DAY,
	CLASS_YEAR_MONTH,
	calendarArgument,
	checkNew,
	checkPartial,
	checkSameCalendar,
	dataIn,
	defineClass,
	isStrictOption,
	makeDifference,
	makeObject,
	makePlainDate,
	makePlainDateTime,
	makePlainMonthDay,
	makePlainYearMonth,
	makeZoned,
	spanOfParts,
	toAdded,
	toCalendar,
	toDate,
	toMonthDay,
	toTime,
	toTimeOrMidnight,
	toYearMonth
} = require("./temporal-objects");
const {
	DATES,
	checkOptions,
	chooseOption,
	differenceSettings,
	toFinite
} = require("./temporal-options");
const { differenceOfDateTimes, newDate } = require("./temporal-rounding");
const {
	DAY,
	MONTH,
	NO_TIME,
	WEEK,
	YEAR,
	negateSpan,
	signOfSpan
} = require("./temporal-spans");
const {
	CALENDAR_ALWAYS,
	CALENDAR_AUTO,
	CALENDAR_CRITICAL,
	calendarText,
	dateText,
	yearText
} = require("./temporal-texts");
const {
	COMPATIBLE,
	checkDateTime,
	instantFor,
	startOfDay,
	toZone
} = require("./temporal-zones");

/** @import { DateDuration, IsoDate } from "./temporal-calendars.js" */
/** @import { DurationParts } from "./temporal-texts.js" */

/**
 * `GetTemporalShowCalendarNameOption`.
 * @param {object | undefined} options the options
 * @returns {number} when to write the calendar
 */
const calendarNameOption = (options) =>
	chooseOption(
		options,
		"calendarName",
		["auto", "always", "never", "critical"],
		CALENDAR_AUTO
	);

const ALL_PARTS = [
	"era",
	"eraYear",
	"year",
	"month",
	"monthCode",
	"day",
	"dayOfWeek",
	"dayOfYear",
	"weekOfYear",
	"yearOfWeek",
	"daysInWeek",
	"daysInMonth",
	"daysInYear",
	"monthsInYear",
	"inLeapYear"
];

/**
 * Defines the getters of a date's parts.
 * @param {object} prototype what gets them
 * @param {(value: unknown) => IsoDate} dateIn gives the date of `this`
 * @param {string[]=} names which parts, all by default
 * @returns {void}
 */
const defineDateParts = (prototype, dateIn, names = ALL_PARTS) => {
	for (let i = 0; i < names.length; i++) {
		const name = names[i];
		const read = PARTS[name];
		defineMethods(prototype, {
			get [name]() {
				const date = dateIn(this);
				const extra = runtime.extraOf(this);
				return read(date, typeof extra === "string" ? extra : extra.calendar);
			}
		});
	}
};

/**
 * @param {IsoDate} date what may be a date
 * @returns {IsoDate} it, once known to be one
 */
const checkRight = (date) => {
	const { year, month, day } = date;
	if (month < 1 || month > 12 || day < 1 || day > daysInMonth(year, month)) {
		throw new RangeError("Not a valid date");
	}
	return date;
};

/**
 * `ToDateDurationRecordWithoutTime`.
 * @param {DurationParts} parts a duration
 * @returns {DateDuration} its calendar units, and the whole days its time has
 */
const dateDurationOf = (parts) => {
	const span = spanOfParts(parts, true);
	return newDate(
		parts.years,
		parts.months,
		parts.weeks,
		signOfSpan(span) < 0 ? -negateSpan(span).days : span.days
	);
};

/**
 * @param {number} order what `compareDates` gave
 * @returns {number} `-1`, `0` or `1`
 */
const toOrder = (order) => (order < 0 ? -1 : order > 0 ? 1 : 0);

// The date

/**
 * @param {unknown} value `this` of a method
 * @returns {IsoDate} its date
 */
const dateIn = (value) => dataIn(value, CLASS_DATE);

/**
 * @param {unknown} value `this` of `add` or `subtract`
 * @param {unknown} duration what that is given
 * @param {unknown} options the options
 * @param {boolean} isSubtracted whether it is the latter
 * @returns {object} the sum
 */
const addDays = (value, duration, options, isSubtracted) => {
	const date = dateIn(value);
	const units = dateDurationOf(toAdded(duration, isSubtracted));
	return makePlainDate(
		addToDate(date, units, isStrictOption(checkOptions(options))),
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
const daysBetween = (value, other, options, isSince) => {
	const date = dateIn(value);
	const { data, calendar } = toDate(other);
	checkSameCalendar(runtime.extraOf(value), calendar);
	const settings = differenceSettings(
		options,
		isSince,
		DATES,
		() => false,
		DAY,
		DAY
	);
	const { largest, smallest, increment } = settings;
	const units =
		smallest === DAY && increment === 1
			? untilDate(date, data, largest)
			: differenceOfDateTimes(
					{ date, time: 0 },
					{ date: data, time: 0 },
					settings
				).date;
	return makeDifference(units, NO_TIME, DAY, isSince);
};

const datePrototype = runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0);
runtime.PLAIN_DATE_PROTOTYPE(datePrototype);
const DateClass = defineClass(
	CLASS_DATE,
	3,
	function (isoYear, isoMonth, isoDay, calendar = undefined) {
		checkNew(new.target, CLASS_DATE);
		const year = toFinite(isoYear);
		const month = toFinite(isoMonth);
		const day = toFinite(isoDay);
		const name = calendarArgument(calendar);
		const date = checkDate(checkRight({ year, month, day }));
		return makeObject(CLASS_DATE, date, name, new.target);
	},
	datePrototype
);
defineMethods(DateClass, {
	compare(one, two) {
		const first = toDate(one).data;
		return toOrder(compareDates(first, toDate(two).data));
	},
	from(item, options = undefined) {
		const { data, calendar } = toDate(item, options);
		return makePlainDate(data, calendar);
	}
});
defineMethods(datePrototype, {
	add(temporalDurationLike, options = undefined) {
		return addDays(this, temporalDurationLike, options, false);
	},
	get calendarId() {
		dateIn(this);
		return runtime.extraOf(this);
	},
	equals(other) {
		const date = dateIn(this);
		const { data, calendar } = toDate(other);
		return compareDates(date, data) === 0 && calendar === runtime.extraOf(this);
	},
	since(other, options = undefined) {
		return daysBetween(this, other, options, true);
	},
	subtract(temporalDurationLike, options = undefined) {
		return addDays(this, temporalDurationLike, options, true);
	},
	toJSON() {
		const date = dateIn(this);
		return `${dateText(date)}${calendarText(runtime.extraOf(this), CALENDAR_AUTO)}`;
	},
	toLocaleString() {
		return dateText(dateIn(this));
	},
	toPlainDateTime(temporalTime = undefined) {
		const date = dateIn(this);
		const time = toTimeOrMidnight(temporalTime);
		return makePlainDateTime(
			checkDateTime({ date, time }),
			runtime.extraOf(this)
		);
	},
	toPlainMonthDay() {
		const { month, day } = dateIn(this);
		return makePlainMonthDay({ year: 1972, month, day }, runtime.extraOf(this));
	},
	toPlainYearMonth() {
		const { year, month } = dateIn(this);
		return makePlainYearMonth(
			checkMonth({ year, month, day: 1 }),
			runtime.extraOf(this)
		);
	},
	toString(options = undefined) {
		const date = dateIn(this);
		const show = calendarNameOption(checkOptions(options));
		return `${dateText(date)}${calendarText(runtime.extraOf(this), show)}`;
	},
	toZonedDateTime(item) {
		const date = dateIn(this);
		let zone;
		let given;
		if (runtime.isObject(item)) {
			const { timeZone } = item;
			if (timeZone === undefined) {
				zone = toZone(item);
			} else {
				zone = toZone(timeZone);
				given = item.plainTime;
			}
		} else {
			zone = toZone(item);
		}
		const instant =
			given === undefined
				? startOfDay(zone, date)
				: instantFor(
						zone,
						checkDateTime({ date, time: toTime(given) }),
						COMPATIBLE
					);
		return makeZoned(instant, zone, runtime.extraOf(this));
	},
	until(other, options = undefined) {
		return daysBetween(this, other, options, false);
	},
	with(temporalDateLike, options = undefined) {
		const date = dateIn(this);
		const calendar = runtime.extraOf(this);
		const changes = readFields(
			calendar,
			checkPartial(temporalDateLike),
			HAS_DATE,
			true
		);
		const fields = mergeFields(fieldsOf(calendar, date, HAS_DATE), changes);
		const isStrict = isStrictOption(checkOptions(options));
		return makePlainDate(
			checkDate(resolveDate(calendar, fields, HAS_DATE, isStrict)),
			calendar
		);
	},
	withCalendar(calendarLike) {
		const date = dateIn(this);
		return makePlainDate(date, toCalendar(calendarLike));
	}
});
defineDateParts(datePrototype, dateIn);

// The month of a year

/**
 * @param {unknown} value `this` of a method
 * @returns {IsoDate} its first day
 */
const yearMonthIn = (value) => dataIn(value, CLASS_YEAR_MONTH);

/**
 * @param {IsoDate} date a month's first day
 * @param {string} calendar its calendar
 * @param {number} show when to write the calendar
 * @returns {string} it as ISO 8601 writes it
 */
const yearMonthText = (date, calendar, show) => {
	const isWhole =
		show === CALENDAR_ALWAYS ||
		show === CALENDAR_CRITICAL ||
		calendar !== "iso8601";
	const text = isWhole
		? dateText(date)
		: `${yearText(date.year)}-${twoDigits(date.month)}`;
	return `${text}${calendarText(calendar, show)}`;
};

/**
 * @param {unknown} value `this` of `add` or `subtract`
 * @param {unknown} duration what that is given
 * @param {unknown} options the options
 * @param {boolean} isSubtracted whether it is the latter
 * @returns {object} the sum
 */
const addMonths = (value, duration, options, isSubtracted) => {
	const date = yearMonthIn(value);
	const parts = toAdded(duration, isSubtracted);
	const isStrict = isStrictOption(checkOptions(options));
	if (parts.weeks !== 0 || signOfSpan(spanOfParts(parts, true)) !== 0) {
		throw new RangeError("A PlainYearMonth is moved by years and months only");
	}
	return makePlainYearMonth(
		checkMonth(
			addToDate(
				checkDate(date),
				newDate(parts.years, parts.months, 0, 0),
				isStrict
			)
		),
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
const monthsBetween = (value, other, options, isSince) => {
	const date = yearMonthIn(value);
	const { data, calendar } = toYearMonth(other);
	checkSameCalendar(runtime.extraOf(value), calendar);
	const settings = differenceSettings(
		options,
		isSince,
		DATES,
		(unit) => unit === WEEK || unit === DAY,
		MONTH,
		YEAR
	);
	const { largest, smallest, increment } = settings;
	let units = newDate(0, 0, 0, 0);
	if (compareDates(date, data) !== 0) {
		checkDate(date);
		checkDate(data);
		units =
			smallest === MONTH && increment === 1
				? untilDate(date, data, largest)
				: differenceOfDateTimes(
						{ date, time: 0 },
						{ date: data, time: 0 },
						settings
					).date;
	}
	return makeDifference(units, NO_TIME, DAY, isSince);
};

const yearMonthPrototype = runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0);
runtime.PLAIN_YEAR_MONTH_PROTOTYPE(yearMonthPrototype);
const YearMonthClass = defineClass(
	CLASS_YEAR_MONTH,
	2,
	function (
		isoYear,
		isoMonth,
		calendar = undefined,
		referenceISODay = undefined
	) {
		checkNew(new.target, CLASS_YEAR_MONTH);
		const year = toFinite(isoYear);
		const month = toFinite(isoMonth);
		const name = calendarArgument(calendar);
		const day = referenceISODay === undefined ? 1 : toFinite(referenceISODay);
		const date = checkMonth(checkRight({ year, month, day }));
		return makeObject(CLASS_YEAR_MONTH, date, name, new.target);
	},
	yearMonthPrototype
);
defineMethods(YearMonthClass, {
	compare(one, two) {
		const first = toYearMonth(one).data;
		return toOrder(compareDates(first, toYearMonth(two).data));
	},
	from(item, options = undefined) {
		const { data, calendar } = toYearMonth(item, options);
		return makePlainYearMonth(data, calendar);
	}
});
defineMethods(yearMonthPrototype, {
	add(temporalDurationLike, options = undefined) {
		return addMonths(this, temporalDurationLike, options, false);
	},
	get calendarId() {
		yearMonthIn(this);
		return runtime.extraOf(this);
	},
	equals(other) {
		const date = yearMonthIn(this);
		const { data, calendar } = toYearMonth(other);
		return compareDates(date, data) === 0 && calendar === runtime.extraOf(this);
	},
	since(other, options = undefined) {
		return monthsBetween(this, other, options, true);
	},
	subtract(temporalDurationLike, options = undefined) {
		return addMonths(this, temporalDurationLike, options, true);
	},
	toJSON() {
		const date = yearMonthIn(this);
		return yearMonthText(date, runtime.extraOf(this), CALENDAR_AUTO);
	},
	toLocaleString() {
		const date = yearMonthIn(this);
		return yearMonthText(date, runtime.extraOf(this), CALENDAR_AUTO);
	},
	toPlainDate(item) {
		const date = yearMonthIn(this);
		const calendar = runtime.extraOf(this);
		if (!runtime.isObject(item)) {
			throw new TypeError("The day must be in an object");
		}
		const fields = mergeFields(
			fieldsOf(calendar, date, HAS_YEAR),
			readFields(calendar, item, HAS_DAY, false)
		);
		return makePlainDate(
			checkDate(resolveDate(calendar, fields, HAS_DATE, false)),
			calendar
		);
	},
	toString(options = undefined) {
		const date = yearMonthIn(this);
		const show = calendarNameOption(checkOptions(options));
		return yearMonthText(date, runtime.extraOf(this), show);
	},
	until(other, options = undefined) {
		return monthsBetween(this, other, options, false);
	},
	with(temporalYearMonthLike, options = undefined) {
		const date = yearMonthIn(this);
		const calendar = runtime.extraOf(this);
		const changes = readFields(
			calendar,
			checkPartial(temporalYearMonthLike),
			HAS_YEAR | HAS_MONTH,
			true
		);
		const fields = mergeFields(fieldsOf(calendar, date, HAS_YEAR), changes);
		const isStrict = isStrictOption(checkOptions(options));
		return makePlainYearMonth(
			checkMonth(resolveDate(calendar, fields, HAS_YEAR, isStrict)),
			calendar
		);
	}
});
defineDateParts(yearMonthPrototype, yearMonthIn, [
	"era",
	"eraYear",
	"year",
	"month",
	"monthCode",
	"daysInMonth",
	"daysInYear",
	"monthsInYear",
	"inLeapYear"
]);

// The day of a month

/**
 * @param {unknown} value `this` of a method
 * @returns {IsoDate} it in some year
 */
const monthDayIn = (value) => dataIn(value, CLASS_MONTH_DAY);

/**
 * @param {IsoDate} date a day of a month
 * @param {string} calendar its calendar
 * @param {number} show when to write the calendar
 * @returns {string} it as ISO 8601 writes it
 */
const monthDayText = (date, calendar, show) => {
	const isWhole =
		show === CALENDAR_ALWAYS ||
		show === CALENDAR_CRITICAL ||
		calendar !== "iso8601";
	const text = isWhole
		? dateText(date)
		: `${twoDigits(date.month)}-${twoDigits(date.day)}`;
	return `${text}${calendarText(calendar, show)}`;
};

const monthDayPrototype = runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0);
runtime.PLAIN_MONTH_DAY_PROTOTYPE(monthDayPrototype);
const MonthDayClass = defineClass(
	CLASS_MONTH_DAY,
	2,
	function (
		isoMonth,
		isoDay,
		calendar = undefined,
		referenceISOYear = undefined
	) {
		checkNew(new.target, CLASS_MONTH_DAY);
		const month = toFinite(isoMonth);
		const day = toFinite(isoDay);
		const name = calendarArgument(calendar);
		const year =
			referenceISOYear === undefined ? 1972 : toFinite(referenceISOYear);
		const date = checkDate(checkRight({ year, month, day }));
		return makeObject(CLASS_MONTH_DAY, date, name, new.target);
	},
	monthDayPrototype
);
defineMethods(MonthDayClass, {
	from(item, options = undefined) {
		const { data, calendar } = toMonthDay(item, options);
		return makePlainMonthDay(data, calendar);
	}
});
defineMethods(monthDayPrototype, {
	get calendarId() {
		monthDayIn(this);
		return runtime.extraOf(this);
	},
	equals(other) {
		const date = monthDayIn(this);
		const { data, calendar } = toMonthDay(other);
		return compareDates(date, data) === 0 && calendar === runtime.extraOf(this);
	},
	toJSON() {
		const date = monthDayIn(this);
		return monthDayText(date, runtime.extraOf(this), CALENDAR_AUTO);
	},
	toLocaleString() {
		const date = monthDayIn(this);
		return monthDayText(date, runtime.extraOf(this), CALENDAR_AUTO);
	},
	toPlainDate(item) {
		const date = monthDayIn(this);
		const calendar = runtime.extraOf(this);
		if (!runtime.isObject(item)) {
			throw new TypeError("The year must be in an object");
		}
		const fields = mergeFields(
			fieldsOf(calendar, date, HAS_DAY),
			readFields(calendar, item, HAS_YEAR, false)
		);
		return makePlainDate(
			checkDate(resolveDate(calendar, fields, HAS_DATE, false)),
			calendar
		);
	},
	toString(options = undefined) {
		const date = monthDayIn(this);
		const show = calendarNameOption(checkOptions(options));
		return monthDayText(date, runtime.extraOf(this), show);
	},
	with(temporalMonthDayLike, options = undefined) {
		const date = monthDayIn(this);
		const calendar = runtime.extraOf(this);
		const changes = readFields(
			calendar,
			checkPartial(temporalMonthDayLike),
			HAS_DATE,
			true
		);
		const fields = mergeFields(fieldsOf(calendar, date, HAS_DAY), changes);
		const isStrict = isStrictOption(checkOptions(options));
		return makePlainMonthDay(
			resolveMonthDay(calendar, fields, isStrict),
			calendar
		);
	}
});
defineDateParts(monthDayPrototype, monthDayIn, ["monthCode", "day"]);

module.exports = {
	DateClass,
	MonthDayClass,
	YearMonthClass,
	calendarNameOption,
	checkRight,
	defineDateParts,
	toOrder
};
