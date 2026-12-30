/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/* cspell:ignore broc heisei reiwa */

/**
 * The calendars of `Temporal`: ISO 8601, and those that differ from it only in
 * how they count years. A date is always kept as the ISO one.
 */

const { dayOfMonth, partsOf } = require("./dates");
const { RangeError, TypeError, showPlain } = require("./errors");
const { toFinite } = require("./temporal-options");
const { LAST_DAY, MONTH, WEEK, YEAR } = require("./temporal-spans");

const MOST_YEARS = 4294967296;
const DAY_IN_MILLISECONDS = 86400000;

/**
 * A date of ISO 8601.
 * @typedef {object} IsoDate
 * @property {number} year its year
 * @property {number} month its month, from `1`
 * @property {number} day its day, from `1`
 */

/**
 * The years, months, weeks and days of a duration, all of one sign.
 * @typedef {object} DateDuration
 * @property {number} years years
 * @property {number} months months
 * @property {number} weeks weeks
 * @property {number} days days
 */

/**
 * An era that starts with a date and counts up from a year.
 * @typedef {object} Era
 * @property {string} name its name
 * @property {number} from the day after 1970 started that it starts on
 * @property {number} first the ISO year of its year `1`
 * @property {boolean} isBackward whether it counts down to that year
 */

/**
 * @param {number} year an ISO year
 * @param {number} month a month, from `1`
 * @param {number} day a day, from `1`, that may be of another month
 * @returns {number} how many days after 1970 started it is
 */
const daysOf = (year, month, day) => dayOfMonth(year, month - 1) + day - 1;

/**
 * @param {IsoDate} date a date
 * @returns {number} how many days after 1970 started it is
 */
const dayOfDate = ({ year, month, day }) => daysOf(year, month, day);

/**
 * @param {number} days days after 1970 started
 * @returns {IsoDate} the date
 */
const dateOfDay = (days) => {
	const { year, month, date } = partsOf(days * DAY_IN_MILLISECONDS);
	return { year, month: month + 1, day: date };
};

/**
 * @param {number} days days after 1970 started
 * @returns {IsoDate} the date, once known to be one `Temporal` has
 */
const checkedDateOfDay = (days) => {
	// A date may be the day before the first instant, at its noon.
	if (!(days >= -LAST_DAY - 1 && days <= LAST_DAY)) {
		throw new RangeError("The date is outside the range Temporal supports");
	}
	return dateOfDay(days);
};

/**
 * @param {IsoDate} date a date
 * @returns {IsoDate} it, once known to be one `Temporal` has
 */
const checkDate = (date) => {
	const days = dayOfDate(date);
	if (!(days >= -LAST_DAY - 1 && days <= LAST_DAY)) {
		throw new RangeError("The date is outside the range Temporal supports");
	}
	return date;
};

/**
 * @param {IsoDate} date a date
 * @returns {IsoDate} it, once its month is known to be one `Temporal` has
 */
const checkMonth = (date) => {
	const months = date.year * 12 + date.month;
	if (months < -271821 * 12 + 4 || months > 275760 * 12 + 9) {
		throw new RangeError("The month is outside the range Temporal supports");
	}
	return date;
};

/**
 * @param {number} year an ISO year
 * @returns {boolean} whether it is a leap year
 */
const isLeap = (year) =>
	year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);

/**
 * @param {number} year an ISO year
 * @param {number} month a month, from `1`
 * @returns {number} how many days it has
 */
const daysInMonth = (year, month) =>
	month === 2
		? isLeap(year)
			? 29
			: 28
		: month === 4 || month === 6 || month === 9 || month === 11
			? 30
			: 31;

/**
 * `RegulateISODate`.
 * @param {number} year a year
 * @param {number} month a month, above zero
 * @param {number} day a day, above zero
 * @param {boolean} isStrict whether to refuse what is not a date, instead of taking the closest one before
 * @returns {IsoDate} the date
 */
const regulate = (year, month, day, isStrict) => {
	const inMonth = month > 12 ? 12 : month;
	const count = daysInMonth(year, inMonth);
	if (isStrict && (month > 12 || day > count)) {
		throw new RangeError("Not a valid date");
	}
	return { year, month: inMonth, day: day > count ? count : day };
};

/**
 * @param {IsoDate} first a date
 * @param {IsoDate} second another
 * @returns {number} below, at or above `0` as the first is before, the same or after
 */
const compareDates = (first, second) =>
	first.year !== second.year
		? first.year - second.year
		: first.month !== second.month
			? first.month - second.month
			: first.day - second.day;

