/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `Date`. The host tells the time and how far local time is from UTC at one; a
 * text is read as V8 does, by the specification's format, then by its own rules
 * for the many others there are.
 */

const {
	CONFIGURABLE,
	HIDDEN,
	defineConstructor,
	defineMethods,
	defineValue
} = require("./define");
const { RangeError, TypeError, showPlain } = require("./errors");

const CLASS_DATE = 105;
const DATE_PROTOTYPE = 267;
const DAY = 86400000;
const HOUR = 3600000;
const MINUTE = 60000;
const SECOND = 1000;
const NOT_A_NUMBER = 0 / 0;
const LAST_TIME = 8.64e15;
const HINT_DEFAULT = 0;
const HINT_NUMBER = 1;
const HINT_STRING = 2;
const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTH_NAMES = [
	"Jan",
	"Feb",
	"Mar",
	"Apr",
	"May",
	"Jun",
	"Jul",
	"Aug",
	"Sep",
	"Oct",
	"Nov",
	"Dec"
];

const prototype = runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0);
runtime.DATE_PROTOTYPE(prototype);

// The calendar

/**
 * The day a month starts on, by years that start in March, so that a leap day
 * is a year's last.
 * @param {number} year a year
 * @param {number} month a month of it, from `0`
 * @returns {number} how many days after 1970 started it does
 */
const dayOfMonth = (year, month) => {
	const isEarly = month < 2;
	const from = isEarly ? year - 1 : year;
	const era = runtime.floor(from / 400);
	const yearOfEra = from - era * 400;
	const dayOfYear = runtime.floor(
		(153 * (isEarly ? month + 10 : month - 2) + 2) / 5
	);
	return (
		era * 146097 +
		yearOfEra * 365 +
		runtime.floor(yearOfEra / 4) -
		runtime.floor(yearOfEra / 100) +
		dayOfYear -
		719468
	);
};

/**
 * A time's parts.
 * @typedef {object} Parts
 * @property {number} year its year
 * @property {number} month its month, from `0`
 * @property {number} date its day of that month, from `1`
 * @property {number} day its day of the week, from `0`, a Sunday
 * @property {number} time how many milliseconds of its day have passed
 */

/**
 * @param {number} time milliseconds since 1970 started
 * @returns {Parts} its parts
 */
const partsOf = (time) => {
	const days = runtime.floor(time / DAY);
	const shifted = days + 719468;
	const era = runtime.floor(shifted / 146097);
	const dayOfEra = shifted - era * 146097;
	const yearOfEra = runtime.floor(
		(dayOfEra -
			runtime.floor(dayOfEra / 1460) +
			runtime.floor(dayOfEra / 36524) -
			runtime.floor(dayOfEra / 146096)) /
			365
	);
	const dayOfYear =
		dayOfEra -
		(365 * yearOfEra +
			runtime.floor(yearOfEra / 4) -
			runtime.floor(yearOfEra / 100));
	const place = runtime.floor((5 * dayOfYear + 2) / 153);
	const month = place < 10 ? place + 2 : place - 10;
	const day = days + 4 - runtime.floor((days + 4) / 7) * 7;
	return {
		year: yearOfEra + era * 400 + (month < 2 ? 1 : 0),
		month,
		date: dayOfYear - runtime.floor((153 * place + 2) / 5) + 1,
		day,
		time: time - days * DAY
	};
};

/**
 * @param {number} time milliseconds of a day
 * @param {number} unit how many one of what is wanted has
 * @param {number} count how many of those the next larger one has
 * @returns {number} how many there are past the larger ones
 */
const partOf = (time, unit, count) => runtime.floor(time / unit) % count;

/**
 * @param {number} number a number
 * @returns {boolean} whether it is finite
 */
const isFinite = (number) => number - number === 0;

/**
 * @param {number} number a finite number
 * @returns {number} it without its fraction
 */
const truncate = (number) => runtime.trunc(number) + 0;

/**
 * `MakeTime`.
 * @param {number} hours hours
 * @param {number} minutes minutes
 * @param {number} seconds seconds
 * @param {number} milliseconds milliseconds
 * @returns {number} all of them in milliseconds
 */
const makeTime = (hours, minutes, seconds, milliseconds) => {
	if (
		!isFinite(hours) ||
		!isFinite(minutes) ||
		!isFinite(seconds) ||
		!isFinite(milliseconds)
	) {
		return NOT_A_NUMBER;
	}
	return (
		truncate(hours) * HOUR +
		truncate(minutes) * MINUTE +
		truncate(seconds) * SECOND +
		truncate(milliseconds)
	);
};

/**
 * `MakeDay`.
 * @param {number} year a year
 * @param {number} month a month, from `0`, that may be of another year
 * @param {number} date a day, from `1`, that may be of another month
 * @returns {number} how many days after 1970 started it is
 */
