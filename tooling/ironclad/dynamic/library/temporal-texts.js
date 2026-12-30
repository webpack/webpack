/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * How `Temporal` reads and writes text: the dates, times, offsets, annotations
 * and durations of ISO 8601 and RFC 9557.
 */

const { RangeError } = require("./errors");
const {
	daysInMonth,
	findCalendar,
	twoDigits
} = require("./temporal-calendars");
const { DIGITS_AUTO, DIGITS_NONE } = require("./temporal-options");

/** @import { IsoDate } from "./temporal-calendars.js" */

const HOUR_LENGTH = 36e11;
const MINUTE_LENGTH = 6e10;
const SECOND_LENGTH = 1e9;

const PLUS = 43;
const COMMA = 44;
const MINUS = 45;
const POINT = 46;
const SLASH = 47;
const COLON = 58;
const EQUALS = 61;
const OPENING = 91;
const CLOSING = 93;
const EXCLAMATION = 33;
const UNDERSCORE = 95;
const SPACE = 32;
// Letters, as lower case.
const LETTER_D = 100;
const LETTER_H = 104;
const LETTER_M = 109;
const LETTER_P = 112;
const LETTER_S = 115;
const LETTER_T = 116;
const LETTER_W = 119;
const LETTER_Y = 121;
const LETTER_Z = 122;

// What a text may be.
const IS_ZONED = 1;
const IS_PLAIN = 2;
const IS_INSTANT = 4;
const IS_TIME = 8;
const IS_YEAR_MONTH = 16;
const IS_MONTH_DAY = 32;
const IS_ANY =
	IS_ZONED | IS_PLAIN | IS_INSTANT | IS_TIME | IS_YEAR_MONTH | IS_MONTH_DAY;

const NO_YEAR = 1972;

/**
 * What a text says.
 * @typedef {object} ParsedText
 * @property {IsoDate} date its date, the first of a month without a day, in 1972 without a year
 * @property {number | undefined} time the nanoseconds of the day, `undefined` for no time
 * @property {boolean} isUtc whether it has a `Z`
 * @property {string | undefined} offset how far from UTC it is
 * @property {string | undefined} zone the time zone it is annotated with
 * @property {string | undefined} calendar the calendar it is annotated with
 */

/**
 * @typedef {object} TextReader
 * @property {string} text the text
 * @property {number} at the place of the next unit
 */

/**
 * @param {TextReader} reader a reader
 * @returns {number} the next unit, a letter as lower case, `0` at the end
 */
const peekUnit = ({ text, at }) => {
	if (at >= text.length) return 0;
	const unit = runtime.unitAt(text, at);
	return unit >= 65 && unit <= 90 ? unit + 32 : unit;
};

/**
 * @param {TextReader} reader a reader, which steps past the unit
 * @param {number} unit a unit, a letter as lower case
 * @returns {boolean} whether it comes next
 */
const skipUnit = (reader, unit) => {
	if (peekUnit(reader) !== unit) return false;
	reader.at++;
	return true;
};

/**
 * @param {number} unit a unit
 * @returns {boolean} whether it is a digit
 */
const isDigit = (unit) => unit >= 48 && unit <= 57;

/**
 * @param {TextReader} reader a reader, which steps past the digits
 * @param {number} count how many there must be
 * @returns {number} the number they are, `-1` when there are not that many
 */
const readDigits = (reader, count) => {
	let number = 0;
	for (let i = 0; i < count; i++) {
		const unit = peekUnit(reader);
		if (!isDigit(unit)) return -1;
		number = number * 10 + unit - 48;
		reader.at++;
	}
	return number;
};

/**
 * @param {TextReader} reader a reader, which steps past the fraction
 * @returns {number} the billionths after a point or comma, `0` for none, `-1` for wrong ones
 */