/**
 * `CalendarDateAdd`.
 * @param {IsoDate} date a date
 * @param {DateDuration} duration what to add
 * @param {boolean} isStrict whether to refuse a day the month does not have
 * @returns {IsoDate} the sum
 */
const addToDate = (date, { years, months, weeks, days }, isStrict) => {
	const month = date.month - 1 + months;
	const more = runtime.floor(month / 12);
	const year = date.year + years + more;
	// Too far for its days to be counted exactly, and for any date.
	if (year > MOST_YEARS || year < -MOST_YEARS) {
		throw new RangeError("The date is outside the range Temporal supports");
	}
	const start = regulate(year, month - more * 12 + 1, date.day, isStrict);
	if (weeks === 0 && days === 0) return checkDate(start);
	return checkedDateOfDay(dayOfDate(start) + weeks * 7 + days);
};

/**
 * `CalendarDateUntil`.
 * @param {IsoDate} first a date
 * @param {IsoDate} second another
 * @param {number} largest the largest unit counted
 * @returns {DateDuration} the time from the first to the second
 */
const untilDate = (first, second, largest) => {
	let count = 0;
	let from = dayOfDate(first);
	const to = dayOfDate(second);
	if (largest <= MONTH) {
		const sign = to < from ? -1 : 1;
		count = (second.year - first.year) * 12 + second.month - first.month;
		// The last month counts once its day is reached, had it that many.
		if (sign * (second.day - first.day) < 0) count -= sign;
		const month = first.month - 1 + count;
		const more = runtime.floor(month / 12);
		from = dayOfDate(
			regulate(first.year + more, month - more * 12 + 1, first.day, false)
		);
	}
	const days = to - from;
	const years = largest === YEAR ? runtime.trunc(count / 12) + 0 : 0;
	const weeks = largest === WEEK ? runtime.trunc(days / 7) + 0 : 0;
	return {
		years,
		months: count - years * 12,
		weeks,
		days: days - weeks * 7
	};
};

// The eras

/** @type {Era[]} */
const COMMON = [
	{ name: "ce", from: daysOf(1, 1, 1), first: 1, isBackward: false },
	{ name: "bce", from: -1 / 0, first: 0, isBackward: true }
];

/** @type {Record<string, { shift: number, eras: Era[] }>} */
const CALENDARS = {
	__proto__: null,
	iso8601: { shift: 0, eras: [] },
	buddhist: {
		shift: 543,
		eras: [{ name: "be", from: -1 / 0, first: -542, isBackward: false }]
	},
	gregory: { shift: 0, eras: COMMON },
	japanese: {
		shift: 0,
		eras: [
			{
				name: "reiwa",
				from: daysOf(2019, 5, 1),
				first: 2019,
				isBackward: false
			},
			{
				name: "heisei",
				from: daysOf(1989, 1, 8),
				first: 1989,
				isBackward: false
			},
			{
				name: "showa",
				from: daysOf(1926, 12, 25),
				first: 1926,
				isBackward: false
			},
			{
				name: "taisho",
				from: daysOf(1912, 7, 30),
				first: 1912,
				isBackward: false
			},
			{
				name: "meiji",
				from: daysOf(1873, 1, 1),
				first: 1868,
				isBackward: false
			},
			...COMMON
		]
	},
	roc: {
		shift: -1911,
		eras: [
			{ name: "roc", from: daysOf(1912, 1, 1), first: 1912, isBackward: false },
			{ name: "broc", from: -1 / 0, first: 1911, isBackward: true }
		]
	}
};

/**
 * `CanonicalizeCalendar`, of a calendar there is.
 * @param {string} name a calendar's name
 * @returns {string | undefined} its identifier, `undefined` for none
 */
const findCalendar = (name) => {
	const lower = runtime.lowerText(name);
	return CALENDARS[lower] === undefined ? undefined : lower;
};

/**
 * @param {string} name a calendar's name
 * @returns {string} its identifier
 */
const canonicalizeCalendar = (name) => {
	const found = findCalendar(name);
	if (found === undefined) throw new RangeError(`Invalid calendar: ${name}`);
	return found;
};

/**
 * @param {string} calendar a calendar
 * @returns {boolean} whether its years are counted in eras, too
 */
const hasEras = (calendar) => CALENDARS[calendar].eras.length > 0;

/**
 * @param {string} calendar a calendar with eras
 * @param {IsoDate} date a date
 * @returns {Era} its era
 */