const makeDay = (year, month, date) => {
	if (!isFinite(year) || !isFinite(month) || !isFinite(date)) {
		return NOT_A_NUMBER;
	}
	const months = truncate(month);
	const years = truncate(year) + runtime.floor(months / 12);
	if (years > 400000 || years < -400000) return NOT_A_NUMBER;
	return (
		dayOfMonth(years, months - runtime.floor(months / 12) * 12) +
		truncate(date) -
		1
	);
};

/**
 * `MakeDate`.
 * @param {number} day days after 1970 started
 * @param {number} time milliseconds of that day
 * @returns {number} both in milliseconds
 */
const makeDate = (day, time) => {
	const whole = day * DAY + time;
	return isFinite(whole) ? whole : NOT_A_NUMBER;
};

/**
 * `MakeFullYear`.
 * @param {number} year a year
 * @returns {number} it, one of the last century when it has two digits
 */
const makeFullYear = (year) => {
	if (year !== year) return year;
	const whole = runtime.toInteger(year);
	return whole >= 0 && whole <= 99 ? 1900 + whole : whole;
};

/**
 * `TimeClip`.
 * @param {number} time a time
 * @returns {number} it as a `Date` holds it, a NaN when that is too far off
 */
const clip = (time) =>
	time >= -LAST_TIME && time <= LAST_TIME ? truncate(time) : NOT_A_NUMBER;

/**
 * @param {number} time a time
 * @returns {number} how many milliseconds local time is ahead of UTC then
 */
const offsetAt = (time) =>
	runtime.floor(runtime.zoneOffset(time) * MINUTE + 0.5);

/**
 * `LocalTime`.
 * @param {number} time a time
 * @returns {number} it as clocks show it
 */
const toLocal = (time) => time + offsetAt(time);

/**
 * `UTC`: of a time clocks show twice, the first, and of one they skip, the one
 * they would show without that.
 * @param {number} local a time as clocks show it
 * @returns {number} the time
 */
const fromLocal = (local) => {
	if (!(local >= -LAST_TIME - DAY && local <= LAST_TIME + DAY)) {
		return NOT_A_NUMBER;
	}
	const before = offsetAt(local - DAY);
	const first = local - before;
	if (offsetAt(first) === before) return first;
	const after = offsetAt(local + DAY);
	const second = local - after;
	return offsetAt(second) === after ? second : first;
};

// Reading a text

// What a word means: a month, half a day, a zone or the `T` before a time.
const WORD_NONE = 0;
const WORD_MONTH = 1;
const WORD_HALF = 2;
const WORD_ZONE = 3;
const WORD_TIME = 4;
const WORDS = runtime.newObject(null, 0);
for (let i = 0; i < 12; i++) {
	WORDS[runtime.lowerText(MONTH_NAMES[i])] = { type: WORD_MONTH, value: i + 1 };
}
WORDS.am = { type: WORD_HALF, value: 0 };
WORDS.pm = { type: WORD_HALF, value: 12 };
WORDS.ut = { type: WORD_ZONE, value: 0 };
WORDS.utc = { type: WORD_ZONE, value: 0 };
WORDS.z = { type: WORD_ZONE, value: 0 };
WORDS.gmt = { type: WORD_ZONE, value: 0 };
WORDS.cdt = { type: WORD_ZONE, value: -5 };
WORDS.cst = { type: WORD_ZONE, value: -6 };
WORDS.edt = { type: WORD_ZONE, value: -4 };
WORDS.est = { type: WORD_ZONE, value: -5 };
WORDS.mdt = { type: WORD_ZONE, value: -6 };
WORDS.mst = { type: WORD_ZONE, value: -7 };
WORDS.pdt = { type: WORD_ZONE, value: -7 };
WORDS.pst = { type: WORD_ZONE, value: -8 };
WORDS.t = { type: WORD_TIME, value: 0 };

const IS_END = 0;
const IS_NUMBER = 1;
const IS_SYMBOL = 2;
const IS_WORD = 3;
const IS_SPACE = 4;
const IS_OTHER = 5;
const PLUS = 43;
const MINUS = 45;
const POINT = 46;
const COLON = 58;
const CLOSING = 41;

/**
 * A part of a text: a number, a word, white space, or a unit with a meaning.
 * @typedef {object} Token
 * @property {number} kind one of `IS_*`
 * @property {number} value a number's value, a symbol's unit, or what a word stands for
 * @property {number} length how many units it has
 * @property {number} type what a word means, one of `WORD_*`
 */

/**
 * What is read of a text so far.
 * @typedef {object} Reader
 * @property {string} text the text
 * @property {number} at the place after `next`
 * @property {Token} next the token that comes next
 * @property {number[]} days the numbers of the date
 * @property {number} month a month given by name, `0` for none
 * @property {number[]} times the numbers of the time
 * @property {number} half what `PM` adds, `-1` without it or `AM`
 * @property {number} sign the zone's sign, `0` for no zone
 * @property {number} hours the zone's hours, `-1` for none
 * @property {number} minutes the zone's minutes, `-1` for none
 */

