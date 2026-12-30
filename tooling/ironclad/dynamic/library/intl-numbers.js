/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/* cspell:ignore arabext hanidec */

/**
 * How `Intl` writes a number in American English: `Intl.NumberFormat`, and the
 * digits `Intl.PluralRules` looks at.
 */

const { CONFIGURABLE, defineMethods, defineValue } = require("./define");
const { RangeError, TypeError, show } = require("./errors");
const {
	CURRENCY_DIGITS,
	CURRENCY_SYMBOLS,
	CURRENCY_UNITS,
	DENOMINATORS,
	NUMBERING_SYSTEMS,
	UNITS
} = require("./intl-data");
const {
	CLASS_NUMBER_FORMAT,
	dataIn,
	defineClass,
	makeObject,
	objectOf
} = require("./intl-objects");
const {
	canonicalizeList,
	coerceOptions,
	isIn,
	isNumberingSystem,
	isPart,
	lookUp,
	numberValue,
	readMatcher,
	resolveLocale,
	textOption,
	typeOption
} = require("./intl-tags");
const { HALF_EXPAND, MODES, roundsAway } = require("./rounding");

const HINT_NUMBER = 1;
const NO_BREAK_SPACE = "\u00A0";
const ARABIC_MARK = "\u061C";

// Decimals

const IS_FINITE = 0;
const IS_INFINITE = 1;
const IS_NOT_A_NUMBER = 2;

/**
 * A number exactly as it is written in base ten.
 * @typedef {object} Decimal
 * @property {number} type `IS_FINITE`, `IS_INFINITE` or `IS_NOT_A_NUMBER`
 * @property {boolean} isNegative whether it has a minus sign, as negative zero has
 * @property {string} digits its digits, none for zero, the first and last ones not zero
 * @property {number} point how many of them are before the point, which may be below zero
 */

/**
 * @param {number} type `IS_INFINITE` or `IS_NOT_A_NUMBER`
 * @param {boolean} isNegative whether it is below zero
 * @returns {Decimal} it
 */
const specialDecimal = (type, isNegative) => ({
	type,
	isNegative,
	digits: "",
	point: 0
});

/**
 * @param {boolean} isNegative whether it has a minus sign
 * @param {string} digits digits
 * @param {number} point how many of them are before the point
 * @returns {Decimal} the number
 */
const newDecimal = (isNegative, digits, point) => {
	let start = 0;
	let end = digits.length;
	while (start < end && runtime.unitAt(digits, start) === 48) start++;
	while (end > start && runtime.unitAt(digits, end - 1) === 48) end--;
	return {
		type: IS_FINITE,
		isNegative,
		digits: runtime.sliceText(digits, start, end),
		point: start === end ? 0 : point - start
	};
};

/**
 * @param {string} text a number written in base ten, or not
 * @returns {Decimal | undefined} it, `undefined` when it is not one
 */
const parseDecimal = (text) => {
	const { length } = text;
	const unitAt = (/** @type {number} */ i) =>
		i < length ? runtime.unitAt(text, i) : 0;
	let at = 0;
	const isNegative = unitAt(0) === 45;
	if (isNegative || unitAt(0) === 43) at++;
	/**
	 * @returns {string} the digits that come next
	 */
	const readDigits = () => {
		const start = at;
		while (unitAt(at) >= 48 && unitAt(at) <= 57) at++;
		return runtime.sliceText(text, start, at);
	};
	const whole = readDigits();
	let fraction = "";
	if (unitAt(at) === 46) {
		at++;
		fraction = readDigits();
	}
	if (whole.length + fraction.length === 0) return undefined;
	let exponent = 0;
	if ((unitAt(at) | 32) === 101) {
		at++;
		const isSmall = unitAt(at) === 45;
		if (isSmall || unitAt(at) === 43) at++;
		const digits = readDigits();
		if (digits === "") return undefined;
		exponent = runtime.parseDecimalText(digits) * (isSmall ? -1 : 1);
	}
	return at === length
		? newDecimal(isNegative, whole + fraction, whole.length + exponent)
		: undefined;
};

/**
 * `ToIntlMathematicalValue`.
 * @param {unknown} value a value
 * @returns {Decimal} the number it is
 */
const toDecimal = (value) => {
	const primitive = runtime.toPrimitive(value, HINT_NUMBER);
	if (typeof primitive === "bigint") {
		return /** @type {Decimal} */ (parseDecimal(`${primitive}`));
	}
	if (typeof primitive === "string") {
		const decimal = parseDecimal(runtime.trimText(primitive, 3));
		// Which would take longer to write than it is worth.
		if (decimal !== undefined && decimal.point < 1e5 && decimal.point > -1e5) {
			return decimal;
		}
	}
	const number = runtime.toNumber(primitive);
	if (number !== number) return specialDecimal(IS_NOT_A_NUMBER, false);
	const isNegative = number < 0 || (number === 0 && 1 / number < 0);
	if (number - number !== 0) return specialDecimal(IS_INFINITE, isNegative);
	const decimal = /** @type {Decimal} */ (parseDecimal(`${number}`));
	decimal.isNegative = isNegative;
	return decimal;
};

