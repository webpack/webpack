/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/* cspell:ignore arabext Heisei Minguo Reiwa Shōwa Taishō */

/**
 * How `Intl` writes a time in American English: `Intl.DateTimeFormat`.
 */

const { dayOfMonth, partsOf } = require("./dates");
const { defineMethods } = require("./define");
const { RangeError, TypeError } = require("./errors");
const { ZONE_NAMES } = require("./intl-data");
const {
	chain,
	checkRange,
	localizeDigits,
	nameless,
	objectsOfParts,
	textOfParts,
	unwrap
} = require("./intl-numbers");
const {
	CLASS_DATE_TIME_FORMAT,
	dataIn,
	defineClass,
	makeObject,
	objectOf
} = require("./intl-objects");
const {
	canonicalizeList,
	coerceOptions,
	flagOption,
	isIn,
	isNumberingSystem,
	numberValue,
	readMatcher,
	resolveLocale,
	textOption,
	typeOption
} = require("./intl-tags");
const { findZone, isOffset, localZone, secondsAt } = require("./zones");

/** @import { Part } from "./intl-numbers.js" */

const DAY = 86400000;
const HOUR = 3600000;
const MINUTE = 60000;
const SECOND = 1000;
const LAST_TIME = 8.64e15;
const DASH = "\u2009–\u2009";
// What is before `AM` and `PM` in a range; of a single time it is a plain space.
const NARROW_SPACE = "\u202F";

const WEEKDAYS = [
	"Sunday",
	"Monday",
	"Tuesday",
	"Wednesday",
	"Thursday",
	"Friday",
	"Saturday"
];
const MONTHS = [
	"January",
	"February",
	"March",
	"April",
	"May",
	"June",
	"July",
	"August",
	"September",
	"October",
	"November",
	"December"
];
const CALENDARS = ["buddhist", "gregory", "iso8601", "japanese", "roc"];
// Where each era of Japan starts, and the year before its first one.
const JAPANESE_ERAS = [
	{ name: "Reiwa", from: dayOfMonth(2019, 4), before: 2018 },
	{ name: "Heisei", from: dayOfMonth(1989, 0) + 7, before: 1988 },
	{ name: "Shōwa", from: dayOfMonth(1926, 11) + 24, before: 1925 },
	{ name: "Taishō", from: dayOfMonth(1912, 6) + 29, before: 1911 },
	{ name: "Meiji", from: dayOfMonth(1873, 0), before: 1867 }
];

/**
 * What of a time is written, each `undefined` when it is not.
 * @typedef {object} Fields
 * @property {string=} weekday `narrow`, `short` or `long`
 * @property {string=} era the same
 * @property {string=} year `2-digit` or `numeric`
 * @property {string=} month either
 * @property {string=} day `2-digit` or `numeric`
 * @property {string=} dayPeriod `narrow`, `short` or `long`
 * @property {string=} hour `2-digit` or `numeric`
 * @property {string=} minute the same
 * @property {string=} second the same
 * @property {number=} fraction how many digits after a second's point
 * @property {string=} timeZoneName how the time zone is named
 */

// In the order they are read and listed.
const NAMES = ["narrow", "short", "long"];
const NUMBERS = ["2-digit", "numeric"];
const FIELDS = [
	{ name: "weekday", values: NAMES },
	{ name: "era", values: NAMES },
	{ name: "year", values: NUMBERS },
	{ name: "month", values: ["2-digit", "numeric", "narrow", "short", "long"] },
	{ name: "day", values: NUMBERS },
	{ name: "dayPeriod", values: NAMES },
	{ name: "hour", values: NUMBERS },
	{ name: "minute", values: NUMBERS },
	{ name: "second", values: NUMBERS },
	{ name: "fraction", values: undefined },
	{
		name: "timeZoneName",
		values: [
			"short",
			"long",
			"shortOffset",
			"longOffset",
			"shortGeneric",
			"longGeneric"
		]
	}
];

/**
 * What an `Intl.DateTimeFormat` is.
 * @typedef {object} DateTimeFormatData
 * @property {string} locale the locale
 * @property {string} calendar the calendar
 * @property {string} numberingSystem the numbering system
 * @property {string} timeZone the time zone
 * @property {string} hourCycle how hours are counted
 * @property {Fields} given what the options ask for
 * @property {Fields} fields what is written of a `Date`
 * @property {string | undefined} dateStyle the date's style
 * @property {string | undefined} timeStyle the time's
 * @property {Function | undefined} format what its `format` is, once asked for
 */

/**
 * A time as clocks and calendars show it.
 * @typedef {object} Moment
 * @property {number} year the year
 * @property {number} month the month, from `0`
 * @property {number} date the day of it
 * @property {number} day the day of the week, from Sunday
 * @property {number} time the milliseconds of the day
 * @property {number} offset how many milliseconds after UTC it is
 * @property {number} instant the time
 */

/**
 * @returns {Fields} fields to write nothing
 */
const noFields = () => ({
	weekday: undefined,
	era: undefined,
	year: undefined,
	month: undefined,
	day: undefined,
	dayPeriod: undefined,
	hour: undefined,
	minute: undefined,
	second: undefined,
	fraction: undefined,
	timeZoneName: undefined
});

/**
 * @param {string} timeZone a time zone
 * @param {number} instant a time
 * @returns {number} how many milliseconds after UTC it is then
 */