/**
 * @param {string} text a text
 * @param {number} at a place in it
 * @returns {number} the unit there, `0` past its end
 */
const unitAt = (text, at) => (at < text.length ? runtime.unitAt(text, at) : 0);

/**
 * @param {number} unit a unit
 * @returns {boolean} whether it is white space or ends a line
 */
const isSpace = (unit) =>
	unit === 32 ||
	(unit >= 9 && unit <= 13) ||
	(unit > 127 && runtime.trimText(runtime.textOfPoint(unit), 3) === "");

/**
 * Reads the next token.
 * @param {Reader} reader the reader, which steps past it
 * @returns {Token} it
 */
const scan = (reader) => {
	const { text, at } = reader;
	const start = at;
	const unit = unitAt(text, at);
	let end = at;
	let kind = IS_OTHER;
	let value = 0;
	let type = WORD_NONE;
	if (at >= text.length) {
		kind = IS_END;
	} else if (unit >= 48 && unit <= 57) {
		kind = IS_NUMBER;
		while (unitAt(text, end) === 48) end++;
		// Past nine digits the rest is left out.
		const last = end + 9;
		for (;;) {
			const digit = unitAt(text, end) - 48;
			if (digit < 0 || digit > 9) break;
			if (end < last) value = value * 10 + digit;
			end++;
		}
	} else if (
		unit === COLON ||
		unit === MINUS ||
		unit === PLUS ||
		unit === POINT ||
		unit === CLOSING
	) {
		kind = IS_SYMBOL;
		value = unit;
		end++;
	} else if (isSpace(unit)) {
		kind = IS_SPACE;
		end++;
	} else if (unit >= 65) {
		kind = IS_WORD;
		while (unitAt(text, end) >= 65 && !isSpace(unitAt(text, end))) end++;
		const length = end - at;
		const word =
			WORDS[
				runtime.lowerText(
					runtime.sliceText(text, at, length > 3 ? at + 3 : end)
				)
			];
		if (word !== undefined && (length <= 3 || word.type === WORD_MONTH)) {
			({ type, value } = word);
		}
	} else if (unit === 40) {
		let depth = 0;
		do {
			const inside = unitAt(text, end++);
			if (inside === 40) depth++;
			else if (inside === CLOSING) depth--;
		} while (depth > 0 && end < text.length);
	} else {
		end++;
	}
	reader.at = end;
	return { kind, value, length: end - start, type };
};

/**
 * @param {Reader} reader a reader
 * @returns {Token} the token that came next
 */
const step = (reader) => {
	const { next } = reader;
	reader.next = scan(reader);
	return next;
};

/**
 * @param {Token} token a token
 * @param {number} unit a unit with a meaning
 * @returns {boolean} whether it is that one
 */
const isSymbol = (token, unit) =>
	token.kind === IS_SYMBOL && token.value === unit;

/**
 * @param {Token} token a token
 * @returns {boolean} whether it is `+` or `-`
 */
const isSign = (token) => isSymbol(token, PLUS) || isSymbol(token, MINUS);

/**
 * @param {Reader} reader a reader
 * @param {number} unit a unit with a meaning
 * @returns {boolean} whether it came next, stepped past
 */
const skip = (reader, unit) => {
	if (!isSymbol(reader.next, unit)) return false;
	step(reader);
	return true;
};

/**
 * @param {Reader} reader a reader
 * @param {number} length how many digits a number must have
 * @param {number} first the least it may be
 * @param {number} last the most
 * @returns {number} the number that came next, stepped past; `-1` when it is none of those
 */
const readFixed = (reader, length, first, last) => {
	const { next } = reader;
	if (
		next.kind !== IS_NUMBER ||
		next.length !== length ||
		next.value < first ||
		next.value > last
	) {
		return -1;
	}
	step(reader);
	return next.value;
};

/**
 * @param {Token} token a number after a point
 * @returns {number} it as milliseconds
 */
const toMilliseconds = ({ value, length }) => {
	if (length === 1) return value * 100;
	if (length === 2) return value * 10;
	let whole = value;
	for (let i = length > 9 ? 9 : length; i > 3; i--) {
		whole = runtime.floor(whole / 10);
	}
	return whole;
};

/**
 * @param {Token} token a token
 * @returns {boolean} whether it is the word `Z`
 */
const isZulu = (token) => token.type === WORD_ZONE && token.length === 1;

const READ = 0;
const WRONG = 1;
const OTHERWISE = 2;

/**
 * Reads what follows the `T` of the specification's format.
 * @param {Reader} reader the reader, past the `T`
 * @returns {boolean} whether the text is right to its end
 */
