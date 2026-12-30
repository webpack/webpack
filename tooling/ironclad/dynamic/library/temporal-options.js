/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * The options `Temporal`'s methods take, read in the specification's order.
 */

const { RangeError, TypeError, showPlain } = require("./errors");
const { HALF_EXPAND, MODES, TRUNCATE, negateMode } = require("./rounding");
const {
	COUNTS,
	DAY,
	HOUR,
	MINUTE,
	NANOSECOND,
	SECOND
} = require("./temporal-spans");

// By the numbers of `temporal-spans.js`.
const UNIT_NAMES = [
	"year",
	"month",
	"week",
	"day",
	"hour",
	"minute",
	"second",
	"millisecond",
	"microsecond",
	"nanosecond"
];
const AUTO = 10;

// Which units a method takes.
const DATES = 1;
const TIMES = 2;

/**
 * `GetOptionsObject`.
 * @param {unknown} options what a method is given
 * @returns {object | undefined} it, once known to be an object or nothing
 */
const checkOptions = (options) => {
	if (options !== undefined && !runtime.isObject(options)) {
		throw new TypeError(`Options must be an object, not ${showPlain(options)}`);
	}
	return options;
};

/**
 * @param {string} name an option's name
 * @param {unknown} value what it is, no symbol
 * @returns {Error} the error that says it cannot be that
 */
const wrongOption = (name, value) =>
	new RangeError(`Value ${value} out of range for option ${name}`);

/**
 * `GetOption`, of a string.
 * @param {object | undefined} options the options
 * @param {string} name an option's name
 * @param {string[]} values what it may be
 * @param {number} fallback the place of what it is by default
 * @returns {number} the place of its value
 */
const chooseOption = (options, name, values, fallback) => {
	const given = options === undefined ? undefined : options[name];
	if (given === undefined) return fallback;
	const value = runtime.toText(given);
	for (let i = 0; i < values.length; i++) if (values[i] === value) return i;
	throw wrongOption(name, value);
};

/**
 * `GetTemporalUnitValuedOption`.
 * @param {object | undefined} options the options
 * @param {string} name an option's name
 * @returns {number | undefined} a unit, or `AUTO`
 */
const unitOption = (options, name) => {
	const given = options === undefined ? undefined : options[name];
	if (given === undefined) return undefined;
	const value = runtime.toText(given);
	if (value === "auto") return AUTO;
	for (let i = 0; i < UNIT_NAMES.length; i++) {
		if (value === UNIT_NAMES[i] || value === `${UNIT_NAMES[i]}s`) return i;
	}
	throw wrongOption(name, value);
};

/**
 * `ValidateTemporalUnitValue`.
 * @param {number | undefined} unit what `unitOption` read
 * @param {string} name the option's name
 * @param {number} group `DATES`, `TIMES` or both
 * @returns {number | undefined} it, once known to be one the method takes
 */
const checkUnit = (unit, name, group) => {
	if (
		unit !== undefined &&
		(unit === AUTO || (group & (unit <= DAY ? DATES : TIMES)) === 0)
	) {
		throw wrongOption(name, unit === AUTO ? "auto" : UNIT_NAMES[unit]);
	}
	return unit;
};

/**
 * @param {number | undefined} unit what `unitOption` read
 * @param {string} name the option's name
 * @returns {number} it
 */
const requireUnit = (unit, name) => {
	if (unit === undefined) throw new RangeError(`${name} is required`);
	return unit;
};

/**
 * `GetRoundingModeOption`.
 * @param {object | undefined} options the options
 * @param {number} fallback the mode by default
 * @returns {number} the mode
 */
const modeOption = (options, fallback) =>
	chooseOption(options, "roundingMode", MODES, fallback);

/**
 * `ToIntegerWithTruncation`.
 * @param {unknown} value a value
 * @returns {number} it as an integer
 */
const toFinite = (value) => {
	const number = runtime.toNumber(value);
	if (number - number !== 0) {
		throw new RangeError(`${number} is not a finite number`);
	}
	return runtime.trunc(number) + 0;
};

/**
 * `GetRoundingIncrementOption`.
 * @param {object | undefined} options the options
 * @returns {number} the increment
 */
const incrementOption = (options) => {
	const given = options === undefined ? undefined : options.roundingIncrement;
	if (given === undefined) return 1;
	const increment = toFinite(given);
	if (increment < 1 || increment > 1e9) {
		throw wrongOption("roundingIncrement", increment);
	}
	return increment;
};

/**
 * `ValidateTemporalRoundingIncrement`.
 * @param {number} increment an increment
 * @param {number} dividend what it must divide
 * @param {boolean} isInclusive whether it may be all of that
 * @returns {void}
 */
const checkIncrement = (increment, dividend, isInclusive) => {
	if (
		dividend % increment !== 0 ||
		(increment === dividend && !isInclusive && dividend !== 1)
	) {
		throw wrongOption("roundingIncrement", increment);
	}
};

/**
 * What `since` and `until` are asked for.
 * @typedef {object} DifferenceSettings
 * @property {number} largest the largest unit of the result
 * @property {number} smallest the smallest one
 * @property {number} increment how many of that it is rounded to
 * @property {number} mode how
 */

/**
 * `GetDifferenceSettings`.
 * @param {unknown} given the options given
 * @param {boolean} isSince whether the result will be negated
 * @param {number} group `DATES`, `TIMES` or both
 * @param {(unit: number) => boolean} isRefused whether a unit of those is not taken
 * @param {number} smallestDefault the smallest unit by default
 * @param {number} largestDefault the largest one by default, unless the smallest one is larger
 * @returns {DifferenceSettings} the settings
 */