/**
 * Rounds a number to a count of digits after the point, below zero for tens.
 * @param {Decimal} decimal a finite number
 * @param {number} count how many digits
 * @param {number} mode a rounding mode
 * @param {number} increment what the last digits are a multiple of
 * @returns {Decimal} the number it rounds to
 */
const roundDecimal = (decimal, count, mode, increment) => {
	const { isNegative, digits, point } = decimal;
	const kept = point + count;
	if (kept >= digits.length && increment === 1) return decimal;
	const whole =
		kept <= 0
			? 0n
			: /** @type {bigint} */ (
					runtime.bigIntOfText(
						runtime.sliceText(
							digits,
							0,
							kept < digits.length ? kept : digits.length
						) +
							(kept > digits.length
								? runtime.repeatText("0", kept - digits.length)
								: "")
					)
				);
	// What the digits left out are, compared with a half: they do not end in zero.
	const isSomeLeft = digits.length > 0 && kept < digits.length;
	const next = kept < 0 || !isSomeLeft ? 0 : runtime.unitAt(digits, kept) - 48;
	const isJustHalf = next === 5 && kept + 1 === digits.length;
	const fraction = isJustHalf ? 0 : next >= 5 ? 1 : -1;
	const step = runtime.bigIntOfNumber(increment);
	const quotient = whole / step;
	const left = runtime.numberOfBigInt(whole - quotient * step);
	const missing = increment - left * 2;
	const half =
		missing <= 0
			? missing < 0 || isSomeLeft
				? 1
				: 0
			: missing === 1
				? fraction
				: -1;
	const isAway =
		(left > 0 || isSomeLeft) &&
		roundsAway(mode, isNegative, half, quotient % 2n !== 0n);
	const text = `${(quotient + (isAway ? 1n : 0n)) * step}`;
	return newDecimal(isNegative, text, text.length - count);
};

// Digits

/**
 * How many digits a number is written with.
 * @typedef {object} DigitOptions
 * @property {number} minimumIntegerDigits the least before the point
 * @property {number | undefined} minimumFractionDigits the least after it
 * @property {number | undefined} maximumFractionDigits the most after it
 * @property {number | undefined} minimumSignificantDigits the least in all
 * @property {number | undefined} maximumSignificantDigits the most in all
 * @property {number} roundingIncrement what the last digits are a multiple of
 * @property {number} roundingMode a rounding mode
 * @property {string} roundingPriority which of the two counts wins
 * @property {string} trailingZeroDisplay whether an integer has zeros after the point
 */

const INCREMENTS = [
	1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000, 2500, 5000
];

/**
 * `SetNumberFormatDigitOptions`.
 * @param {object} options the options
 * @param {number} least the least digits after the point by default
 * @param {number} most the most by default
 * @param {boolean} isCompact whether the notation is `compact`
 * @returns {DigitOptions} what they say
 */
const readDigitOptions = (options, least, most, isCompact) => {
	const minimumIntegerDigits = numberValue(
		options.minimumIntegerDigits,
		1,
		21,
		"minimumIntegerDigits",
		1
	);
	let from = options.minimumFractionDigits;
	let to = options.maximumFractionDigits;
	let fromAll = options.minimumSignificantDigits;
	let toAll = options.maximumSignificantDigits;
	const roundingIncrement = numberValue(
		options.roundingIncrement,
		1,
		5000,
		"roundingIncrement",
		1
	);
	if (!isIn(INCREMENTS, roundingIncrement)) {
		throw new RangeError("roundingIncrement value is out of range.");
	}
	const mode = textOption(options, "roundingMode", MODES, "halfExpand");
	let roundingMode = HALF_EXPAND;
	for (let i = 0; i < MODES.length; i++) {
		if (MODES[i] === mode) roundingMode = i;
	}
	let roundingPriority = textOption(
		options,
		"roundingPriority",
		["auto", "morePrecision", "lessPrecision"],
		"auto"
	);
	const trailingZeroDisplay = textOption(
		options,
		"trailingZeroDisplay",
		["auto", "stripIfInteger"],
		"auto"
	);
	const mostByDefault = roundingIncrement === 1 ? most : least;
	const isAuto = roundingPriority === "auto";
	const hasSignificant = fromAll !== undefined || toAll !== undefined;
	const hasFraction = from !== undefined || to !== undefined;
	const needsSignificant = !isAuto || hasSignificant;
	const needsFraction =
		!isAuto || !(hasSignificant || (!hasFraction && isCompact));
	if (needsSignificant) {
		fromAll = numberValue(fromAll, 1, 21, "minimumSignificantDigits", 1);
		toAll = numberValue(toAll, fromAll, 21, "maximumSignificantDigits", 21);
	}
	if (needsFraction) {
		from = numberValue(from, 0, 100, "minimumFractionDigits");
		to = numberValue(to, 0, 100, "maximumFractionDigits");
		if (from === undefined) {
			if (to === undefined) to = mostByDefault;
			from = to < least ? to : least;
		} else if (to === undefined) {
			to = from > mostByDefault ? from : mostByDefault;
		} else if (from > to) {
			throw new RangeError("maximumFractionDigits value is out of range.");
		}
	}
	if (!needsSignificant && !needsFraction) {
		from = 0;
		to = 0;
		fromAll = 1;
		toAll = 2;
		roundingPriority = "morePrecision";
	}
	if (roundingIncrement !== 1) {
		if (needsSignificant) {
			throw new TypeError("roundingIncrement value is invalid.");
		}
		if (from !== to) {
			throw new RangeError("roundingIncrement value is out of range.");
		}
	}
	const isFractionUsed = needsFraction || !needsSignificant;
	const isSignificantUsed = needsSignificant || !needsFraction;
	return {
		minimumIntegerDigits,
		minimumFractionDigits: isFractionUsed ? from : undefined,
		maximumFractionDigits: isFractionUsed ? to : undefined,
		minimumSignificantDigits: isSignificantUsed ? fromAll : undefined,
		maximumSignificantDigits: isSignificantUsed ? toAll : undefined,
		roundingIncrement,
		roundingMode,
		roundingPriority,
		trailingZeroDisplay
	};
};