const readFraction = (reader) => {
	const unit = peekUnit(reader);
	if (unit !== POINT && unit !== COMMA) return 0;
	reader.at++;
	const start = reader.at;
	let number = 0;
	while (isDigit(peekUnit(reader))) {
		number = number * 10 + peekUnit(reader) - 48;
		reader.at++;
	}
	const count = reader.at - start;
	if (count === 0 || count > 9) return -1;
	for (let i = count; i < 9; i++) number *= 10;
	return number;
};

/**
 * @param {TextReader} reader a reader, which steps past the year
 * @returns {number | undefined} the year
 */
const readYear = (reader) => {
	const isNegative = skipUnit(reader, MINUS);
	const isSigned = isNegative || skipUnit(reader, PLUS);
	const year = readDigits(reader, isSigned ? 6 : 4);
	return year === -1 || (isNegative && year === 0)
		? undefined
		: isNegative
			? -year
			: year;
};

/**
 * @param {TextReader} reader a reader, which steps past the date
 * @returns {IsoDate | undefined} the date
 */
const readDate = (reader) => {
	const year = readYear(reader);
	if (year === undefined) return undefined;
	const isLong = skipUnit(reader, MINUS);
	const month = readDigits(reader, 2);
	if (isLong && !skipUnit(reader, MINUS)) return undefined;
	const day = readDigits(reader, 2);
	return month < 1 || month > 12 || day < 1 || day > daysInMonth(year, month)
		? undefined
		: { year, month, day };
};

/**
 * Reads hours, then minutes and seconds with or without colons.
 * @param {TextReader} reader a reader, which steps past them
 * @param {number} last the last second there is
 * @param {boolean} hasSeconds whether there may be seconds
 * @returns {{ time: number, isExact: boolean } | undefined} them in nanoseconds, and whether there were seconds
 */
const readClock = (reader, last, hasSeconds) => {
	const hours = readDigits(reader, 2);
	if (hours === -1 || hours > 23) return undefined;
	let time = hours * HOUR_LENGTH;
	const isLong = skipUnit(reader, COLON);
	if (!isLong && !isDigit(peekUnit(reader))) return { time, isExact: false };
	const minutes = readDigits(reader, 2);
	if (minutes === -1 || minutes > 59) return undefined;
	time += minutes * MINUTE_LENGTH;
	if (
		!hasSeconds ||
		(isLong ? !skipUnit(reader, COLON) : !isDigit(peekUnit(reader)))
	) {
		return { time, isExact: false };
	}
	const seconds = readDigits(reader, 2);
	if (seconds === -1 || seconds > last) return undefined;
	const fraction = readFraction(reader);
	if (fraction === -1) return undefined;
	// A leap second is the one before it.
	time += (seconds === 60 ? 59 : seconds) * SECOND_LENGTH + fraction;
	return { time, isExact: true };
};

/**
 * What an offset says.
 * @typedef {object} ParsedOffset
 * @property {number} time how many nanoseconds after UTC it is
 * @property {boolean} isExact whether it has seconds
 */

/**
 * @param {TextReader} reader a reader, which steps past the offset
 * @param {boolean} hasSeconds whether it may have seconds
 * @returns {ParsedOffset | undefined} the offset
 */
const readOffset = (reader, hasSeconds) => {
	const isNegative = skipUnit(reader, MINUS);
	if (!isNegative && !skipUnit(reader, PLUS)) return undefined;
	const clock = readClock(reader, 59, hasSeconds);
	if (clock === undefined) return undefined;
	return {
		time: isNegative ? 0 - clock.time : clock.time,
		isExact: clock.isExact
	};
};

/**
 * @param {string} text a text
 * @param {boolean} hasSeconds whether it may have seconds
 * @returns {ParsedOffset | undefined} the offset it is, all of it
 */
const parseOffset = (text, hasSeconds) => {
	const reader = { text, at: 0 };
	const offset = readOffset(reader, hasSeconds);
	return reader.at === text.length ? offset : undefined;
};

/**
 * @param {string} text a text
 * @returns {boolean} whether it is written as a time zone's name is
 */