const offsetOf = (timeZone, instant) => {
	if (timeZone === "UTC") return 0;
	if (!isOffset(timeZone)) {
		return secondsAt(timeZone, runtime.floor(instant / SECOND)) * SECOND;
	}
	const digit = (/** @type {number} */ i) => runtime.unitAt(timeZone, i) - 48;
	const size =
		(digit(1) * 10 + digit(2)) * HOUR + (digit(4) * 10 + digit(5)) * MINUTE;
	return runtime.unitAt(timeZone, 0) === 45 ? 0 - size : size;
};

/**
 * @param {string} timeZone a time zone
 * @param {number} instant a time
 * @returns {Moment} it there
 */
const momentAt = (timeZone, instant) => {
	const offset = offsetOf(timeZone, instant);
	const { year, month, date, day, time } = partsOf(instant + offset);
	return { year, month, date, day, time, offset, instant };
};

/**
 * @param {string} timeZone a time zone's name
 * @returns {string} its identifier
 */
const toTimeZone = (timeZone) => {
	const unit = timeZone === "" ? 0 : runtime.unitAt(timeZone, 0);
	if (unit !== 43 && unit !== 45) {
		const found = findZone(timeZone);
		if (found !== undefined) return found;
		throw new RangeError(`Invalid time zone specified: ${timeZone}`);
	}
	// Hours, and minutes with or without a colon.
	let digits = "";
	for (let i = 1; i < timeZone.length; i++) {
		const next = runtime.unitAt(timeZone, i);
		if (next === 58 && i === 3 && timeZone.length === 6) continue;
		if (next < 48 || next > 57) digits += "x";
		else digits += runtime.unitTextAt(timeZone, i);
	}
	if (digits.length === 2) digits += "00";
	const number = runtime.toNumber(digits);
	if (
		digits.length !== 4 ||
		number !== number ||
		number >= 2400 ||
		number % 100 >= 60 ||
		(timeZone.length === 5 && runtime.unitAt(timeZone, 3) === 58)
	) {
		throw new RangeError(`Invalid time zone specified: ${timeZone}`);
	}
	return `${number === 0 ? "+" : runtime.unitTextAt(timeZone, 0)}${runtime.sliceText(digits, 0, 2)}:${runtime.sliceText(digits, 2, 4)}`;
};

// Writing

/**
 * @param {number} number a number, not negative
 * @returns {string} it with two digits at least
 */
const pad = (number) => (number < 10 ? `0${number}` : `${number}`);

/**
 * @param {string} style `narrow`, `short` or `long`
 * @param {string} name a name
 * @returns {string} it in that style
 */
const styled = (style, name) =>
	style === "long"
		? name
		: runtime.sliceText(name, 0, style === "short" ? 3 : 1);

/**
 * @param {string} calendar a calendar
 * @param {Moment} moment a time
 * @returns {{ year: number, names: string[] }} the year of its era, and that era's names, long, short and narrow
 */
const yearOf = (calendar, { year, month, date }) => {
	if (calendar === "buddhist") {
		return { year: year + 543, names: ["BE", "BE", "BE"] };
	}
	if (calendar === "roc") {
		const isBefore = year < 1912;
		const name = isBefore ? "Before R.O.C." : "Minguo";
		return {
			year: isBefore ? 1912 - year : year - 1911,
			names: [name, isBefore ? "B.R.O.C." : name, isBefore ? "B.R.O.C." : name]
		};
	}
	if (calendar === "japanese") {
		const day = dayOfMonth(year, month) + date - 1;
		for (let i = 0; i < JAPANESE_ERAS.length; i++) {
			const { name, from, before } = JAPANESE_ERAS[i];
			if (day >= from) {
				return {
					year: year - before,
					names: [name, name, styled("narrow", name)]
				};
			}
		}
	}
	return year > 0
		? { year, names: ["Anno Domini", "AD", "A"] }
		: { year: 1 - year, names: ["Before Christ", "BC", "B"] };
};

/**
 * @param {string | undefined} style how a month is written
 * @returns {boolean} whether that is by its name
 */
const isNamed = (style) =>
	style === "long" || style === "short" || style === "narrow";

/**
 * Writes a date.
 * @param {DateTimeFormatData} data the format
 * @param {Fields} fields what is written, of which this takes the date's
 * @param {Moment} moment a time
 * @returns {Part[]} the parts of what is written
 */