/**
 * A rounded number's digits.
 * @typedef {object} WrittenDigits
 * @property {Decimal} decimal the number
 * @property {string} whole the digits before the point
 * @property {string} fraction those after it
 */

/**
 * `FormatNumericToString`.
 * @param {DigitOptions} options how many digits it is written with
 * @param {Decimal} decimal a finite number
 * @returns {WrittenDigits} its digits
 */
const writeDigits = (options, decimal) => {
	const {
		minimumIntegerDigits,
		minimumFractionDigits,
		maximumFractionDigits,
		minimumSignificantDigits,
		maximumSignificantDigits,
		roundingIncrement,
		roundingMode,
		roundingPriority,
		trailingZeroDisplay
	} = options;
	let count = maximumFractionDigits === undefined ? 0 : maximumFractionDigits;
	let least = minimumFractionDigits === undefined ? 0 : minimumFractionDigits;
	let isBySignificant = maximumFractionDigits === undefined;
	const size = decimal.digits === "" ? 1 : decimal.point;
	if (maximumSignificantDigits !== undefined) {
		const bySignificant = maximumSignificantDigits - size;
		if (maximumFractionDigits !== undefined) {
			isBySignificant =
				roundingPriority === "morePrecision"
					? bySignificant > maximumFractionDigits
					: bySignificant < maximumFractionDigits;
			// The least digits are those of whichever count won.
			if (bySignificant === maximumFractionDigits) {
				isBySignificant = roundingPriority !== "morePrecision";
			}
		}
		if (isBySignificant) count = bySignificant;
	}
	const rounded = roundDecimal(decimal, count, roundingMode, roundingIncrement);
	const { digits, point } = rounded;
	if (isBySignificant) {
		least = minimumSignificantDigits - (digits === "" ? 1 : point);
	}
	let whole =
		point <= 0
			? "0"
			: runtime.sliceText(
					digits,
					0,
					point < digits.length ? point : digits.length
				);
	if (point > digits.length) {
		whole += runtime.repeatText("0", point - digits.length);
	}
	if (whole.length < minimumIntegerDigits) {
		whole =
			runtime.repeatText("0", minimumIntegerDigits - whole.length) + whole;
	}
	let fraction =
		point >= digits.length
			? ""
			: (point < 0 ? runtime.repeatText("0", -point) : "") +
				runtime.sliceText(digits, point < 0 ? 0 : point, digits.length);
	const isStripped =
		trailingZeroDisplay === "stripIfInteger" && fraction === "";
	if (fraction.length < least && !isStripped) {
		fraction += runtime.repeatText("0", least - fraction.length);
	}
	return { decimal: rounded, whole, fraction };
};

/**
 * @param {string} text digits
 * @param {string} numberingSystem a numbering system
 * @returns {string} them in it
 */
const localizeDigits = (text, numberingSystem) => {
	if (numberingSystem === "latn") return text;
	const zero = lookUp(NUMBERING_SYSTEMS, numberingSystem);
	let start = 0;
	for (let i = 0; i < zero.length; i++) {
		const unit = runtime.unitAt(zero, i);
		start = start * 16 + unit - (unit >= 97 ? 87 : 48);
	}
	let result = "";
	for (let i = 0; i < text.length; i++) {
		const digit = runtime.unitAt(text, i) - 48;
		result +=
			numberingSystem === "hanidec"
				? runtime.unitTextAt("〇一二三四五六七八九", digit)
				: runtime.textOfPoint(start + digit);
	}
	return result;
};

// The format