const readTime = (reader) => {
	const { times } = reader;
	const hours = readFixed(reader, 2, 0, 24);
	const last = hours === 24 ? 0 : 59;
	if (hours === -1 || !skip(reader, COLON)) return false;
	const minutes = readFixed(reader, 2, 0, last);
	if (minutes === -1) return false;
	runtime.push(times, hours);
	runtime.push(times, minutes);
	if (skip(reader, COLON)) {
		const seconds = readFixed(reader, 2, 0, last);
		if (seconds === -1) return false;
		runtime.push(times, seconds);
		if (skip(reader, POINT)) {
			const token = step(reader);
			if (token.kind !== IS_NUMBER || (hours === 24 && token.value > 0)) {
				return false;
			}
			runtime.push(times, toMilliseconds(token));
		}
	}
	if (isZulu(reader.next)) {
		step(reader);
		reader.sign = 1;
		reader.hours = 0;
		reader.minutes = 0;
	} else if (isSign(reader.next)) {
		reader.sign = step(reader).value === PLUS ? 1 : -1;
		const both = readFixed(reader, 4, 0, 2359);
		if (both === -1) {
			reader.hours = readFixed(reader, 2, 0, 23);
			if (reader.hours === -1 || !skip(reader, COLON)) return false;
			reader.minutes = readFixed(reader, 2, 0, 59);
			if (reader.minutes === -1) return false;
		} else {
			if (both % 100 > 59) return false;
			reader.hours = runtime.floor(both / 100);
			reader.minutes = both % 100;
		}
	}
	return reader.next.kind === IS_END;
};

/**
 * Reads the specification's format.
 * @param {Reader} reader the reader
 * @returns {number} `READ`, `WRONG`, or `OTHERWISE` when the text goes on as V8's own rules may read it
 */
const readStandard = (reader) => {
	const { days } = reader;
	if (isSign(reader.next)) {
		const isNegative = step(reader).value === MINUS;
		const year = readFixed(reader, 6, 0, 999999);
		if (year === -1 || (isNegative && year === 0)) return OTHERWISE;
		runtime.push(days, isNegative ? -year : year);
	} else {
		const year = readFixed(reader, 4, 0, 9999);
		if (year === -1) return OTHERWISE;
		runtime.push(days, year);
	}
	if (skip(reader, MINUS)) {
		const month = readFixed(reader, 2, 1, 12);
		if (month === -1) return OTHERWISE;
		runtime.push(days, month);
		if (skip(reader, MINUS)) {
			const date = readFixed(reader, 2, 1, 31);
			if (date === -1) return OTHERWISE;
			runtime.push(days, date);
		}
	}
	if (reader.next.type === WORD_TIME) {
		step(reader);
		return readTime(reader) ? READ : WRONG;
	}
	if (reader.next.kind !== IS_END) return OTHERWISE;
	// A date alone is one of UTC.
	reader.sign = 1;
	reader.hours = 0;
	reader.minutes = 0;
	return READ;
};

/**
 * @param {number[]} times the numbers of a time so far
 * @param {number} number another
 * @returns {boolean} whether it may be its next one
 */
const isTimeNext = (times, number) => {
	const count = times.length;
	return (
		((count === 1 || count === 2) && number < 60) ||
		(count === 3 && number < 1000)
	);
};

/**
 * Reads what is left of a text by V8's own rules.
 * @param {Reader} reader the reader
 * @returns {boolean} whether they have a meaning for it
 */
