/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Exact time for `Temporal`. A span is whole days, of 24 hours, and the
 * nanoseconds after them, from `0` to a day's: two numbers that lose nothing,
 * since every smaller unit divides a day. An instant is its span since 1970.
 */

const { RangeError } = require("./errors");
const { roundsAway } = require("./rounding");

const DAY_LENGTH = 864e11;
const MOST_EXACT = 9007199254740992;
const MOST_SECONDS = 9007199254740992;
const LAST_DAY = 1e8;

const YEAR = 0;
const MONTH = 1;
const WEEK = 2;
const DAY = 3;
const HOUR = 4;
const MINUTE = 5;
const SECOND = 6;
const MILLISECOND = 7;
const MICROSECOND = 8;
const NANOSECOND = 9;
// The nanoseconds of one of each unit, by the numbers above.
const LENGTHS = [0, 0, 0, DAY_LENGTH, 36e11, 6e10, 1e9, 1e6, 1e3, 1];
// How many of each unit the next larger one has.
const COUNTS = [0, 0, 0, 0, 24, 60, 60, 1000, 1000, 1000];

/**
 * An amount of time, whatever its sign: see above.
 * @typedef {object} Span
 * @property {number} days whole days, rounded down
 * @property {number} time the nanoseconds after them, not negative
 */

/**
 * @param {number} days days
 * @param {number} time any nanoseconds, a safe integer
 * @returns {Span} their sum
 */
const makeSpan = (days, time) => {
	const over = runtime.floor(time / DAY_LENGTH);
	return { days: days + over + 0, time: time - over * DAY_LENGTH };
};

const NO_TIME = makeSpan(0, 0);

/**
 * @param {Span} first a span
 * @param {Span} second another
 * @returns {number} below, at or above `0` as the first is less, the same or more
 */
const compareSpans = (first, second) =>
	first.days === second.days
		? first.time - second.time
		: first.days - second.days;

/**
 * @param {Span} first a span
 * @param {Span} second another
 * @returns {Span} their sum
 */
const addSpans = (first, second) =>
	makeSpan(first.days + second.days, first.time + second.time);

/**
 * @param {Span} first a span
 * @param {Span} second another
 * @returns {Span} the first without the second
 */
const subtractSpans = (first, second) =>
	makeSpan(first.days - second.days, first.time - second.time);

/**
 * @param {Span} span a span
 * @returns {Span} it with the other sign
 */
const negateSpan = (span) => subtractSpans(NO_TIME, span);

/**
 * @param {Span} span a span
 * @returns {number} `-1`, `0` or `1`
 */
const signOfSpan = ({ days, time }) =>
	days < 0 ? -1 : days > 0 || time > 0 ? 1 : 0;

/**
 * @param {Span} span a span
 * @param {number} unit a unit, a day or smaller
 * @param {number} increment how many of it, which divide a day when it is smaller
 * @param {number} mode a rounding mode
 * @returns {Span} the multiple it rounds to
 */
const roundSpan = (span, unit, increment, mode) => {
	const isNegative = span.days < 0;
	const { days, time } = isNegative ? negateSpan(span) : span;
	let rounded;
	if (unit === DAY) {
		const count = runtime.floor(days / increment);
		const left = days - count * increment;
		let whole = count * increment;
		const half = makeSpan(left * 2 - increment, time * 2);
		if (
			(left > 0 || time > 0) &&
			roundsAway(
				mode,
				isNegative,
				half.days < 0 ? -1 : half.days + half.time,
				count % 2 === 1
			)
		) {
			whole += increment;
		}
		rounded = makeSpan(whole, 0);
	} else {
		const length = LENGTHS[unit] * increment;
		const count = runtime.floor(time / length);
		const left = time - count * length;
		let whole = time - left;
		if (
			left > 0 &&
			roundsAway(
				mode,
				isNegative,
				left * 2 - length,
				((days % 2) * ((DAY_LENGTH / length) % 2) + count) % 2 === 1
			)
		) {
			whole += length;
		}
		rounded = makeSpan(days, whole);
	}
	return isNegative ? negateSpan(rounded) : rounded;
};