const writeDate = (data, fields, moment) => {
	const { calendar, numberingSystem } = data;
	const { weekday, era, year, month, day } = fields;
	/** @type {Part[]} */
	const parts = [];
	const push = (/** @type {string} */ type, /** @type {string} */ value) => {
		runtime.push(parts, [type, value]);
	};
	const number = (
		/** @type {string} */ type,
		/** @type {number} */ value,
		/** @type {boolean} */ isPadded
	) => {
		push(
			type,
			localizeDigits(isPadded ? pad(value) : `${value}`, numberingSystem)
		);
	};
	const { year: yearOfEra, names } = yearOf(calendar, moment);
	const writeYear = () => {
		if (year === "numeric") number("year", yearOfEra, false);
		else number("year", yearOfEra % 100, true);
	};
	const writeWeekday = () => {
		push("weekday", styled(weekday, WEEKDAYS[moment.day]));
	};
	const isIso = calendar === "iso8601" && !isNamed(month);
	const writeDay = () => {
		number(
			"day",
			moment.date,
			day === "2-digit" || (isIso && month !== undefined)
		);
	};
	const isWeekdayFirst =
		weekday !== undefined && month !== undefined && day !== undefined;
	if (isWeekdayFirst) {
		writeWeekday();
		push("literal", ", ");
	}
	if (month === undefined) {
		if (year !== undefined) writeYear();
		if (year !== undefined && day !== undefined) push("literal", " (day: ");
		if (day !== undefined) writeDay();
		if (year !== undefined && day !== undefined) push("literal", ")");
	} else if (isIso) {
		if (year !== undefined) {
			writeYear();
			push("literal", "-");
		}
		number("month", moment.month + 1, true);
		if (day !== undefined) {
			push("literal", "-");
			writeDay();
		}
	} else {
		const isName = isNamed(month);
		if (isName) push("month", styled(month, MONTHS[moment.month]));
		else number("month", moment.month + 1, month === "2-digit");
		if (day !== undefined) {
			push("literal", isName ? " " : "/");
			writeDay();
		}
		if (year !== undefined) {
			push("literal", isName ? (day === undefined ? " " : ", ") : "/");
			writeYear();
		}
	}
	const isGregorian = calendar === "gregory" || calendar === "iso8601";
	if (era !== undefined || (!isGregorian && year !== undefined)) {
		if (parts.length > 0) push("literal", " ");
		// Such a year says nothing without its era, a short one in a date of numbers.
		const style =
			era !== undefined
				? era
				: month === undefined || isNamed(month)
					? "short"
					: "narrow";
		push("era", names[style === "long" ? 0 : style === "short" ? 1 : 2]);
	}
	if (weekday !== undefined && !isWeekdayFirst) {
		if (parts.length > 0) push("literal", " ");
		writeWeekday();
	}
	return parts;
};

/**
 * @param {number} time the milliseconds of a day
 * @param {Fields} fields what is written
 * @returns {string} the part of the day it is in
 */
const periodOf = (time, { dayPeriod, minute, second }) => {
	const hour = runtime.floor(time / HOUR);
	if (hour === 12) {
		const past = time - 12 * HOUR;
		const isNoon =
			(minute === undefined || past < MINUTE) &&
			(second === undefined || past < SECOND);
		if (isNoon) return dayPeriod === "narrow" ? "n" : "noon";
	}
	return hour < 12
		? "in the morning"
		: hour < 18
			? "in the afternoon"
			: hour < 21
				? "in the evening"
				: "at night";
};

/**
 * Writes a time of day, without its time zone.
 * @param {DateTimeFormatData} data the format
 * @param {Fields} fields what is written, of which this takes the time's
 * @param {Moment} moment a time
 * @param {string} space what is before `AM` or `PM`
 * @returns {{ clock: Part[], period: Part[] }} the parts of what is written, those of the part of the day apart
 */
const writeTime = (data, fields, moment, space) => {
	const { numberingSystem, hourCycle } = data;
	const { dayPeriod, hour, minute, second, fraction } = fields;
	const { time } = moment;
	/** @type {Part[]} */
	const clock = [];
	/** @type {Part[]} */
	const period = [];
	const push = (/** @type {string} */ type, /** @type {string} */ value) => {
		runtime.push(clock, [
			type,
			type === "literal" ? value : localizeDigits(value, numberingSystem)
		]);
	};
	const hours = runtime.floor(time / HOUR);
	const minutes = runtime.floor(time / MINUTE) % 60;
	const seconds = runtime.floor(time / SECOND) % 60;
	const isTwelve = hourCycle === "h11" || hourCycle === "h12";
	if (hour !== undefined) {
		const shown =
			hourCycle === "h23"
				? hours
				: hourCycle === "h24"
					? hours || 24
					: hours % 12 || (hourCycle === "h12" ? 12 : 0);
		push("hour", !isTwelve || hour === "2-digit" ? pad(shown) : `${shown}`);
	}
	if (minute !== undefined) {
		if (hour !== undefined) push("literal", ":");
		push(
			"minute",
			hour !== undefined || second !== undefined ? pad(minutes) : `${minutes}`
		);
	}
	if (second !== undefined) {
		const isAlone = minute === undefined;
		if (!isAlone) push("literal", ":");
		else if (hour !== undefined) push("literal", " (second: ");
		push("second", isAlone ? `${seconds}` : pad(seconds));
	}
	if (fraction !== undefined) {
		const isArabic =
			numberingSystem === "arab" || numberingSystem === "arabext";
		if (clock.length > 0) push("literal", isArabic ? "٫" : ".");
		const text = `${1000 + (time % SECOND)}`;
		push("fractionalSecond", runtime.sliceText(text, 1, 1 + fraction));
	}
	if (second !== undefined && minute === undefined && hour !== undefined) {
		push("literal", ")");
	}
	if (hour !== undefined && isTwelve) {
		runtime.push(period, ["literal", dayPeriod === undefined ? space : " "]);
		runtime.push(period, [
			"dayPeriod",
			dayPeriod === undefined
				? hours < 12
					? "AM"
					: "PM"
				: periodOf(time, fields)
		]);
	} else if (dayPeriod !== undefined && hour === undefined) {
		if (clock.length > 0) runtime.push(period, ["literal", " "]);
		runtime.push(period, ["dayPeriod", periodOf(time, fields)]);
	}
	return { clock, period };
};