const readLoosely = (reader) => {
	const { days, times } = reader;
	let hasNumber = days.length > 0;
	const finishTime = (number) => {
		runtime.push(times, number);
		while (times.length < 4) runtime.push(times, 0);
	};
	for (;;) {
		const token = step(reader);
		const { kind, value, type } = token;
		if (kind === IS_END) return true;
		if (kind === IS_NUMBER) {
			hasNumber = true;
			if (skip(reader, COLON)) {
				if (skip(reader, COLON)) {
					if (times.length > 0) return false;
					runtime.push(times, value);
					runtime.push(times, 0);
				} else {
					if (times.length === 4) return false;
					runtime.push(times, value);
					skip(reader, POINT);
				}
			} else if (isSymbol(reader.next, POINT) && isTimeNext(times, value)) {
				step(reader);
				runtime.push(times, value);
				const fraction = step(reader);
				if (fraction.kind !== IS_NUMBER || times.length === 4) return false;
				finishTime(toMilliseconds(fraction));
			} else if (reader.hours !== -1 && reader.minutes === -1 && value < 60) {
				reader.minutes = value;
			} else if (isTimeNext(times, value)) {
				finishTime(value);
				const { next } = reader;
				if (
					next.kind !== IS_END &&
					next.kind !== IS_SPACE &&
					!isZulu(next) &&
					!isSign(next)
				) {
					return false;
				}
			} else {
				if (days.length === 3) return false;
				runtime.push(days, value);
				skip(reader, MINUS);
			}
		} else if (kind === IS_WORD) {
			if (type === WORD_HALF && times.length > 0) {
				reader.half = value;
			} else if (type === WORD_MONTH) {
				reader.month = value;
				skip(reader, MINUS);
			} else if (type === WORD_ZONE && hasNumber) {
				reader.sign = value < 0 ? -1 : 1;
				reader.hours = value < 0 ? -value : value;
				reader.minutes = 0;
			} else if (hasNumber || reader.next.kind === IS_NUMBER) {
				// A word without a meaning may only come first, and on its own.
				return false;
			}
		} else if (
			isSign(token) &&
			((reader.hours === 0 && reader.minutes === 0) || times.length > 0)
		) {
			reader.sign = value === PLUS ? 1 : -1;
			let length = 0;
			let number = 0;
			if (reader.next.kind === IS_NUMBER) {
				({ length, value: number } = step(reader));
			}
			hasNumber = true;
			if (isSymbol(reader.next, COLON)) {
				reader.hours = number;
				reader.minutes = -1;
			} else if (length === 1 || length === 2) {
				reader.hours = number;
				reader.minutes = 0;
			} else if (length === 3 || length === 4) {
				reader.hours = runtime.floor(number / 100);
				reader.minutes = number % 100;
			} else {
				return false;
			}
		} else if ((isSign(token) || isSymbol(token, CLOSING)) && hasNumber) {
			return false;
		}
	}
};

/**
 * @param {Reader} reader what was read of a text
 * @param {boolean} isStandard whether in the specification's format
 * @returns {number} the time it says, a NaN for none
 */
const timeOf = (reader, isStandard) => {
	const { days, times, half } = reader;
	if (days.length === 0) return NOT_A_NUMBER;
	while (days.length < 3) runtime.push(days, 1);
	while (times.length < 4) runtime.push(times, 0);
	const isYearFirst = isStandard || days[0] < 1 || days[0] > 31;
	let { month } = reader;
	let year = days[0];
	let date;
	if (month === 0) {
		month = isYearFirst ? days[1] : days[0];
		date = isYearFirst ? days[2] : days[1];
		if (!isYearFirst) year = days[2];
	} else {
		date = isYearFirst ? days[1] : days[0];
		if (!isYearFirst) year = days[1];
	}
	if (!isStandard && year >= 0 && year <= 99) year += year < 50 ? 2000 : 1900;
	if (month < 1 || month > 12 || date < 1 || date > 31) return NOT_A_NUMBER;
	let hours = times[0];
	if (half !== -1) {
		if (hours > 12) return NOT_A_NUMBER;
		hours = (hours % 12) + half;
	}
	const rest = makeTime(0, times[1], times[2], times[3]);
	if (
		(hours > 23 || times[1] > 59 || times[2] > 59 || times[3] > 999) &&
		(hours !== 24 || rest > 0)
	) {
		return NOT_A_NUMBER;
	}
	const time = makeDate(makeDay(year, month - 1, date), hours * HOUR + rest);
	if (reader.sign === 0) return clip(fromLocal(time));
	const zoneHours = reader.hours === -1 ? 0 : reader.hours;
	const zoneMinutes = reader.minutes === -1 ? 0 : reader.minutes;
	return clip(time - reader.sign * (zoneHours * HOUR + zoneMinutes * MINUTE));
};

/**
 * `Date.parse`.
 * @param {string} text a text
 * @returns {number} the time it says, a NaN for none
 */
const parse = (text) => {
	/** @type {Reader} */
	const reader = {
		text,
		at: 0,
		next: { kind: IS_END, value: 0, length: 0, type: WORD_NONE },
		days: [],
		month: 0,
		times: [],
		half: -1,
		sign: 0,
		hours: -1,
		minutes: -1
	};
	reader.next = scan(reader);
	const how = readStandard(reader);
	if (how === WRONG || (how === OTHERWISE && !readLoosely(reader))) {
		return NOT_A_NUMBER;
	}
	return timeOf(reader, how === READ);
};

// Writing one

/**
 * @param {number} number a number, not negative
 * @param {number} count how many digits it has at least
 * @returns {string} it with zeros before it
 */
const pad = (number, count) => {
	const text = `${number}`;
	return text.length < count
		? runtime.repeatText("0", count - text.length) + text
		: text;
};

/**
 * @param {number} year a year
 * @returns {string} it as `toString` writes it
 */
const yearText = (year) => (year < 0 ? `-${pad(-year, 4)}` : pad(year, 4));

/**
 * @param {Parts} parts a time's parts
 * @returns {string} its date as `toString` writes it
 */
const dateText = ({ day, month, date, year }) =>
	`${DAY_NAMES[day]} ${MONTH_NAMES[month]} ${pad(date, 2)} ${yearText(year)}`;