const eraOf = (calendar, date) => {
	const { eras } = CALENDARS[calendar];
	const day = dayOfDate(date);
	let i = 0;
	while (eras[i].from > day) i++;
	return eras[i];
};

/**
 * @param {number} number a number
 * @returns {string} it with two digits at least
 */
const twoDigits = (number) => (number < 10 ? `0${number}` : `${number}`);

/**
 * @param {IsoDate} date a date
 * @returns {{ year: number, week: number }} the week it is in, and that week's year
 */
const weekOf = (date) => {
	const day = dayOfDate(date);
	// The Thursday of a week says which year it is of.
	const thursday = day + 3 - ((((day + 3) % 7) + 7) % 7);
	const { year } = dateOfDay(thursday);
	return {
		year,
		week: runtime.floor((thursday - daysOf(year, 1, 1)) / 7) + 1
	};
};

// What each property of a date is, by its name.
/** @type {Record<string, (date: IsoDate, calendar: string) => string | number | boolean | undefined>} */
const PARTS = {
	__proto__: null,
	era: (date, calendar) =>
		hasEras(calendar) ? eraOf(calendar, date).name : undefined,
	eraYear: (date, calendar) => {
		if (!hasEras(calendar)) return undefined;
		const { first, isBackward } = eraOf(calendar, date);
		return (isBackward ? first - date.year : date.year - first) + 1;
	},
	year: ({ year }, calendar) => year + CALENDARS[calendar].shift,
	month: ({ month }) => month,
	monthCode: ({ month }) => `M${twoDigits(month)}`,
	day: ({ day }) => day,
	dayOfWeek: (date) => ((((dayOfDate(date) + 3) % 7) + 7) % 7) + 1,
	dayOfYear: (date) => dayOfDate(date) - daysOf(date.year, 1, 1) + 1,
	weekOfYear: (date, calendar) =>
		calendar === "iso8601" ? weekOf(date).week : undefined,
	yearOfWeek: (date, calendar) =>
		calendar === "iso8601" ? weekOf(date).year : undefined,
	daysInWeek: () => 7,
	daysInMonth: ({ year, month }) => daysInMonth(year, month),
	daysInYear: ({ year }) => (isLeap(year) ? 366 : 365),
	monthsInYear: () => 12,
	inLeapYear: ({ year }) => isLeap(year)
};

// Reading the fields of a date

// What a value given for a field is made.
const INTEGER = 0;
const POSITIVE = 1;
const TEXT = 2;
const MONTH_CODE = 3;
const OFFSET = 4;
const ZONE = 5;

// Which fields a method reads.
const HAS_DAY = 1;
const HAS_MONTH = 2;
const HAS_YEAR = 4;
const HAS_TIME = 8;
const HAS_OFFSET = 16;
const HAS_ZONE = 32;
const HAS_DATE = HAS_DAY | HAS_MONTH | HAS_YEAR;
const HAS_ERA = 64;

const FIELDS = [
	{ name: "day", type: POSITIVE, group: HAS_DAY },
	{ name: "era", type: TEXT, group: HAS_ERA },
	{ name: "eraYear", type: INTEGER, group: HAS_ERA },
	{ name: "hour", type: INTEGER, group: HAS_TIME },
	{ name: "microsecond", type: INTEGER, group: HAS_TIME },
	{ name: "millisecond", type: INTEGER, group: HAS_TIME },
	{ name: "minute", type: INTEGER, group: HAS_TIME },
	{ name: "month", type: POSITIVE, group: HAS_MONTH },
	{ name: "monthCode", type: MONTH_CODE, group: HAS_MONTH },
	{ name: "nanosecond", type: INTEGER, group: HAS_TIME },
	{ name: "offset", type: OFFSET, group: HAS_OFFSET },
	{ name: "second", type: INTEGER, group: HAS_TIME },
	{ name: "timeZone", type: ZONE, group: HAS_ZONE },
	{ name: "year", type: INTEGER, group: HAS_YEAR }
];

/**
 * What a date and a time are given by, each `undefined` when it is not given.
 * @typedef {object} DateFields
 * @property {number=} day the day of the month
 * @property {string=} era the era
 * @property {number=} eraYear the year of the era
 * @property {number=} hour the hour
 * @property {number=} microsecond the microsecond
 * @property {number=} millisecond the millisecond
 * @property {number=} minute the minute
 * @property {number=} month the month, by its place in the year
 * @property {string=} monthCode the month's code
 * @property {number=} nanosecond the nanosecond
 * @property {string=} offset how far from UTC it is
 * @property {number=} second the second
 * @property {string=} timeZone the time zone
 * @property {number=} year the year
 */