/**
 * @param {number} offset how many milliseconds after UTC a time zone is
 * @param {boolean} isLong whether to write all digits
 * @returns {string} it after `GMT`
 */
const offsetName = (offset, isLong) => {
	const size = runtime.floor((offset < 0 ? -offset : offset) / SECOND);
	const hours = runtime.floor(size / 3600);
	const minutes = runtime.floor(size / 60) % 60;
	const seconds = size % 60;
	let text = `GMT${offset < 0 ? "-" : "+"}${isLong ? pad(hours) : hours}`;
	if (isLong || minutes + seconds > 0) text += `:${pad(minutes)}`;
	return seconds > 0 ? `${text}:${pad(seconds)}` : text;
};

/**
 * @param {string} timeZone a time zone
 * @param {Moment} moment a time there
 * @param {string} style how it is named
 * @returns {string} its name then
 */
const zoneName = (timeZone, { offset }, style) => {
	const isLong =
		style === "long" || style === "longOffset" || style === "longGeneric";
	if (style === "short" || style === "long") {
		if (timeZone === "UTC") {
			return isLong ? "Coordinated Universal Time" : "UTC";
		}
		const at = runtime.findText(ZONE_NAMES, ` ${timeZone} `, 0);
		if (at !== -1) {
			// The entry's key is before the last `=`.
			let start = at;
			while (runtime.unitAt(ZONE_NAMES, start) !== 124) start--;
			const names = runtime.splitText(
				runtime.sliceText(
					ZONE_NAMES,
					start + 1,
					runtime.findText(ZONE_NAMES, "=", start)
				),
				"/",
				5
			);
			const isWinter = runtime.toNumber(names[4]) * HOUR === offset;
			return names[(isLong ? 2 : 0) + (isWinter ? 0 : 1)];
		}
		if (offset === 0) return isLong ? "Greenwich Mean Time" : "GMT";
	}
	return offsetName(offset, isLong);
};

/**
 * @param {Fields} fields what is written
 * @returns {boolean} whether that has a date
 */
const hasDate = ({ weekday, era, year, month, day }) =>
	weekday !== undefined ||
	era !== undefined ||
	year !== undefined ||
	month !== undefined ||
	day !== undefined;

/**
 * @param {Fields} fields what is written
 * @returns {boolean} whether that has a time of day
 */
const hasTime = ({ dayPeriod, hour, minute, second, fraction }) =>
	dayPeriod !== undefined ||
	hour !== undefined ||
	minute !== undefined ||
	second !== undefined ||
	fraction !== undefined;

/**
 * @param {Fields} fields what is written
 * @param {DateTimeFormatData} data the format
 * @returns {string} what is between a date and a time
 */
const joinerOf = (
	{ weekday, year, month, day, minute },
	{ dateStyle, hourCycle }
) =>
	(
		dateStyle === undefined
			? month === "long"
			: dateStyle === "full" || dateStyle === "long"
	)
		? " at "
		: weekday !== undefined &&
			  year === undefined &&
			  month === undefined &&
			  day === undefined &&
			  (minute !== undefined || hourCycle === "h12" || hourCycle === "h11")
			? " "
			: ", ";

/**
 * @param {Part[][]} lists parts
 * @returns {Part[]} all of them
 */
const joinParts = (lists) => {
	/** @type {Part[]} */
	const all = [];
	for (let i = 0; i < lists.length; i++) {
		for (let j = 0; j < lists[i].length; j++) runtime.push(all, lists[i][j]);
	}
	return all;
};

/**
 * `PartitionDateTimePattern`.
 * @param {DateTimeFormatData} data the format
 * @param {Fields} fields what is written
 * @param {Moment} moment a time
 * @param {string} space what is before `AM` or `PM`
 * @returns {Part[]} the parts of what is written
 */
const writeMoment = (data, fields, moment, space) => {
	const isTimed = hasTime(fields);
	const { clock, period } = writeTime(data, fields, moment, space);
	const time = joinParts([clock, period]);
	const { timeZoneName } = fields;
	if (timeZoneName !== undefined) {
		if (isTimed) runtime.push(time, ["literal", " "]);
		runtime.push(time, [
			"timeZoneName",
			zoneName(data.timeZone, moment, timeZoneName)
		]);
	}
	if (!hasDate(fields)) return time;
	const date = writeDate(data, fields, moment);
	if (time.length === 0) return date;
	return joinParts([date, [["literal", joinerOf(fields, data)]], time]);
};

/**
 * @param {Part[]} parts parts
 * @param {string} source which of a range they are from
 * @returns {Part[]} them saying so
 */
const from = (parts, source) => {
	/** @type {Part[]} */
	const list = [];
	for (let i = 0; i < parts.length; i++) {
		runtime.push(list, [parts[i][0], parts[i][1], source]);
	}
	return list;
};

/**
 * @param {Fields} fields what is written
 * @param {string[]} names the only ones of those wanted
 * @returns {Fields} them
 */
const onlyOf = (fields, names) => {
	const some = noFields();
	for (let i = 0; i < names.length; i++) some[names[i]] = fields[names[i]];
	return some;
};

const DATE_FIELDS = ["weekday", "era", "year", "month", "day"];
const TIME_FIELDS = ["dayPeriod", "hour", "minute", "second", "fraction"];
const CLOCK_FIELDS = [...TIME_FIELDS, "timeZoneName"];