const isZoneName = (text) => {
	let isStart = true;
	for (let i = 0; i < text.length; i++) {
		const unit = runtime.unitAt(text, i);
		if (unit === SLASH) {
			if (isStart) return false;
			isStart = true;
			continue;
		}
		const lower = unit | 32;
		if (
			!(lower >= 97 && lower <= 122) &&
			unit !== POINT &&
			unit !== UNDERSCORE &&
			(isStart || (!isDigit(unit) && unit !== PLUS && unit !== MINUS))
		) {
			return false;
		}
		isStart = false;
	}
	return !isStart;
};

/**
 * @param {string} text a text
 * @returns {boolean} whether it is written as an annotation's value is: letters and digits, with a hyphen between them
 */
const isAnnotationValue = (text) => {
	let isStart = true;
	for (let i = 0; i < text.length; i++) {
		const unit = runtime.unitAt(text, i);
		const lower = unit | 32;
		if (unit === MINUS && !isStart) {
			isStart = true;
		} else if (isDigit(unit) || (lower >= 97 && lower <= 122)) {
			isStart = false;
		} else {
			return false;
		}
	}
	return !isStart;
};

/**
 * @param {string} text a text
 * @returns {boolean} whether it is written as an annotation's key is
 */
const isAnnotationKey = (text) => {
	for (let i = 0; i < text.length; i++) {
		const unit = runtime.unitAt(text, i);
		if (
			!(unit >= 97 && unit <= 122) &&
			unit !== UNDERSCORE &&
			(i === 0 || (!isDigit(unit) && unit !== MINUS))
		) {
			return false;
		}
	}
	return text.length > 0;
};

/**
 * Reads the annotations, up to the text's end.
 * @param {TextReader} reader a reader
 * @param {ParsedText} parsed where the time zone and calendar go
 * @returns {boolean} whether they are right
 */
const readAnnotations = (reader, parsed) => {
	const { text } = reader;
	const isCritical = () => {
		reader.at++;
		return skipUnit(reader, EXCLAMATION);
	};
	let isFirst = true;
	let calendars = 0;
	let isAnyCritical = false;
	while (peekUnit(reader) === OPENING) {
		const isMarked = isCritical();
		const start = reader.at;
		let equals = -1;
		while (peekUnit(reader) !== CLOSING) {
			if (reader.at === text.length) return false;
			if (equals === -1 && peekUnit(reader) === EQUALS) equals = reader.at;
			reader.at++;
		}
		const end = reader.at++;
		if (equals === -1) {
			// A time zone comes first, and once.
			const zone = runtime.sliceText(text, start, end);
			if (
				!isFirst ||
				(!isZoneName(zone) && parseOffset(zone, false) === undefined)
			) {
				return false;
			}
			parsed.zone = zone;
		} else {
			const key = runtime.sliceText(text, start, equals);
			const value = runtime.sliceText(text, equals + 1, end);
			if (!isAnnotationKey(key) || !isAnnotationValue(value)) return false;
			if (key === "u-ca") {
				if (calendars++ === 0) parsed.calendar = value;
				if (isMarked) isAnyCritical = true;
			} else if (isMarked) {
				return false;
			}
		}
		isFirst = false;
	}
	return reader.at === text.length && !(calendars > 1 && isAnyCritical);
};

/**
 * @param {IsoDate} date a date
 * @returns {ParsedText} what a text says with nothing else read yet
 */
const newParsed = (date) => ({
	date,
	time: undefined,
	isUtc: false,
	offset: undefined,
	zone: undefined,
	calendar: undefined
});

/**
 * Reads a time, then what follows it.
 * @param {TextReader} reader a reader at the time
 * @param {ParsedText} parsed where they go
 * @returns {boolean} whether they are right
 */