/**
 * @param {number} time milliseconds of a day
 * @returns {string} them as hours, minutes and seconds
 */
const clockText = (time) =>
	`${pad(partOf(time, HOUR, 24), 2)}:${pad(partOf(time, MINUTE, 60), 2)}:${pad(partOf(time, SECOND, 60), 2)}`;

/**
 * @param {number} time a time
 * @returns {string} what its local zone is called, in parentheses, or nothing
 */
const zoneText = (time) => {
	/** @type {number[]} */
	const units = [];
	for (;;) {
		const unit = runtime.zoneUnit(time, units.length);
		if (unit === 0) break;
		runtime.push(units, unit);
	}
	return units.length === 0 ? "" : ` (${runtime.textOfUnits(units)})`;
};

/**
 * @param {number} time a time
 * @returns {string} its local clock time as `toString` writes it, with the zone
 */
const localText = (time) => {
	const offset = offsetAt(time);
	const size = runtime.floor((offset < 0 ? -offset : offset) / MINUTE);
	const hours = pad(runtime.floor(size / 60), 2);
	return `${clockText(partsOf(time + offset).time)} GMT${offset < 0 ? "-" : "+"}${hours}${pad(size % 60, 2)}${zoneText(time)}`;
};

/**
 * @param {number} time a time, or a NaN
 * @returns {string} what `toString` gives
 */
const toText = (time) =>
	time !== time
		? "Invalid Date"
		: `${dateText(partsOf(toLocal(time)))} ${localText(time)}`;

/**
 * @param {number} time a time
 * @param {boolean} hasDate whether to write its date
 * @param {boolean} hasClock whether to write its hours, minutes and seconds
 * @returns {string} it as American English does
 */
const toLocaleText = (time, hasDate, hasClock) => {
	if (time !== time) return "Invalid Date";
	const parts = partsOf(toLocal(time));
	const { month, date, year } = parts;
	const day = `${month + 1}/${date}/${year < 1 ? 1 - year : year}`;
	if (!hasClock) return day;
	const hours = partOf(parts.time, HOUR, 24);
	const clock = `${hours % 12 === 0 ? 12 : hours % 12}:${pad(partOf(parts.time, MINUTE, 60), 2)}:${pad(partOf(parts.time, SECOND, 60), 2)} ${hours < 12 ? "AM" : "PM"}`;
	return hasDate ? `${day}, ${clock}` : clock;
};

// The class

const DateClass = defineConstructor(
	"Date",
	7,
	function (year, month, date, hours, minutes, seconds, milliseconds) {
		if (new.target === undefined) return toText(runtime.now());
		const count = runtime.argumentCount();
		let time;
		if (count === 0) {
			time = runtime.now();
		} else if (count === 1) {
			if (runtime.classOf(year) === CLASS_DATE) {
				time = runtime.dataOf(year);
			} else {
				const primitive = runtime.toPrimitive(year, HINT_DEFAULT);
				time =
					typeof primitive === "string"
						? parse(primitive)
						: clip(runtime.toNumber(primitive));
			}
		} else {
			const fullYear = makeFullYear(runtime.toNumber(year));
			const inMonth = runtime.toNumber(month);
			const onDay = count > 2 ? runtime.toNumber(date) : 1;
			const atHour = count > 3 ? runtime.toNumber(hours) : 0;
			const atMinute = count > 4 ? runtime.toNumber(minutes) : 0;
			const atSecond = count > 5 ? runtime.toNumber(seconds) : 0;
			const rest = count > 6 ? runtime.toNumber(milliseconds) : 0;
			time = clip(
				fromLocal(
					makeDate(
						makeDay(fullYear, inMonth, onDay),
						makeTime(atHour, atMinute, atSecond, rest)
					)
				)
			);
		}
		const made = runtime.createFrom(new.target, DATE_PROTOTYPE, CLASS_DATE);
		runtime.setData(made, time);
		return made;
	},
	prototype
);

defineMethods(DateClass, {
	now() {
		return runtime.now();
	},
	parse(string) {
		return parse(runtime.toText(string));
	},
	UTC(
		year,
		month = undefined,
		date = undefined,
		hours = undefined,
		minutes = undefined,
		seconds = undefined,
		milliseconds = undefined
	) {
		const count = runtime.argumentCount();
		const fullYear = makeFullYear(runtime.toNumber(year));
		const inMonth = count > 1 ? runtime.toNumber(month) : 0;
		const onDay = count > 2 ? runtime.toNumber(date) : 1;
		const atHour = count > 3 ? runtime.toNumber(hours) : 0;
		const atMinute = count > 4 ? runtime.toNumber(minutes) : 0;
		const atSecond = count > 5 ? runtime.toNumber(seconds) : 0;
		const rest = count > 6 ? runtime.toNumber(milliseconds) : 0;
		return clip(
			makeDate(
				makeDay(fullYear, inMonth, onDay),
				makeTime(atHour, atMinute, atSecond, rest)
			)
		);
	}
});
defineValue(DateClass.UTC, "length", 7, CONFIGURABLE);