/**
 * `PartitionDateTimeRangePattern`.
 * @param {DateTimeFormatData} data the format
 * @param {Fields} fields what is written
 * @param {Moment} start a time
 * @param {Moment} end another
 * @returns {Part[]} the parts of what is written
 */
const writeRange = (data, fields, start, end) => {
	const START = "startRange";
	const END = "endRange";
	const SHARED = "shared";
	/** @type {Part[]} */
	const dash = [["literal", DASH, SHARED]];
	const firstYear = yearOf(data.calendar, start);
	const secondYear = yearOf(data.calendar, end);
	const isYearSame =
		start.year === end.year && firstYear.names[1] === secondYear.names[1];
	const isMonthSame = isYearSame && start.month === end.month;
	const isDaySame = isMonthSame && start.date === end.date;
	const isTimed = hasTime(fields);
	if (isTimed && isDaySame) {
		const whole = (/** @type {Moment} */ moment) =>
			textOfParts(writeMoment(data, fields, moment, NARROW_SPACE));
		const one = whole(start);
		if (one === whole(end)) {
			return from(writeMoment(data, fields, start, " "), SHARED);
		}
		const first = writeTime(data, fields, start, NARROW_SPACE);
		const second = writeTime(data, fields, end, NARROW_SPACE);
		const { second: seconds, fraction } = fields;
		// With seconds nothing is left out.
		const isPeriodShared =
			seconds === undefined &&
			fraction === undefined &&
			textOfParts(first.period) === textOfParts(second.period);
		const date = onlyOf(fields, DATE_FIELDS);
		/** @type {Part[]} */
		const zone =
			fields.timeZoneName === undefined
				? []
				: [
						["literal", " "],
						["timeZoneName", zoneName(data.timeZone, end, fields.timeZoneName)]
					];
		return joinParts([
			hasDate(date)
				? from(
						joinParts([writeDate(data, date, start), [["literal", ", "]]]),
						SHARED
					)
				: [],
			from(first.clock, START),
			isPeriodShared ? [] : from(first.period, START),
			dash,
			from(second.clock, END),
			from(second.period, isPeriodShared ? SHARED : END),
			from(zone, SHARED)
		]);
	}
	// A date says all of what differs, whatever was asked for.
	const shown = onlyOf(fields, DATE_FIELDS);
	const { weekday, year, month, day } = shown;
	if (isTimed && !hasDate(fields)) {
		shown.year = "numeric";
		shown.month = "numeric";
		shown.day = "numeric";
	} else if (day !== undefined || isTimed) {
		if (!isMonthSame && month === undefined) shown.month = "numeric";
		if (!isYearSame && year === undefined) shown.year = "numeric";
		if (isTimed && day === undefined) shown.day = "numeric";
	}
	if (isTimed) {
		const both = onlyOf(fields, CLOCK_FIELDS);
		for (let i = 0; i < DATE_FIELDS.length; i++) {
			both[DATE_FIELDS[i]] = shown[DATE_FIELDS[i]];
		}
		return joinParts([
			from(writeMoment(data, both, start, NARROW_SPACE), START),
			dash,
			from(writeMoment(data, both, end, NARROW_SPACE), END)
		]);
	}
	if (
		textOfParts(writeDate(data, shown, start)) ===
		textOfParts(writeDate(data, shown, end))
	) {
		return from(writeMoment(data, fields, start, " "), SHARED);
	}
	/** @type {Part[]} */
	const zone =
		fields.timeZoneName === undefined
			? []
			: [
					["literal", ", ", SHARED],
					[
						"timeZoneName",
						zoneName(data.timeZone, end, fields.timeZoneName),
						SHARED
					]
				];
	const isEraSame = firstYear.names[1] === secondYear.names[1];
	const tail = onlyOf(shown, isEraSame ? ["era"] : []);
	/** @type {Part[]} */
	let after = [];
	const own = onlyOf(shown, ["weekday", "year", "month", "day"]);
	if (!isEraSame) own.era = shown.era;
	const isNames = isNamed(shown.month);
	if (isYearSame && isNames && shown.year !== undefined) {
		// One year follows both.
		own.year = undefined;
		tail.year = shown.year;
		after = joinParts([
			[["literal", shown.day === undefined ? " " : ", "]],
			writeDate(data, tail, end)
		]);
	} else if (tail.era !== undefined) {
		after = joinParts([[["literal", " "]], writeDate(data, tail, end)]);
	}
	if (
		isMonthSame &&
		isNames &&
		shown.day !== undefined &&
		weekday === undefined
	) {
		const monthOnly = onlyOf(shown, ["month"]);
		const dayOnly = onlyOf(shown, ["day"]);
		return joinParts([
			from(writeDate(data, monthOnly, start), SHARED),
			[["literal", " ", SHARED]],
			from(writeDate(data, dayOnly, start), START),
			dash,
			from(writeDate(data, dayOnly, end), END),
			from(after, SHARED),
			zone
		]);
	}
	return joinParts([
		from(writeDate(data, own, start), START),
		dash,
		from(writeDate(data, own, end), END),
		from(after, SHARED),
		zone
	]);
};

// The options

const STYLES = ["full", "long", "medium", "short"];
const ANY = 0;
const DATE = 1;
const TIME = 2;
const YEAR_MONTH = 3;
const MONTH_DAY = 4;
const ZONED = 5;