const readRest = (reader, parsed) => {
	const clock = readClock(reader, 60, true);
	if (clock === undefined) return false;
	parsed.time = clock.time;
	if (skipUnit(reader, LETTER_Z)) {
		parsed.isUtc = true;
	} else {
		const start = reader.at;
		if (readOffset(reader, true) !== undefined) {
			parsed.offset = runtime.sliceText(reader.text, start, reader.at);
		} else if (reader.at !== start) {
			return false;
		}
	}
	return readAnnotations(reader, parsed);
};

/**
 * @param {string} text a text
 * @returns {ParsedText | undefined} what it says, with a date and maybe a time
 */
const parseDateTime = (text) => {
	const reader = { text, at: 0 };
	const date = readDate(reader);
	if (date === undefined) return undefined;
	const parsed = newParsed(date);
	const unit = peekUnit(reader);
	if (unit === LETTER_T || unit === SPACE) {
		reader.at++;
		return readRest(reader, parsed) ? parsed : undefined;
	}
	return readAnnotations(reader, parsed) ? parsed : undefined;
};

/**
 * @param {string} text a text
 * @returns {ParsedText | undefined} what it says, as a year and a month
 */
const parseYearMonth = (text) => {
	const reader = { text, at: 0 };
	const year = readYear(reader);
	if (year === undefined) return undefined;
	skipUnit(reader, MINUS);
	const month = readDigits(reader, 2);
	if (month < 1 || month > 12) return undefined;
	const parsed = newParsed({ year, month, day: 1 });
	return readAnnotations(reader, parsed) ? parsed : undefined;
};

/**
 * @param {string} text a text
 * @returns {ParsedText | undefined} what it says, as a month and a day
 */
const parseMonthDay = (text) => {
	const reader = { text, at: 0 };
	if (skipUnit(reader, MINUS) && !skipUnit(reader, MINUS)) return undefined;
	const month = readDigits(reader, 2);
	skipUnit(reader, MINUS);
	const day = readDigits(reader, 2);
	if (month < 1 || month > 12 || day < 1 || day > daysInMonth(NO_YEAR, month)) {
		return undefined;
	}
	const parsed = newParsed({ year: NO_YEAR, month, day });
	return readAnnotations(reader, parsed) ? parsed : undefined;
};

/**
 * @param {string} text a text
 * @returns {ParsedText | undefined} what it says, as a time without a date
 */
const parseTime = (text) => {
	const reader = { text, at: 0 };
	const isMarked = skipUnit(reader, LETTER_T);
	const parsed = newParsed({ year: NO_YEAR, month: 1, day: 1 });
	if (!readRest(reader, parsed) || parsed.isUtc) return undefined;
	// What a year and month, or a month and day, could be needs the `T`.
	return isMarked ||
		(parseYearMonth(text) === undefined && parseMonthDay(text) === undefined)
		? parsed
		: undefined;
};

/**
 * `ParseISODateTime`.
 * @param {string} text a text
 * @param {number} allowed what it may be, `IS_*`
 * @returns {ParsedText | undefined} what it says, `undefined` when it is none of those
 */
const parseText = (text, allowed) => {
	const parsed = parseDateTime(text);
	if (parsed !== undefined) {
		const { time, isUtc, offset, zone } = parsed;
		if (
			((allowed & IS_ZONED) !== 0 && zone !== undefined) ||
			((allowed & (IS_PLAIN | IS_YEAR_MONTH | IS_MONTH_DAY)) !== 0 && !isUtc) ||
			((allowed & IS_INSTANT) !== 0 && (isUtc || offset !== undefined)) ||
			((allowed & IS_TIME) !== 0 && time !== undefined && !isUtc)
		) {
			return parsed;
		}
	}
	let short;
	if ((allowed & IS_TIME) !== 0) short = parseTime(text);
	if (short !== undefined) return short;
	if ((allowed & IS_YEAR_MONTH) !== 0) short = parseYearMonth(text);
	if (short === undefined && (allowed & IS_MONTH_DAY) !== 0) {
		short = parseMonthDay(text);
	}
	// Which day or year that is, only ISO 8601 says.
	return short === undefined ||
		short.calendar === undefined ||
		runtime.lowerText(short.calendar) === "iso8601"
		? short
		: undefined;
};