/**
 * What an `Intl.NumberFormat` is.
 * @typedef {object} NumberFormatData
 * @property {string} locale the locale
 * @property {string} numberingSystem the numbering system
 * @property {string} style `decimal`, `percent`, `currency` or `unit`
 * @property {string | undefined} currency the currency
 * @property {string | undefined} currencyDisplay how it is written
 * @property {string | undefined} currencySign how it is written when below zero
 * @property {string | undefined} unit the unit
 * @property {string | undefined} unitDisplay how it is written
 * @property {DigitOptions} digits how many digits a number is written with
 * @property {string | false} useGrouping when digits are written in groups
 * @property {string} notation how large and small numbers are written
 * @property {string | undefined} compactDisplay whether that is with words
 * @property {string} signDisplay when a sign is written
 * @property {Function | undefined} format what its `format` is, once asked for
 */

/**
 * A part of what is written: its type and its text.
 * @typedef {string[]} Part
 */

const COMPACT_SHORT = ["", "K", "M", "B", "T"];
const COMPACT_LONG = ["", "thousand", "million", "billion", "trillion"];

/**
 * @param {string} text a unit's name
 * @returns {boolean} whether it is written as one is
 */
const isUnit = (text) => {
	const known = (/** @type {string} */ name) =>
		runtime.findText(name, "-per-", 0) === -1 &&
		lookUp(UNITS, name) !== undefined;
	if (known(text)) return true;
	const at = runtime.findText(text, "-per-", 0);
	return (
		at !== -1 &&
		known(runtime.sliceText(text, 0, at)) &&
		known(runtime.sliceText(text, at + 5, text.length))
	);
};

/**
 * @param {string} table a currency's or unit's texts, by how many it has: one, then more after a slash, `s` added when not there
 * @param {boolean} isOne whether there is just one
 * @returns {string} the text
 */
const chooseForm = (table, isOne) => {
	const at = runtime.findText(table, "/", 1);
	if (at === -1) return table;
	return isOne
		? runtime.sliceText(table, 0, at)
		: runtime.sliceText(table, at + 1, table.length);
};

/**
 * @param {string} text texts between semicolons
 * @param {number} place which one is wanted
 * @returns {string} it
 */
const sectionOf = (text, place) => runtime.splitText(text, ";", 3)[place];

/**
 * @param {string} unit a unit
 * @param {string} unitDisplay how it is written
 * @param {boolean} isOne whether there is just one
 * @returns {string} what follows the number
 */
const unitText = (unit, unitDisplay, isOne) => {
	const place = unitDisplay === "long" ? 0 : unitDisplay === "short" ? 1 : 2;
	const own = lookUp(UNITS, unit);
	if (own !== undefined) {
		// `′` and `/` are not what separates forms when a unit has just one.
		return chooseForm(sectionOf(own, place), isOne);
	}
	const at = runtime.findText(unit, "-per-", 0);
	const numerator = runtime.sliceText(unit, 0, at);
	const denominator = runtime.sliceText(unit, at + 5, unit.length);
	const text = chooseForm(
		sectionOf(/** @type {string} */ (lookUp(UNITS, numerator)), place),
		isOne
	);
	return numerator === "percent" && place > 0
		? text
		: text +
				sectionOf(
					/** @type {string} */ (lookUp(DENOMINATORS, denominator)),
					place
				);
};

/**
 * @param {string} currency a currency
 * @param {string} currencyDisplay how it is written
 * @returns {string} its symbol
 */
const currencyText = (currency, currencyDisplay) => {
	const symbols =
		currencyDisplay === "code" ? undefined : lookUp(CURRENCY_SYMBOLS, currency);
	return symbols === undefined
		? currency
		: chooseForm(symbols, currencyDisplay === "symbol");
};

/**
 * @param {string} currency a currency
 * @param {boolean} isOne whether there is just one
 * @returns {string} its name after a number
 */
const currencyName = (currency, isOne) => {
	const names = lookUp(CURRENCY_UNITS, currency);
	if (names === undefined) return currency;
	return isOne || runtime.findText(names, "/", 0) !== -1
		? chooseForm(names, isOne)
		: `${names}s`;
};

/**
 * @param {string} text a currency's symbol
 * @returns {boolean} whether it ends with a letter or a point, which a space separates from digits
 */
const needsSpace = (text) => {
	const unit = runtime.unitAt(text, text.length - 1);
	const lower = unit | 32;
	return (
		unit === 46 || (lower >= 97 && lower <= 122) || (unit >= 192 && unit < 592)
	);
};

/**
 * A number split in what is written around it.
 * @typedef {object} WrittenNumber
 * @property {Part[]} before what is before its digits
 * @property {Part[]} digits the digits, with groups and point
 * @property {Part[]} scale the exponent or what a compact number is counted in
 * @property {Part[]} after what is after them
 */

/**
 * @param {NumberFormatData} format how it is written
 * @param {Decimal} decimal a number
 * @returns {number} the power of ten its digits are counted in
 */