// What each of those is, but `ZONED`.
const REQUIRED = [
	["weekday", "year", "month", "day", ...TIME_FIELDS],
	["weekday", "year", "month", "day"],
	TIME_FIELDS,
	["year", "month"],
	["month", "day"]
];

/**
 * @param {string | undefined} dateStyle a date's style
 * @param {string | undefined} timeStyle a time's
 * @returns {Fields} what is written in them
 */
const fieldsOfStyles = (dateStyle, timeStyle) => {
	const fields = noFields();
	if (dateStyle !== undefined) {
		const isShort = dateStyle === "short";
		fields.year = isShort ? "2-digit" : "numeric";
		fields.month = isShort
			? "numeric"
			: dateStyle === "medium"
				? "short"
				: "long";
		fields.day = "numeric";
		if (dateStyle === "full") fields.weekday = "long";
	}
	if (timeStyle !== undefined) {
		fields.hour = "numeric";
		fields.minute = "2-digit";
		if (timeStyle !== "short") fields.second = "2-digit";
		if (timeStyle === "full") fields.timeZoneName = "long";
		else if (timeStyle === "long") fields.timeZoneName = "short";
	}
	return fields;
};

/**
 * `GetDateTimeFormat`.
 * @param {Fields} given what the options ask for
 * @param {number} required what must be among that, or the defaults are written: `ANY`, `DATE`, `TIME`, `YEAR_MONTH` or `MONTH_DAY`
 * @param {number} defaults what is written then: one of those, or `ZONED`
 * @param {boolean} isAll whether what is not required is written, too
 * @returns {Fields | undefined} what is written, `undefined` when only what cannot be was asked for
 */
const chooseFields = (given, required, defaults, isAll) => {
	const names = REQUIRED[required];
	let isAny = false;
	let isMissing = true;
	for (let i = 0; i < FIELDS.length; i++) {
		const { name } = FIELDS[i];
		if (name === "era" || name === "timeZoneName") continue;
		if (given[name] !== undefined) {
			isAny = true;
			if (isIn(names, name)) isMissing = false;
		}
	}
	if (isMissing && isAny && !isAll) return undefined;
	const fields = onlyOf(given, isAll ? [] : names);
	if (isAll) {
		for (let i = 0; i < FIELDS.length; i++) {
			fields[FIELDS[i].name] = given[FIELDS[i].name];
		}
	} else if (required !== TIME && required !== MONTH_DAY) {
		fields.era = given.era;
	}
	if (required === ANY) fields.timeZoneName = given.timeZoneName;
	if (isMissing) {
		if (defaults !== TIME) {
			if (defaults !== MONTH_DAY) fields.year = "numeric";
			fields.month = "numeric";
			if (defaults !== YEAR_MONTH) fields.day = "numeric";
		}
		if (defaults === ANY || defaults === TIME || defaults === ZONED) {
			fields.hour = "numeric";
			fields.minute = "numeric";
			fields.second = "numeric";
		}
		if (defaults === ZONED && fields.timeZoneName === undefined) {
			fields.timeZoneName = "short";
		}
	}
	return fields;
};

/**
 * `CreateDateTimeFormat`.
 * @param {unknown} locales the locales asked for
 * @param {unknown} given the options
 * @param {number} required what must be asked for, or the defaults are written
 * @param {number} defaults what is written by default
 * @param {string=} ownZone the time zone, which an option may not name then
 * @returns {DateTimeFormatData} what an `Intl.DateTimeFormat` of them is
 */
const readDateTimeFormat = (
	locales,
	given,
	required,
	defaults,
	ownZone = undefined
) => {
	const requested = canonicalizeList(locales);
	const options = coerceOptions(given);
	readMatcher(options);
	const calendar = typeOption(options, "calendar");
	const numberingSystem = typeOption(options, "numberingSystem");
	const hour12 = flagOption(options, "hour12");
	let hourCycle = textOption(options, "hourCycle", [
		"h11",
		"h12",
		"h23",
		"h24"
	]);
	if (hour12 !== undefined) hourCycle = undefined;
	const { locale, values } = resolveLocale(requested, [
		{
			key: "ca",
			option: calendar,
			isKnown: (value) => isIn(CALENDARS, value)
		},
		{
			key: "hc",
			option: hour12 === undefined ? hourCycle : hour12 ? "h12" : "h23",
			isKnown: (value) => isIn(["h11", "h12", "h23", "h24"], value)
		},
		{ key: "nu", option: numberingSystem, isKnown: isNumberingSystem }
	]);
	const { timeZone } = options;
	let zone;
	if (ownZone !== undefined) {
		if (timeZone !== undefined) {
			throw new TypeError("The time zone is that of the ZonedDateTime");
		}
		zone = ownZone;
	} else {
		zone =
			timeZone === undefined
				? localZone()
				: toTimeZone(runtime.toText(timeZone));
	}
	const asked = noFields();
	let isExplicit = false;
	for (let i = 0; i < FIELDS.length; i++) {
		const { name, values: allowed } = FIELDS[i];
		asked[name] =
			allowed === undefined
				? numberValue(
						options.fractionalSecondDigits,
						1,
						3,
						"fractionalSecondDigits"
					)
				: textOption(options, name, allowed);
		if (asked[name] !== undefined) isExplicit = true;
	}
	textOption(options, "formatMatcher", ["basic", "best fit"]);
	const dateStyle = textOption(options, "dateStyle", STYLES);
	const timeStyle = textOption(options, "timeStyle", STYLES);
	const isStyled = dateStyle !== undefined || timeStyle !== undefined;
	if (isStyled) {
		if (isExplicit) {
			throw new TypeError(
				`Can't set option ${firstName(asked)} when ${dateStyle === undefined ? "timeStyle" : "dateStyle"} is used`
			);
		}
		if (
			(required === DATE && timeStyle !== undefined) ||
			(required === TIME && dateStyle !== undefined)
		) {
			throw new TypeError("Invalid option : timeStyle or dateStyle");
		}
	}
	return {
		locale,
		calendar: values[0] === undefined ? "gregory" : values[0],
		numberingSystem: values[2] === undefined ? "latn" : values[2],
		timeZone: zone,
		hourCycle: values[1] === undefined ? "h12" : values[1],
		given: asked,
		fields: isStyled
			? fieldsOfStyles(dateStyle, timeStyle)
			: /** @type {Fields} */ (chooseFields(asked, required, defaults, true)),
		dateStyle,
		timeStyle,
		format: undefined
	};
};