/**
 * `ParseISODateTime`.
 * @param {string} text a text
 * @param {number} allowed what it may be, `IS_*`
 * @returns {ParsedText} what it says
 */
const requireText = (text, allowed) => {
	const parsed = parseText(text, allowed);
	if (parsed === undefined) throw new RangeError(`Cannot parse: ${text}`);
	return parsed;
};

/**
 * `ParseTemporalCalendarString`, then `CanonicalizeCalendar`.
 * @param {string} text a calendar's name, or a text that may name one
 * @returns {string} its identifier
 */
const calendarOfText = (text) => {
	const known = findCalendar(text);
	if (known !== undefined) return known;
	const parsed = parseText(text, IS_ANY);
	const found =
		parsed === undefined
			? undefined
			: parsed.calendar === undefined
				? "iso8601"
				: findCalendar(parsed.calendar);
	if (found === undefined) throw new RangeError(`Invalid calendar: ${text}`);
	return found;
};

/**
 * A duration's parts, all of one sign.
 * @typedef {object} DurationParts
 * @property {number} years years
 * @property {number} months months
 * @property {number} weeks weeks
 * @property {number} days days
 * @property {number} hours hours
 * @property {number} minutes minutes
 * @property {number} seconds seconds
 * @property {number} milliseconds milliseconds
 * @property {number} microseconds microseconds
 * @property {number} nanoseconds nanoseconds
 */

const DATE_LETTERS = [LETTER_Y, LETTER_M, LETTER_W, LETTER_D];
const DATE_PARTS = ["years", "months", "weeks", "days"];
const TIME_LETTERS = [LETTER_H, LETTER_M, LETTER_S];
const TIME_PARTS = ["hours", "minutes", "seconds"];
const TIME_LENGTHS = [3600, 60, 1];

/**
 * `ParseTemporalDurationString`.
 * @param {string} text a text
 * @returns {DurationParts | undefined} the duration
 */
const parseDuration = (text) => {
	const reader = { text, at: 0 };
	const sign = skipUnit(reader, MINUS) ? -1 : 1;
	if (sign === 1) skipUnit(reader, PLUS);
	if (!skipUnit(reader, LETTER_P)) return undefined;
	/** @type {DurationParts} */
	const parts = {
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
	};
	let letters = DATE_LETTERS;
	let names = DATE_PARTS;
	let next = 0;
	let isEmpty = true;
	for (;;) {
		if (names === DATE_PARTS && skipUnit(reader, LETTER_T)) {
			letters = TIME_LETTERS;
			names = TIME_PARTS;
			next = 0;
			isEmpty = true;
		}
		if (reader.at === text.length) return isEmpty ? undefined : parts;
		const start = reader.at;
		while (isDigit(peekUnit(reader))) reader.at++;
		if (reader.at === start) return undefined;
		const count = runtime.parseDecimalText(
			runtime.sliceText(text, start, reader.at)
		);
		const point = reader.at;
		const fraction = readFraction(reader);
		const hasFraction = reader.at !== point;
		if (fraction === -1 || (hasFraction && names === DATE_PARTS)) {
			return undefined;
		}
		while (next < letters.length && !skipUnit(reader, letters[next])) next++;
		if (next === letters.length) return undefined;
		parts[names[next]] = count * sign + 0;
		isEmpty = false;
		if (hasFraction) {
			// Only the last part has one, which the smaller ones hold.
			if (reader.at !== text.length) return undefined;
			let left = fraction * TIME_LENGTHS[next];
			const take = (/** @type {number} */ length) => {
				const whole = runtime.floor(left / length);
				left -= whole * length;
				return whole * sign + 0;
			};
			if (next === 0) parts.minutes = take(MINUTE_LENGTH);
			if (next <= 1) parts.seconds = take(SECOND_LENGTH);
			parts.milliseconds = take(1e6);
			parts.microseconds = take(1e3);
			parts.nanoseconds = take(1);
			return parts;
		}
		next++;
	}
};