/**
 * @param {unknown} value `this` of a method
 * @param {string=} name how the error of one that is no date names the method, `""` for one that leaves it out
 * @returns {number} the time it holds
 */
const timeIn = (value, name = "") => {
	if (runtime.classOf(value) !== CLASS_DATE) {
		throw new TypeError(
			name === ""
				? "this is not a Date object."
				: `Method Date.prototype.${name} called on incompatible receiver ${showPlain(value)}`
		);
	}
	return runtime.dataOf(value);
};

/**
 * @param {unknown} value `this` of a method
 * @param {boolean} isLocal whether as clocks show it
 * @param {string=} name the method's, as `timeIn` takes it
 * @returns {Parts | undefined} its time's parts, `undefined` when it has none
 */
const partsIn = (value, isLocal, name = "") => {
	const time = timeIn(value, name);
	if (time !== time) return undefined;
	return partsOf(isLocal ? toLocal(time) : time);
};

/**
 * @param {Date} date a date
 * @param {number} time its new time, as clocks show it or not
 * @param {boolean} isLocal whether they do
 * @returns {number} the time it holds then
 */
const setTime = (date, time, isLocal) => {
	const clipped = clip(isLocal ? fromLocal(time) : time);
	runtime.setData(date, clipped);
	return clipped;
};

// What a method of the clock works with: its unit, and how many of it the next one has.
const CLOCK = [
	{ name: "Hours", unit: HOUR, count: 24 },
	{ name: "Minutes", unit: MINUTE, count: 60 },
	{ name: "Seconds", unit: SECOND, count: 60 },
	{ name: "Milliseconds", unit: 1, count: 1000 }
];

/**
 * Defines the methods of local time, or those of UTC.
 * @param {string} infix what their names have after `get` and `set`
 * @param {boolean} isLocal whether of local time
 * @returns {void}
 */
const defineParts = (infix, isLocal) => {
	defineMethods(prototype, {
		[`get${infix}Date`]() {
			const parts = partsIn(this, isLocal);
			return parts === undefined ? NOT_A_NUMBER : parts.date;
		},
		[`get${infix}Day`]() {
			const parts = partsIn(this, isLocal);
			return parts === undefined ? NOT_A_NUMBER : parts.day;
		},
		[`get${infix}FullYear`]() {
			const parts = partsIn(this, isLocal);
			return parts === undefined ? NOT_A_NUMBER : parts.year;
		},
		[`get${infix}Month`]() {
			const parts = partsIn(this, isLocal);
			return parts === undefined ? NOT_A_NUMBER : parts.month;
		},
		[`set${infix}Date`](date) {
			const parts = partsIn(this, isLocal, `set${infix}Date`);
			const onDay = runtime.toNumber(date);
			if (parts === undefined) return NOT_A_NUMBER;
			return setTime(
				this,
				makeDate(makeDay(parts.year, parts.month, onDay), parts.time),
				isLocal
			);
		},
		[`set${infix}FullYear`](year, month, date) {
			// A date without a time gets one here, the start of 1970.
			const parts = partsIn(this, isLocal, `set${infix}FullYear`) || partsOf(0);
			const count = runtime.argumentCount();
			const inYear = runtime.toNumber(year);
			const inMonth = count > 1 ? runtime.toNumber(month) : parts.month;
			const onDay = count > 2 ? runtime.toNumber(date) : parts.date;
			return setTime(
				this,
				makeDate(makeDay(inYear, inMonth, onDay), parts.time),
				isLocal
			);
		},
		[`set${infix}Month`](month, date) {
			const parts = partsIn(this, isLocal, `set${infix}Month`);
			const inMonth = runtime.toNumber(month);
			let onDay = parts === undefined ? 0 : parts.date;
			if (runtime.argumentCount() > 1) onDay = runtime.toNumber(date);
			if (parts === undefined) return NOT_A_NUMBER;
			return setTime(
				this,
				makeDate(makeDay(parts.year, inMonth, onDay), parts.time),
				isLocal
			);
		}
	});
	for (let i = 0; i < CLOCK.length; i++) {
		const { name, unit, count } = CLOCK[i];
		const read = `get${infix}${name}`;
		const write = `set${infix}${name}`;
		defineMethods(prototype, {
			[read]() {
				const parts = partsIn(this, isLocal);
				return parts === undefined
					? NOT_A_NUMBER
					: partOf(parts.time, unit, count);
			},
			[write]() {
				const parts = partsIn(this, isLocal, write);
				const args = runtime.argumentList(0);
				/** @type {number[]} */
				const times = [];
				for (let j = 0; j < 4; j++) {
					const place = j - i;
					// A method takes its own part, then the smaller ones when given.
					runtime.push(
						times,
						place >= 0 && (place === 0 || place < args.length)
							? runtime.toNumber(args[place])
							: parts === undefined
								? 0
								: partOf(parts.time, CLOCK[j].unit, CLOCK[j].count)
					);
				}
				if (parts === undefined) return NOT_A_NUMBER;
				return setTime(
					this,
					makeDate(
						makeDay(parts.year, parts.month, parts.date),
						makeTime(times[0], times[1], times[2], times[3])
					),
					isLocal
				);
			}
		});
		defineValue(prototype[write], "length", 4 - i, CONFIGURABLE);
	}
	defineValue(prototype[`set${infix}FullYear`], "length", 3, CONFIGURABLE);
	defineValue(prototype[`set${infix}Month`], "length", 2, CONFIGURABLE);
};
defineParts("", true);
defineParts("UTC", false);