const exponentOf = (format, decimal) => {
	const { notation } = format;
	if (notation === "standard" || decimal.type !== IS_FINITE) return 0;
	/**
	 * @param {number} magnitude a power of ten
	 * @returns {number} the one a number that large is counted in
	 */
	const exponentFor = (magnitude) => {
		if (notation === "scientific") return magnitude;
		const thousands = runtime.floor(magnitude / 3) * 3;
		if (notation === "engineering") return thousands;
		return thousands < 0 ? 0 : thousands > 12 ? 12 : thousands;
	};
	if (decimal.digits === "") return 0;
	const magnitude = decimal.point - 1;
	const exponent = exponentFor(magnitude);
	const { decimal: rounded } = writeDigits(
		format.digits,
		newDecimal(false, decimal.digits, decimal.point - exponent)
	);
	// It may round up to the next power.
	return rounded.point - 1 > magnitude - exponent && rounded.digits !== ""
		? exponentFor(magnitude + 1)
		: exponent;
};

/**
 * `PartitionNumberPattern`.
 * @param {NumberFormatData} format how it is written
 * @param {Decimal} given a number
 * @returns {WrittenNumber} what is written
 */
const writeNumber = (format, given) => {
	const {
		numberingSystem,
		style,
		currency,
		currencyDisplay,
		currencySign,
		unit,
		unitDisplay,
		useGrouping,
		notation,
		compactDisplay,
		signDisplay
	} = format;
	let decimal = given;
	const { type, isNegative } = given;
	const isArabic = numberingSystem === "arab" || numberingSystem === "arabext";
	const push = (
		/** @type {Part[]} */ parts,
		/** @type {string} */ name,
		/** @type {string} */ value
	) => {
		runtime.push(parts, [name, value]);
	};
	/** @type {Part[]} */
	const before = [];
	/** @type {Part[]} */
	const digits = [];
	/** @type {Part[]} */
	const scale = [];
	/** @type {Part[]} */
	const after = [];
	let isOne = false;
	let isZero = type === IS_NOT_A_NUMBER;
	if (type !== IS_FINITE) {
		if (type === IS_INFINITE) push(digits, "infinity", "∞");
		else push(digits, "nan", "NaN");
	} else {
		if (style === "percent") {
			decimal = newDecimal(isNegative, decimal.digits, decimal.point + 2);
		}
		const exponent = exponentOf(format, decimal);
		const {
			decimal: rounded,
			whole,
			fraction
		} = writeDigits(
			format.digits,
			newDecimal(isNegative, decimal.digits, decimal.point - exponent)
		);
		isZero = rounded.digits === "";
		isOne = whole === "1" && fraction === "" && exponent === 0;
		const isGrouped =
			useGrouping !== false &&
			whole.length > (useGrouping === "min2" ? 4 : 3) &&
			(notation === "standard" || notation === "compact");
		if (isGrouped) {
			const first = whole.length % 3 || 3;
			for (let i = 0; i < whole.length; i = i === 0 ? first : i + 3) {
				if (i > 0) push(digits, "group", isArabic ? "٬" : ",");
				push(
					digits,
					"integer",
					localizeDigits(
						runtime.sliceText(whole, i, i === 0 ? first : i + 3),
						numberingSystem
					)
				);
			}
		} else {
			push(digits, "integer", localizeDigits(whole, numberingSystem));
		}
		if (fraction !== "") {
			push(digits, "decimal", isArabic ? "٫" : ".");
			push(digits, "fraction", localizeDigits(fraction, numberingSystem));
		}
		if (notation === "compact") {
			if (exponent > 0) {
				// The words of a currency's symbol are short ones.
				const isLong =
					compactDisplay === "long" &&
					(style !== "currency" || currencyDisplay === "name");
				if (isLong) push(scale, "literal", " ");
				push(
					scale,
					"compact",
					(isLong ? COMPACT_LONG : COMPACT_SHORT)[exponent / 3]
				);
			}
		} else if (notation !== "standard") {
			push(scale, "exponentSeparator", "E");
			if (exponent < 0) push(scale, "exponentMinusSign", "-");
			push(
				scale,
				"exponentInteger",
				localizeDigits(
					`${exponent < 0 ? -exponent : exponent}`,
					numberingSystem
				)
			);
		}
	}
	const hasMinus =
		isNegative &&
		signDisplay !== "never" &&
		(!isZero || signDisplay === "auto" || signDisplay === "always");
	const hasPlus =
		!isNegative &&
		(signDisplay === "always" || (signDisplay === "exceptZero" && !isZero));
	const isSymbol = style === "currency" && currencyDisplay !== "name";
	const isAccounting = isSymbol && currencySign === "accounting";
	if (hasMinus) {
		if (isAccounting) {
			push(before, "literal", "(");
		} else {
			if (isArabic) push(before, "literal", ARABIC_MARK);
			push(before, "minusSign", "-");
		}
	} else if (hasPlus) {
		push(before, "plusSign", "+");
	}
	if (isSymbol) {
		const symbol = currencyText(currency, currencyDisplay);
		push(before, "currency", symbol);
		if (type === IS_FINITE && needsSpace(symbol)) {
			push(before, "literal", NO_BREAK_SPACE);
		}
		if (hasMinus && isAccounting) push(after, "literal", ")");
	} else if (style === "currency") {
		push(after, "literal", " ");
		push(after, "currency", currencyName(currency, isOne));
	} else if (style === "percent") {
		push(after, "percentSign", "%");
	} else if (style === "unit") {
		const text = unitText(unit, unitDisplay, isOne);
		const isSpaced = runtime.unitAt(text, 0) === 32;
		if (isSpaced) push(after, "literal", " ");
		push(
			after,
			"unit",
			isSpaced ? runtime.sliceText(text, 1, text.length) : text
		);
	}
	return { before, digits, scale, after };
};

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
 * @param {NumberFormatData} format how it is written
 * @param {Decimal} decimal a number
 * @returns {Part[]} the parts of what is written
 */