// Writing

/**
 * @param {number} number a number, not negative
 * @param {number} count how many digits it has
 * @returns {string} it with zeros before it
 */
const padded = (number, count) => {
	const text = `${number}`;
	return text.length < count
		? runtime.repeatText("0", count - text.length) + text
		: text;
};

/**
 * @param {number} year a year
 * @returns {string} it with four digits, or six and a sign
 */
const yearText = (year) =>
	year >= 0 && year <= 9999
		? padded(year, 4)
		: `${year < 0 ? "-" : "+"}${padded(year < 0 ? -year : year, 6)}`;

/**
 * @param {IsoDate} date a date
 * @returns {string} it as ISO 8601 writes it
 */
const dateText = ({ year, month, day }) =>
	`${yearText(year)}-${twoDigits(month)}-${twoDigits(day)}`;

/**
 * @param {number} fraction billionths of a second
 * @param {number} digits how many digits to write, `DIGITS_AUTO` for as many as needed
 * @returns {string} them after a point, or nothing
 */
const fractionText = (fraction, digits) => {
	if (digits === 0 || (digits === DIGITS_AUTO && fraction === 0)) return "";
	const text = padded(fraction, 9);
	let end = digits;
	if (digits === DIGITS_AUTO) {
		end = 9;
		while (runtime.unitAt(text, end - 1) === 48) end--;
	}
	return `.${runtime.sliceText(text, 0, end)}`;
};

/**
 * @param {number} time the nanoseconds of a day
 * @param {number} digits how many digits seconds have after the point, or one of `DIGITS_*`
 * @returns {string} it as ISO 8601 writes it
 */
const timeText = (time, digits) => {
	const hours = runtime.floor(time / HOUR_LENGTH);
	const minutes = runtime.floor(time / MINUTE_LENGTH) % 60;
	const text = `${twoDigits(hours)}:${twoDigits(minutes)}`;
	if (digits === DIGITS_NONE) return text;
	const left = time % MINUTE_LENGTH;
	const seconds = runtime.floor(left / SECOND_LENGTH);
	return `${text}:${twoDigits(seconds)}${fractionText(left % SECOND_LENGTH, digits)}`;
};

/**
 * @param {number} offset nanoseconds after UTC
 * @returns {string} it as ISO 8601 writes it
 */
const offsetText = (offset) => {
	const size = offset < 0 ? -offset : offset;
	return `${offset < 0 ? "-" : "+"}${timeText(size, size % MINUTE_LENGTH === 0 ? DIGITS_NONE : DIGITS_AUTO)}`;
};

const CALENDAR_AUTO = 0;
const CALENDAR_ALWAYS = 1;
const CALENDAR_NEVER = 2;
const CALENDAR_CRITICAL = 3;

/**
 * @param {string} calendar a calendar
 * @param {number} show when to write it, `CALENDAR_*`
 * @returns {string} its annotation, or nothing
 */
const calendarText = (calendar, show) =>
	show === CALENDAR_NEVER || (show === CALENDAR_AUTO && calendar === "iso8601")
		? ""
		: `[${show === CALENDAR_CRITICAL ? "!" : ""}u-ca=${calendar}]`;

module.exports = {
	CALENDAR_ALWAYS,
	CALENDAR_AUTO,
	CALENDAR_CRITICAL,
	IS_ANY,
	IS_INSTANT,
	IS_MONTH_DAY,
	IS_PLAIN,
	IS_TIME,
	IS_YEAR_MONTH,
	IS_ZONED,
	calendarOfText,
	calendarText,
	dateText,
	fractionText,
	isZoneName,
	offsetText,
	parseDuration,
	parseOffset,
	parseText,
	requireText,
	timeText,
	yearText
};