defineMethods(prototype, {
	getTime() {
		return timeIn(this);
	},
	getTimezoneOffset() {
		const time = timeIn(this);
		return time !== time
			? NOT_A_NUMBER
			: -runtime.trunc(offsetAt(time) / MINUTE) + 0;
	},
	getYear() {
		const parts = partsIn(this, true, "getYear");
		return parts === undefined ? NOT_A_NUMBER : parts.year - 1900;
	},
	setTime(time) {
		timeIn(this, "setTime");
		return setTime(this, runtime.toNumber(time), false);
	},
	setYear(year) {
		const parts = partsIn(this, true, "setYear") || partsOf(0);
		const full = makeFullYear(runtime.toNumber(year));
		return setTime(
			this,
			makeDate(makeDay(full, parts.month, parts.date), parts.time),
			true
		);
	},
	toDateString() {
		const parts = partsIn(this, true, "toDateString");
		return parts === undefined ? "Invalid Date" : dateText(parts);
	},
	toISOString() {
		const parts = partsIn(this, false, "toISOString");
		if (parts === undefined) throw new RangeError("Invalid time value");
		const { year, month, date, time } = parts;
		const isLong = year < 0 || year > 9999;
		const sign = isLong ? (year < 0 ? "-" : "+") : "";
		return `${sign}${pad(year < 0 ? -year : year, isLong ? 6 : 4)}-${pad(month + 1, 2)}-${pad(date, 2)}T${clockText(time)}.${pad(time % SECOND, 3)}Z`;
	},
	toJSON(_key) {
		const object = runtime.toObject(this);
		const time = runtime.toPrimitive(object, HINT_NUMBER);
		if (typeof time === "number" && !isFinite(time)) return null;
		const { toISOString } = object;
		if (!runtime.isCallable(toISOString)) {
			throw new TypeError("toISOString is not a function");
		}
		return runtime.call(toISOString, object);
	},
	toLocaleDateString() {
		return toLocaleText(timeIn(this, "toLocaleDateString"), true, false);
	},
	toLocaleString() {
		return toLocaleText(timeIn(this, "toLocaleString"), true, true);
	},
	toLocaleTimeString() {
		return toLocaleText(timeIn(this, "toLocaleTimeString"), false, true);
	},
	toString() {
		return toText(timeIn(this, "toString"));
	},
	toTimeString() {
		const time = timeIn(this, "toTimeString");
		return time !== time ? "Invalid Date" : localText(time);
	},
	toUTCString() {
		const parts = partsIn(this, false, "toUTCString");
		if (parts === undefined) return "Invalid Date";
		const { day, date, month, year, time } = parts;
		return `${DAY_NAMES[day]}, ${pad(date, 2)} ${MONTH_NAMES[month]} ${yearText(year)} ${clockText(time)} GMT`;
	},
	valueOf() {
		return timeIn(this);
	}
});
defineValue(prototype, "toGMTString", prototype.toUTCString, HIDDEN);

const conversions = {
	[runtime.SYMBOL_TO_PRIMITIVE()](hint) {
		if (!runtime.isObject(this)) {
			throw new TypeError(
				`Method Date.prototype [ @@toPrimitive ] called on incompatible receiver ${showPlain(this)}`
			);
		}
		if (hint !== "default" && hint !== "string" && hint !== "number") {
			throw new TypeError(`Invalid hint: ${showPlain(hint)}`);
		}
		return runtime.ordinaryToPrimitive(
			this,
			hint === "number" ? HINT_NUMBER : HINT_STRING
		);
	}
};
defineValue(
	prototype,
	runtime.SYMBOL_TO_PRIMITIVE(),
	conversions[runtime.SYMBOL_TO_PRIMITIVE()],
	CONFIGURABLE
);

module.exports = { DateClass, dayOfMonth, partsOf, prototype, timeIn };