/**
 * @param {Fields} fields fields
 * @returns {string} the name of the first one there is
 */
const firstName = (fields) => {
	for (let i = 0; i < FIELDS.length; i++) {
		const { name } = FIELDS[i];
		if (fields[name] !== undefined) {
			return name === "fraction" ? "fractionalSecondDigits" : name;
		}
	}
	return "";
};

// The objects of `Temporal`, by the classes of `temporal-objects.js`

const TEMPORAL_INSTANT = 130;
const TEMPORAL_DATE = 131;
const TEMPORAL_TIME = 132;
const TEMPORAL_DATE_TIME = 133;
const TEMPORAL_YEAR_MONTH = 134;
const TEMPORAL_MONTH_DAY = 135;
const TEMPORAL_ZONED = 136;

/**
 * @param {unknown} value a value
 * @returns {number} its class, when it is one of `Temporal`'s that is a time, `0` for others
 */
const temporalClass = (value) => {
	const type = runtime.classOf(value);
	return type >= TEMPORAL_INSTANT && type <= TEMPORAL_ZONED ? type : 0;
};

/**
 * `ToDateTimeFormattable`.
 * @param {unknown} value what a method is given
 * @returns {unknown} an object of `Temporal`, or a number
 */
const toFormattable = (value) =>
	temporalClass(value) === 0 ? runtime.toNumber(value) : value;

/**
 * `HandleDateTimeValue`.
 * @param {DateTimeFormatData} data the format
 * @param {unknown} value what `toFormattable` gave
 * @returns {{ fields: Fields, moment: Moment }} what is written of it, and when it is
 */
const readValue = (data, value) => {
	const { fields, given, dateStyle, timeStyle, calendar, timeZone } = data;
	const type = temporalClass(value);
	if (type === 0) {
		const time = runtime.trunc(/** @type {number} */ (value)) + 0;
		if (!(time >= -LAST_TIME && time <= LAST_TIME)) {
			throw new RangeError("Invalid time value");
		}
		return { fields, moment: momentAt(timeZone, time) };
	}
	if (type === TEMPORAL_ZONED) {
		throw new TypeError(
			"A Temporal.ZonedDateTime is formatted by its own toLocaleString"
		);
	}
	const own = runtime.dataOf(value);
	const isStyled = dateStyle !== undefined || timeStyle !== undefined;
	if (type === TEMPORAL_INSTANT) {
		const time = own.days * DAY + runtime.floor(own.time / 1e6);
		return {
			fields: isStyled
				? fields
				: /** @type {Fields} */ (chooseFields(given, ANY, ANY, true)),
			moment: momentAt(timeZone, time)
		};
	}
	const ownCalendar =
		type === TEMPORAL_TIME ? calendar : runtime.extraOf(value);
	const isPart = type === TEMPORAL_YEAR_MONTH || type === TEMPORAL_MONTH_DAY;
	if (ownCalendar !== calendar && (isPart || ownCalendar !== "iso8601")) {
		throw new RangeError(
			`Calendar ${ownCalendar} does not match the format's, ${calendar}`
		);
	}
	const required =
		type === TEMPORAL_DATE
			? DATE
			: type === TEMPORAL_TIME
				? TIME
				: type === TEMPORAL_YEAR_MONTH
					? YEAR_MONTH
					: type === TEMPORAL_MONTH_DAY
						? MONTH_DAY
						: ANY;
	/** @type {Fields | undefined} */
	let chosen;
	if (!isStyled) {
		chosen = chooseFields(given, required, required, false);
	} else if (
		required === ANY ||
		(required === TIME ? timeStyle : dateStyle) !== undefined
	) {
		chosen = fieldsOfStyles(
			required === TIME ? undefined : dateStyle,
			required === ANY || required === TIME ? timeStyle : undefined
		);
		if (required === YEAR_MONTH) chosen = onlyOf(chosen, ["year", "month"]);
		if (required === MONTH_DAY) chosen = onlyOf(chosen, ["month", "day"]);
	}
	if (chosen === undefined) {
		throw new TypeError("The options ask for nothing the value has");
	}
	chosen.timeZoneName = undefined;
	const date =
		type === TEMPORAL_TIME
			? { year: 1970, month: 1, day: 1 }
			: type === TEMPORAL_DATE_TIME
				? own.date
				: own;
	const time =
		type === TEMPORAL_TIME
			? own
			: type === TEMPORAL_DATE_TIME
				? own.time
				: DAY * 5e5;
	const { year, month, day } = date;
	return {
		fields: chosen,
		moment: momentAt(
			"UTC",
			(dayOfMonth(year, month - 1) + day - 1) * DAY + runtime.floor(time / 1e6)
		)
	};
};