/**
 * @param {Span} span a span
 * @returns {bigint} its nanoseconds
 */
const nanosecondsOf = ({ days, time }) =>
	runtime.bigIntOfNumber(days) * 86400000000000n + runtime.bigIntOfNumber(time);

/**
 * @param {bigint} nanoseconds nanoseconds
 * @returns {Span} them as a span
 */
const spanOf = (nanoseconds) =>
	makeSpan(
		runtime.numberOfBigInt(nanoseconds / 86400000000000n),
		runtime.numberOfBigInt(nanoseconds % 86400000000000n)
	);

/**
 * @param {bigint} numerator an integer
 * @param {bigint} denominator another, above zero and below `2^64`
 * @returns {number} the number closest to one divided by the other
 */
const divide = (numerator, denominator) => {
	if (numerator < 0n) return -divide(-numerator, denominator);
	// Enough bits that the last one only says whether something is left.
	const scaled = numerator << 128n;
	const quotient = scaled / denominator;
	return (
		runtime.numberOfBigInt(
			quotient * denominator === scaled ? quotient : quotient | 1n
		) / 340282366920938463463374607431768211456
	);
};

/**
 * @param {Span} span a span
 * @param {number} unit a unit, a day or smaller
 * @returns {number} how many of it that is, with a fraction
 */
const totalOfSpan = (span, unit) => {
	const length = LENGTHS[unit];
	const { days, time } = span;
	if (days > -100 && days < 100) return (days * DAY_LENGTH + time) / length;
	return divide(nanosecondsOf(span), runtime.bigIntOfNumber(length));
};

/**
 * @param {Span} span a span, not negative
 * @param {number} unit a unit, a day or smaller
 * @returns {number} how many whole ones it has, as close as a number is
 */
const wholeOfSpan = ({ days, time }, unit) => {
	const length = LENGTHS[unit];
	const more = runtime.floor(time / length);
	const count = days * (DAY_LENGTH / length) + more;
	return count < MOST_EXACT
		? count
		: runtime.numberOfBigInt(
				runtime.bigIntOfNumber(days) *
					runtime.bigIntOfNumber(DAY_LENGTH / length) +
					runtime.bigIntOfNumber(more)
			);
};

/**
 * @param {number} count how many of a unit there are, an integer
 * @param {number} unit the unit, a day or smaller
 * @returns {Span} them as a span
 */
const spanOfUnits = (count, unit) => {
	const length = LENGTHS[unit];
	const perDay = DAY_LENGTH / length;
	const left = count % perDay;
	// Which is whole: what division loses is far less than one.
	return makeSpan(runtime.round((count - left) / perDay), left * length);
};

/**
 * @param {Span} span a span
 * @returns {boolean} whether a duration can hold it
 */
const isSpanAllowed = (span) => {
	const { days, time } = signOfSpan(span) < 0 ? negateSpan(span) : span;
	return days * 86400 + runtime.floor(time / 1e9) < MOST_SECONDS;
};

/**
 * @param {Span} instant a span since 1970 started
 * @returns {Span} it, once known to be one `Temporal` has
 */
const checkInstant = (instant) => {
	const { days, time } = instant;
	if (!(
		days >= -LAST_DAY &&
		(days < LAST_DAY || (days === LAST_DAY && time === 0))
	)) {
		throw new RangeError("The time is outside the range Temporal supports");
	}
	return instant;
};

module.exports = {
	COUNTS,
	DAY,
	DAY_LENGTH,
	HOUR,
	LAST_DAY,
	LENGTHS,
	MICROSECOND,
	MILLISECOND,
	MINUTE,
	MONTH,
	NANOSECOND,
	NO_TIME,
	SECOND,
	WEEK,
	YEAR,
	addSpans,
	checkInstant,
	compareSpans,
	divide,
	isSpanAllowed,
	makeSpan,
	nanosecondsOf,
	negateSpan,
	roundSpan,
	signOfSpan,
	spanOf,
	spanOfUnits,
	subtractSpans,
	totalOfSpan,
	wholeOfSpan
};