/**
 * @param {string} text a month's code
 * @returns {string} it, once known to be written as one
 */
const checkMonthCode = (text) => {
	const { length } = text;
	const digitAt = (/** @type {number} */ i) => {
		const digit = runtime.unitAt(text, i) - 48;
		return digit >= 0 && digit <= 9;
	};
	if (
		(length !== 3 && (length !== 4 || runtime.unitAt(text, 3) !== 76)) ||
		runtime.unitAt(text, 0) !== 77 ||
		!digitAt(1) ||
		!digitAt(2) ||
		text === "M00"
	) {
		throw new RangeError(`Invalid month code: ${text}`);
	}
	return text;
};

/**
 * @param {unknown} value a value
 * @param {string} name what it is given for
 * @returns {string} the string it is, or an object is made
 */
const toTextOnly = (value, name) => {
	const text = runtime.toPrimitive(value, 2);
	if (typeof text !== "string") {
		throw new TypeError(`${name} must be a string, not ${showPlain(text)}`);
	}
	return text;
};

/**
 * How an offset is checked and a time zone found, which only the files that
 * need this one know.
 * @type {{ readOffset: ((text: string) => void) | undefined, readZone: ((value: unknown) => string) | undefined }}
 */
const zoneReaders = { readOffset: undefined, readZone: undefined };

/**
 * `PrepareCalendarFields`.
 * @param {string} calendar the calendar
 * @param {object} object what has the fields
 * @param {number} groups which to read, `HAS_*`
 * @param {boolean} isPartial whether any one is enough, and nothing is filled in
 * @param {number=} required those that must be there
 * @returns {DateFields} the fields
 */
const readFields = (calendar, object, groups, isPartial, required = 0) => {
	const wanted =
		(groups & HAS_YEAR) !== 0 && hasEras(calendar) ? groups | HAS_ERA : groups;
	/** @type {DateFields} */
	const fields = {
		day: undefined,
		era: undefined,
		eraYear: undefined,
		hour: undefined,
		microsecond: undefined,
		millisecond: undefined,
		minute: undefined,
		month: undefined,
		monthCode: undefined,
		nanosecond: undefined,
		offset: undefined,
		second: undefined,
		timeZone: undefined,
		year: undefined
	};
	let isAny = false;
	for (let i = 0; i < FIELDS.length; i++) {
		const { name, type, group } = FIELDS[i];
		if ((group & wanted) === 0) continue;
		const value = object[name];
		if (value === undefined) {
			if ((group & required) !== 0) {
				throw new TypeError(`Required property ${name} is missing`);
			}
			if (group === HAS_TIME && !isPartial) fields[name] = 0;
			continue;
		}
		isAny = true;
		if (type === INTEGER || type === POSITIVE) {
			const number = toFinite(value);
			if (type === POSITIVE && number < 1) {
				throw new RangeError(`${name} must be above zero`);
			}
			fields[name] = number;
		} else if (type === ZONE) {
			fields.timeZone = zoneReaders.readZone(value);
		} else if (type === TEXT) {
			fields[name] = runtime.toText(value);
		} else {
			const text = toTextOnly(value, name);
			if (type === OFFSET) zoneReaders.readOffset(text);
			else checkMonthCode(text);
			fields[name] = text;
		}
	}
	if (isPartial && !isAny) {
		throw new TypeError("None of the properties that can be changed is given");
	}
	return fields;
};

/**
 * `CalendarMergeFields`.
 * @param {DateFields} fields all the fields
 * @param {DateFields} changes what `readFields` read of some
 * @returns {DateFields} the fields, changed
 */
const mergeFields = (fields, changes) => {
	const { month, monthCode, year, era, eraYear } = changes;
	if (month !== undefined || monthCode !== undefined) {
		fields.month = undefined;
		fields.monthCode = undefined;
	}
	if (year !== undefined || era !== undefined || eraYear !== undefined) {
		fields.year = undefined;
		fields.era = undefined;
		fields.eraYear = undefined;
	}
	for (let i = 0; i < FIELDS.length; i++) {
		const { name } = FIELDS[i];
		if (changes[name] !== undefined) fields[name] = changes[name];
	}
	return fields;
};

/**
 * `ISODateToFields`.
 * @param {string} calendar the calendar
 * @param {IsoDate} date a date
 * @param {number} groups which fields to give, `HAS_*`
 * @returns {DateFields} its fields
 */