/**
 * @param {DateTimeFormatData} data the format
 * @param {unknown} date what a method is given
 * @returns {Part[]} the parts of what is written
 */
const partsOfDate = (data, date) => {
	const { fields, moment } = readValue(
		data,
		date === undefined ? runtime.now() : toFormattable(date)
	);
	return writeMoment(data, fields, moment, " ");
};

/**
 * @param {DateTimeFormatData} data the format
 * @param {unknown} startDate what a range starts with
 * @param {unknown} endDate what it ends with
 * @returns {Part[]} the parts of what is written
 */
const partsOfDateRange = (data, startDate, endDate) => {
	checkRange(startDate, endDate);
	const start = toFormattable(startDate);
	const end = toFormattable(endDate);
	if (
		temporalClass(start) !== temporalClass(end) ||
		temporalClass(start) === TEMPORAL_ZONED
	) {
		throw new TypeError(
			"A range is of two values of one class, not Temporal.ZonedDateTime"
		);
	}
	if (
		temporalClass(start) !== 0 &&
		temporalClass(start) !== TEMPORAL_INSTANT &&
		runtime.extraOf(start) !== runtime.extraOf(end)
	) {
		throw new RangeError("A range is of two values of one calendar");
	}
	const first = readValue(data, start);
	const second = readValue(data, end);
	return writeRange(data, first.fields, first.moment, second.moment);
};

const prototype = runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0);
runtime.DATE_TIME_FORMAT_PROTOTYPE(prototype);
const DateTimeFormatClass = defineClass(
	CLASS_DATE_TIME_FORMAT,
	0,
	function (locales = undefined, options = undefined) {
		const made = makeObject(CLASS_DATE_TIME_FORMAT, undefined, new.target);
		runtime.setData(made, readDateTimeFormat(locales, options, ANY, DATE));
		return new.target === undefined
			? chain(DateTimeFormatClass, this, made)
			: made;
	},
	prototype
);
defineMethods(prototype, {
	get format() {
		const data = unwrap(DateTimeFormatClass, this, CLASS_DATE_TIME_FORMAT);
		if (data.format === undefined) {
			data.format = nameless((date) => textOfParts(partsOfDate(data, date)));
		}
		return data.format;
	},
	formatRange(startDate, endDate) {
		const data = dataIn(this, CLASS_DATE_TIME_FORMAT);
		return textOfParts(partsOfDateRange(data, startDate, endDate));
	},
	formatRangeToParts(startDate, endDate) {
		const data = dataIn(this, CLASS_DATE_TIME_FORMAT);
		return objectsOfParts(partsOfDateRange(data, startDate, endDate));
	},
	formatToParts(date) {
		const data = dataIn(this, CLASS_DATE_TIME_FORMAT);
		return objectsOfParts(partsOfDate(data, date));
	},
	resolvedOptions() {
		const data = unwrap(DateTimeFormatClass, this, CLASS_DATE_TIME_FORMAT);
		const { fields, hourCycle, dateStyle, timeStyle } = data;
		const isStyled = dateStyle !== undefined || timeStyle !== undefined;
		const isTwelve = hourCycle === "h11" || hourCycle === "h12";
		const hasHour = fields.hour !== undefined;
		const isMinutePadded = hasHour || fields.second !== undefined;
		/**
		 * @param {string} name a field's name
		 * @returns {unknown} how it is written, `undefined` with a style
		 */
		const shown = (name) => {
			const value = fields[name];
			if (isStyled || value === undefined) return undefined;
			if (name === "hour" && !isTwelve) return "2-digit";
			if (name === "dayPeriod" && hasHour && !isTwelve) return undefined;
			if (name === "minute" && isMinutePadded) return "2-digit";
			if (name === "second" && fields.minute !== undefined) return "2-digit";
			return value;
		};
		return objectOf([
			"locale",
			data.locale,
			"calendar",
			data.calendar,
			"numberingSystem",
			data.numberingSystem,
			"timeZone",
			data.timeZone,
			"hourCycle",
			hasHour ? hourCycle : undefined,
			"hour12",
			hasHour ? isTwelve : undefined,
			"weekday",
			shown("weekday"),
			"era",
			shown("era"),
			"year",
			shown("year"),
			"month",
			shown("month"),
			"day",
			shown("day"),
			"dayPeriod",
			shown("dayPeriod"),
			"hour",
			shown("hour"),
			"minute",
			shown("minute"),
			"second",
			shown("second"),
			"fractionalSecondDigits",
			shown("fraction"),
			"timeZoneName",
			shown("timeZoneName"),
			"dateStyle",
			dateStyle,
			"timeStyle",
			timeStyle
		]);
	}
});

module.exports = {
	ANY,
	DATE,
	DateTimeFormatClass,
	TIME,
	ZONED,
	partsOfDate,
	readDateTimeFormat
};