const partsOfNumber = (format, decimal) => {
	const { before, digits, scale, after } = writeNumber(format, decimal);
	return joinParts([before, digits, scale, after]);
};

/**
 * @param {Part[]} parts parts
 * @returns {string} their text
 */
const textOfParts = (parts) => {
	let text = "";
	for (let i = 0; i < parts.length; i++) text += parts[i][1];
	return text;
};

/**
 * @param {Part[]} parts parts, a third entry saying where of a range each is from
 * @returns {object[]} them as a method gives them
 */
const objectsOfParts = (parts) => {
	/** @type {object[]} */
	const list = [];
	for (let i = 0; i < parts.length; i++) {
		runtime.push(
			list,
			parts[i].length === 2
				? { type: parts[i][0], value: parts[i][1] }
				: { type: parts[i][0], value: parts[i][1], source: parts[i][2] }
		);
	}
	return list;
};

/**
 * `PartitionNumberRangePattern`.
 * @param {NumberFormatData} format how they are written
 * @param {Decimal} start a number
 * @param {Decimal} end another
 * @returns {Part[]} the parts of what is written
 */
const partsOfRange = (format, start, end) => {
	if (start.type === IS_NOT_A_NUMBER || end.type === IS_NOT_A_NUMBER) {
		throw new RangeError("Invalid time value");
	}
	const first = writeNumber(format, start);
	const second = writeNumber(format, end);
	/**
	 * @param {Part[]} parts parts
	 * @param {string} source where they are from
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
	const wholeOf = (/** @type {WrittenNumber} */ written) =>
		textOfParts(
			joinParts([written.before, written.digits, written.scale, written.after])
		);
	if (wholeOf(first) === wholeOf(second)) {
		/** @type {Part[]} */
		const sign =
			first.before.length > 0 && first.before[0][1] === "("
				? []
				: [["approximatelySign", "~", "shared"]];
		return joinParts([
			sign,
			from(first.before, "shared"),
			from(first.digits, "shared"),
			from(first.scale, "shared"),
			from(first.after, "shared")
		]);
	}
	const isSame = (/** @type {Part[]} */ one, /** @type {Part[]} */ other) =>
		textOfParts(one) === textOfParts(other) ||
		// The space after a symbol is not there before `∞`.
		textOfParts(one) === textOfParts(other) + NO_BREAK_SPACE;
	const { style, notation, currencyDisplay, unit, unitDisplay } = format;
	// Names are written once, and signs like `%` with both.
	const isName =
		(style === "unit" && (unit !== "percent" || unitDisplay === "long")) ||
		(style === "currency" && currencyDisplay === "name");
	const isScaled = notation === "compact";
	// What is written around both numbers is written once when it is longer than a sign.
	const compactSize = isScaled ? textOfParts(first.scale).length : 0;
	const size =
		textOfParts(first.before).length +
		(isName ? 0 : textOfParts(first.after).length) +
		(isName ? 0 : compactSize);
	const isScaleShared =
		isScaled &&
		isSame(first.scale, second.scale) &&
		(isName ? compactSize > 1 : size > 1) &&
		(isName || isSame(first.before, second.before));
	const isAroundShared =
		(isScaleShared || !isScaled || compactSize === 0) &&
		(isName || isSame(first.after, second.after)) &&
		isSame(first.before, second.before) &&
		size > 1;
	/**
	 * @param {boolean} isBefore whether what is before the numbers
	 * @param {WrittenNumber} written a number
	 * @param {string} source where it is from
	 * @returns {Part[]} what is written with that number only
	 */
	const own = (isBefore, written, source) =>
		isBefore
			? isAroundShared
				? []
				: from(written.before, source)
			: joinParts([
					isScaleShared ? [] : from(written.scale, source),
					isName || isAroundShared ? [] : from(written.after, source)
				]);
	const shared = (
		/** @type {boolean} */ isShared,
		/** @type {Part[]} */ parts
	) => (isShared ? from(parts, "shared") : []);
	const isSpaced =
		own(true, first, "").length + own(false, first, "").length > 0;
	return joinParts([
		shared(isAroundShared, first.before),
		own(true, first, "startRange"),
		from(first.digits, "startRange"),
		own(false, first, "startRange"),
		[["literal", isSpaced ? " – " : "–", "shared"]],
		own(true, second, "endRange"),
		from(second.digits, "endRange"),
		own(false, second, "endRange"),
		shared(isScaleShared, first.scale),
		shared(isName || isAroundShared, second.after)
	]);
};