const fieldsOf = (calendar, date, groups) => ({
	day: (groups & HAS_DAY) === 0 ? undefined : date.day,
	era: undefined,
	eraYear: undefined,
	hour: undefined,
	microsecond: undefined,
	millisecond: undefined,
	minute: undefined,
	month: undefined,
	monthCode: PARTS.monthCode(date, calendar),
	nanosecond: undefined,
	offset: undefined,
	second: undefined,
	timeZone: undefined,
	year: (groups & HAS_YEAR) === 0 ? undefined : PARTS.year(date, calendar)
});

/**
 * `CalendarResolveFields`, of the year.
 * @param {string} calendar the calendar
 * @param {DateFields} fields the fields
 * @returns {number | undefined} the ISO year
 */
const resolveYear = (calendar, { era, eraYear, year }) => {
	const { shift, eras } = CALENDARS[calendar];
	if (eras.length > 0) {
		if ((era === undefined) !== (eraYear === undefined)) {
			throw new TypeError("era and eraYear must be given together");
		}
		if (era !== undefined) {
			for (let i = 0; i < eras.length; i++) {
				const { name, first, isBackward } = eras[i];
				if (
					name === era ||
					(name === "ce" && era === "ad") ||
					(name === "bce" && era === "bc")
				) {
					const found = isBackward ? first + 1 - eraYear : first - 1 + eraYear;
					if (year !== undefined && year - shift !== found) {
						throw new RangeError("year does not match era and eraYear");
					}
					return found;
				}
			}
			throw new RangeError(`Invalid era: ${era}`);
		}
	}
	return year === undefined ? undefined : year - shift;
};

/**
 * `CalendarResolveFields`, then what the calendar makes of them.
 * @param {string} calendar the calendar
 * @param {DateFields} fields the fields
 * @param {number} groups those the date must have, `HAS_*`
 * @param {boolean} isStrict whether to refuse what is not a date, instead of taking the closest one before
 * @returns {IsoDate} the date, which may be outside the range
 */
const resolveDate = (calendar, fields, groups, isStrict) => {
	const { day, month, monthCode } = fields;
	const isIso = calendar === "iso8601";
	const given = isIso ? fields.year : resolveYear(calendar, fields);
	if ((groups & HAS_YEAR) !== 0 && given === undefined) {
		throw new TypeError("Required property year is missing");
	}
	if ((groups & HAS_DAY) !== 0 && day === undefined) {
		throw new TypeError("Required property day is missing");
	}
	let place = month;
	if (monthCode === undefined) {
		if (month === undefined) {
			throw new TypeError("Required property monthCode or month is missing");
		}
		if (given === undefined && !isIso) {
			throw new TypeError("Required property monthCode or year is missing");
		}
	} else {
		place = runtime.parseDecimalText(runtime.sliceText(monthCode, 1, 3));
		if (monthCode.length === 4 || place > 12) {
			throw new RangeError(`Invalid month code: ${monthCode}`);
		}
		if (month !== undefined && month !== place) {
			throw new RangeError("month does not match monthCode");
		}
	}
	const year = given === undefined ? 1972 : given;
	// The day is the first where none is wanted, whatever is given.
	const wanted = (groups & HAS_DAY) === 0 ? 1 : day;
	return regulate(year, place, wanted, isStrict);
};

/**
 * `CalendarMonthDayFromFields`.
 * @param {string} calendar the calendar
 * @param {DateFields} fields the fields
 * @param {boolean} isStrict whether to refuse a day the month does not have
 * @returns {IsoDate} the date in 1972
 */
const resolveMonthDay = (calendar, fields, isStrict) => {
	const date = resolveDate(calendar, fields, HAS_DAY, isStrict);
	const isYearGiven = fields.year !== undefined || fields.eraYear !== undefined;
	if (calendar !== "iso8601" && isYearGiven) checkDate(date);
	return { year: 1972, month: date.month, day: date.day };
};

module.exports = {
	HAS_DATE,
	HAS_DAY,
	HAS_MONTH,
	HAS_OFFSET,
	HAS_TIME,
	HAS_YEAR,
	HAS_ZONE,
	PARTS,
	addToDate,
	canonicalizeCalendar,
	checkDate,
	checkMonth,
	checkedDateOfDay,
	compareDates,
	dateOfDay,
	dayOfDate,
	daysInMonth,
	fieldsOf,
	findCalendar,
	mergeFields,
	readFields,
	resolveDate,
	resolveMonthDay,
	twoDigits,
	untilDate,
	zoneReaders
};