const differenceSettings = (
	given,
	isSince,
	group,
	isRefused,
	smallestDefault,
	largestDefault
) => {
	const options = checkOptions(given);
	const asked = unitOption(options, "largestUnit");
	const increment = incrementOption(options);
	const mode = modeOption(options, TRUNCATE);
	let smallest = unitOption(options, "smallestUnit");
	if (asked !== AUTO) {
		checkUnit(asked, "largestUnit", group);
		if (asked !== undefined && isRefused(asked)) {
			throw wrongOption("largestUnit", UNIT_NAMES[asked]);
		}
	}
	checkUnit(smallest, "smallestUnit", group);
	if (smallest === undefined) smallest = smallestDefault;
	if (isRefused(smallest)) {
		throw wrongOption("smallestUnit", UNIT_NAMES[smallest]);
	}
	const largest =
		asked === undefined || asked === AUTO
			? smallest < largestDefault
				? smallest
				: largestDefault
			: asked;
	if (largest > smallest) {
		throw new RangeError(
			`smallestUnit ${UNIT_NAMES[smallest]} is larger than largestUnit ${UNIT_NAMES[largest]}`
		);
	}
	if (smallest > DAY) checkIncrement(increment, COUNTS[smallest], false);
	return {
		largest,
		smallest,
		increment,
		mode: isSince ? negateMode(mode) : mode
	};
};

/**
 * @param {unknown} given what `round` or `total` is given
 * @param {string} name the option a string is the value of
 * @returns {object} the options
 */
const optionsOf = (given, name) => {
	if (given === undefined) {
		throw new TypeError("Options are required");
	}
	if (typeof given !== "string") return checkOptions(given);
	const options = runtime.newObject(null, 0);
	options[name] = given;
	return options;
};

/**
 * What `round` of a time is asked for.
 * @param {unknown} given its argument
 * @param {boolean} hasDays whether it rounds to days, too
 * @param {boolean} isWithinDay whether an increment is one of all in a day
 * @returns {DifferenceSettings} the settings, their largest unit without a meaning
 */
const roundSettings = (given, hasDays, isWithinDay) => {
	const options = optionsOf(given, "smallestUnit");
	const increment = incrementOption(options);
	const mode = modeOption(options, HALF_EXPAND);
	const smallest = requireUnit(
		checkUnit(
			unitOption(options, "smallestUnit"),
			"smallestUnit",
			hasDays ? DATES | TIMES : TIMES
		),
		"smallestUnit"
	);
	if (smallest < DAY) throw wrongOption("smallestUnit", UNIT_NAMES[smallest]);
	if (isWithinDay) {
		let count = 1;
		for (let unit = HOUR; unit <= smallest; unit++) count *= COUNTS[unit];
		checkIncrement(increment, count, true);
	} else {
		checkIncrement(increment, smallest === DAY ? 1 : COUNTS[smallest], false);
	}
	return { largest: DAY, smallest, increment, mode };
};

const DIGITS_AUTO = -1;
const DIGITS_NONE = -2;

/**
 * `GetTemporalFractionalSecondDigitsOption`.
 * @param {object | undefined} options the options
 * @returns {number} how many digits, or `DIGITS_AUTO`
 */
const digitsOption = (options) => {
	const given =
		options === undefined ? undefined : options.fractionalSecondDigits;
	if (given === undefined) return DIGITS_AUTO;
	if (typeof given !== "number") {
		const text = runtime.toText(given);
		if (text !== "auto") throw wrongOption("fractionalSecondDigits", text);
		return DIGITS_AUTO;
	}
	const digits = runtime.floor(given);
	if (!(digits >= 0 && digits <= 9)) {
		throw wrongOption("fractionalSecondDigits", given);
	}
	return digits;
};

/**
 * How a time is written: to which unit, and with how many digits.
 * @typedef {object} Precision
 * @property {number} unit the unit it is rounded to
 * @property {number} increment how many of it
 * @property {number} digits how many digits seconds have after the point, `DIGITS_AUTO` for as many as needed, `DIGITS_NONE` for no seconds
 */

/**
 * `ToSecondsStringPrecisionRecord`.
 * @param {number | undefined} unit the smallest unit asked for
 * @param {number} digits what `digitsOption` read
 * @returns {Precision} the precision
 */
const precisionOf = (unit, digits) => {
	if (unit !== undefined) {
		return {
			unit,
			increment: 1,
			digits: unit === MINUTE ? DIGITS_NONE : (unit - SECOND) * 3
		};
	}
	if (digits <= 0) {
		return {
			unit: digits === 0 ? SECOND : NANOSECOND,
			increment: 1,
			digits
		};
	}
	const place = runtime.ceil(digits / 3);
	const left = place * 3 - digits;
	return {
		unit: SECOND + place,
		increment: left === 0 ? 1 : left === 1 ? 10 : 100,
		digits
	};
};

/**
 * @param {number | undefined} unit what `unitOption` read of `smallestUnit`
 * @param {boolean=} isDuration whether of a duration, which is not written without seconds
 * @returns {number | undefined} it, once known to be smaller than an hour
 */
const checkWritten = (unit, isDuration = false) => {
	checkUnit(unit, "smallestUnit", TIMES);
	if (unit === HOUR || (isDuration && unit === MINUTE)) {
		throw wrongOption("smallestUnit", UNIT_NAMES[unit]);
	}
	return unit;
};

module.exports = {
	AUTO,
	DATES,
	DIGITS_AUTO,
	DIGITS_NONE,
	TIMES,
	checkIncrement,
	checkOptions,
	checkUnit,
	checkWritten,
	chooseOption,
	differenceSettings,
	digitsOption,
	incrementOption,
	modeOption,
	optionsOf,
	precisionOf,
	requireUnit,
	roundSettings,
	toFinite,
	unitOption
};