/**
 * `SetNumberFormatUnitOptions`, and all the others.
 * @param {unknown} locales the locales asked for
 * @param {unknown} given the options
 * @returns {NumberFormatData} what an `Intl.NumberFormat` of them is
 */
const readNumberFormat = (locales, given) => {
	const requested = canonicalizeList(locales);
	const options = coerceOptions(given);
	readMatcher(options);
	const numberingSystem = typeOption(options, "numberingSystem");
	const { locale, values } = resolveLocale(requested, [
		{ key: "nu", option: numberingSystem, isKnown: isNumberingSystem }
	]);
	const style = textOption(
		options,
		"style",
		["decimal", "percent", "currency", "unit"],
		"decimal"
	);
	const currency = textOption(options, "currency", undefined);
	if (currency === undefined) {
		if (style === "currency") {
			throw new TypeError("Currency code is required with currency style.");
		}
	} else if (!isPart(runtime.lowerText(currency), 3, 3, false)) {
		throw new RangeError(`Invalid currency code : ${currency}`);
	}
	const currencyDisplay = textOption(
		options,
		"currencyDisplay",
		["code", "symbol", "narrowSymbol", "name"],
		"symbol"
	);
	const currencySign = textOption(
		options,
		"currencySign",
		["standard", "accounting"],
		"standard"
	);
	const unit = textOption(options, "unit", undefined);
	if (unit === undefined) {
		if (style === "unit") {
			throw new TypeError("Unit is required with unit style.");
		}
	} else if (!isUnit(unit)) {
		throw new RangeError(
			`Invalid unit argument for Intl.NumberFormat() '${unit}'`
		);
	}
	const unitDisplay = textOption(
		options,
		"unitDisplay",
		["short", "narrow", "long"],
		"short"
	);
	const isCurrency = style === "currency";
	const code = isCurrency ? runtime.upperText(currency) : undefined;
	const notation = textOption(
		options,
		"notation",
		["standard", "scientific", "engineering", "compact"],
		"standard"
	);
	let least = 0;
	let most = style === "percent" ? 0 : 3;
	if (isCurrency && notation === "standard") {
		const known = lookUp(CURRENCY_DIGITS, code);
		least = known === undefined ? 2 : runtime.toNumber(known);
		most = least;
	}
	const isCompact = notation === "compact";
	if (isCurrency && isCompact) most = 0;
	const digits = readDigitOptions(options, least, most, isCompact);
	const compactDisplay = textOption(
		options,
		"compactDisplay",
		["short", "long"],
		"short"
	);
	return {
		locale,
		numberingSystem: values[0] === undefined ? "latn" : values[0],
		style,
		currency: code,
		currencyDisplay: isCurrency ? currencyDisplay : undefined,
		currencySign: isCurrency ? currencySign : undefined,
		unit: style === "unit" ? unit : undefined,
		unitDisplay: style === "unit" ? unitDisplay : undefined,
		digits,
		notation,
		compactDisplay: isCompact ? compactDisplay : undefined,
		useGrouping: groupingOption(options, isCompact ? "min2" : "auto"),
		signDisplay: textOption(
			options,
			"signDisplay",
			["auto", "never", "always", "exceptZero", "negative"],
			"auto"
		),
		format: undefined
	};
};

/**
 * `GetBooleanOrStringNumberFormatOption`, of `useGrouping`.
 * @param {object} options the options
 * @param {string} fallback what it is by default
 * @returns {string | false} its value
 */
const groupingOption = (options, fallback) => {
	const value = options.useGrouping;
	if (value === undefined) return fallback;
	if (value === true) return "always";
	if (!runtime.toBoolean(value)) return false;
	const text = runtime.toText(value);
	if (text === "true" || text === "false") return fallback;
	if (text === "min2" || text === "auto" || text === "always") return text;
	throw new RangeError(
		`Value ${text} out of range for Intl.NumberFormat options property useGrouping`
	);
};

const FALLBACK = runtime.newSymbol("IntlLegacyConstructedSymbol");

/**
 * `ChainNumberFormat` and `ChainDateTimeFormat`: what a constructor called
 * without `new` on one of its objects does.
 * @param {Function} constructor the constructor
 * @param {unknown} receiver its `this`
 * @param {object} made the object it made
 * @returns {object} what it returns
 */
const chain = (constructor, receiver, made) => {
	if (
		!runtime.isObject(receiver) ||
		!runtime.ordinaryHasInstance(constructor, receiver)
	) {
		return made;
	}
	if (!runtime.defineData(receiver, runtime.toKey(FALLBACK), made, 0)) {
		throw new TypeError(`Cannot redefine property: ${show(FALLBACK)}`);
	}
	return receiver;
};

/**
 * `UnwrapNumberFormat` and `UnwrapDateTimeFormat`.
 * @param {Function} constructor the constructor
 * @param {unknown} value `this` of a method
 * @param {number} type the class wanted, one of `CLASS_*`
 * @returns {unknown} what it is, or the object it was given
 */
const unwrap = (constructor, value, type) =>
	dataIn(
		runtime.isObject(value) &&
			runtime.classOf(value) !== type &&
			runtime.ordinaryHasInstance(constructor, value)
			? value[FALLBACK]
			: value,
		type
	);

/**
 * @param {DigitOptions} digits how many digits a number is written with
 * @returns {unknown[]} names and values for `resolvedOptions`
 */
const digitEntries = (digits) => [
	"minimumIntegerDigits",
	digits.minimumIntegerDigits,
	"minimumFractionDigits",
	digits.minimumFractionDigits,
	"maximumFractionDigits",
	digits.maximumFractionDigits,
	"minimumSignificantDigits",
	digits.minimumSignificantDigits,
	"maximumSignificantDigits",
	digits.maximumSignificantDigits
];

/**
 * @param {DigitOptions} digits how many digits a number is written with
 * @returns {unknown[]} the names and values that come last
 */
const roundingEntries = (digits) => [
	"roundingIncrement",
	digits.roundingIncrement,
	"roundingMode",
	MODES[digits.roundingMode],
	"roundingPriority",
	digits.roundingPriority,
	"trailingZeroDisplay",
	digits.trailingZeroDisplay
];

/**
 * @param {unknown[][]} lists names and values
 * @returns {object} an object of all of them
 */
const objectOfAll = (lists) => {
	/** @type {unknown[]} */
	const all = [];
	for (let i = 0; i < lists.length; i++) {
		for (let j = 0; j < lists[i].length; j++) runtime.push(all, lists[i][j]);
	}
	return objectOf(all);
};

/**
 * @param {unknown} start what a range starts with
 * @param {unknown} end what it ends with
 * @returns {void}
 */
const checkRange = (start, end) => {
	if (start === undefined || end === undefined) {
		throw new TypeError("start or end is undefined");
	}
};

const prototype = runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0);
runtime.NUMBER_FORMAT_PROTOTYPE(prototype);
const NumberFormatClass = defineClass(
	CLASS_NUMBER_FORMAT,
	0,
	function (locales = undefined, options = undefined) {
		const made = makeObject(CLASS_NUMBER_FORMAT, undefined, new.target);
		runtime.setData(made, readNumberFormat(locales, options));
		return new.target === undefined
			? chain(NumberFormatClass, this, made)
			: made;
	},
	prototype
);
defineMethods(prototype, {
	get format() {
		const data = unwrap(NumberFormatClass, this, CLASS_NUMBER_FORMAT);
		if (data.format === undefined) {
			data.format = nameless((value) =>
				textOfParts(partsOfNumber(data, toDecimal(value)))
			);
		}
		return data.format;
	},
	formatRange(start, end) {
		const data = dataIn(this, CLASS_NUMBER_FORMAT);
		checkRange(start, end);
		const first = toDecimal(start);
		return textOfParts(partsOfRange(data, first, toDecimal(end)));
	},
	formatRangeToParts(start, end) {
		const data = dataIn(this, CLASS_NUMBER_FORMAT);
		checkRange(start, end);
		const first = toDecimal(start);
		return objectsOfParts(partsOfRange(data, first, toDecimal(end)));
	},
	formatToParts(value) {
		const data = dataIn(this, CLASS_NUMBER_FORMAT);
		return objectsOfParts(partsOfNumber(data, toDecimal(value)));
	},
	resolvedOptions() {
		const data = unwrap(NumberFormatClass, this, CLASS_NUMBER_FORMAT);
		return objectOfAll([
			[
				"locale",
				data.locale,
				"numberingSystem",
				data.numberingSystem,
				"style",
				data.style,
				"currency",
				data.currency,
				"currencyDisplay",
				data.currencyDisplay,
				"currencySign",
				data.currencySign,
				"unit",
				data.unit,
				"unitDisplay",
				data.unitDisplay
			],
			digitEntries(data.digits),
			[
				"useGrouping",
				data.useGrouping,
				"notation",
				data.notation,
				"compactDisplay",
				data.compactDisplay,
				"signDisplay",
				data.signDisplay
			],
			roundingEntries(data.digits)
		]);
	}
});

/**
 * @param {Function} callee a function
 * @returns {Function} it without a name
 */
const nameless = (callee) => {
	defineValue(callee, "name", "", CONFIGURABLE);
	return callee;
};

module.exports = {
	NumberFormatClass,
	chain,
	checkRange,
	digitEntries,
	localizeDigits,
	nameless,
	objectOfAll,
	objectsOfParts,
	partsOfNumber,
	readDigitOptions,
	readNumberFormat,
	roundingEntries,
	textOfParts,
	toDecimal,
	unwrap,
	writeDigits
};
