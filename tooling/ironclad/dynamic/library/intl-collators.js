/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `Intl.Collator`: strings in the order of the root collation, for the letters
 * of the Latin, Greek, Cyrillic and Japanese scripts and signs; others go by
 * their code points, after them.
 */

const { defineMethods } = require("./define");
const { COLLATION, EXPANSIONS } = require("./intl-data");
const { nameless } = require("./intl-numbers");
const {
	CLASS_COLLATOR,
	dataIn,
	defineClass,
	makeObject
} = require("./intl-objects");
const {
	canonicalizeList,
	coerceOptions,
	flagOption,
	isIn,
	lookUp,
	readMatcher,
	resolveLocale,
	textOption,
	typeOption
} = require("./intl-tags");

/**
 * What an `Intl.Collator` is.
 * @typedef {object} CollatorData
 * @property {string} locale the locale
 * @property {string} usage `sort` or `search`
 * @property {string} sensitivity which differences matter
 * @property {boolean} ignorePunctuation whether spaces and punctuation do not
 * @property {string} collation the collation
 * @property {boolean} numeric whether digits are compared as numbers
 * @property {string} caseFirst which case comes first, `false` for neither
 * @property {Function | undefined} compare what its `compare` is, once asked for
 */

const NEXT_PRIMARY = 1;
const NEXT_SECONDARY = 2;
// A weight is the letter, then its mark, then its case, each of these below `SPREAD`.
const SPREAD = 64;
const IGNORED = -1;
// Signs past those in the table come before digits, letters after all in it.
const FIRST_OTHER = 1e7;
let firstDigit = 0;
let firstSymbol = 0;

/** @type {Record<string, number> | undefined} */
let weights;

/**
 * Reads the table of weights, the first time it is needed.
 * @returns {Record<string, number>} the weight of each character in it
 */
const readWeights = () => {
	const read = runtime.newObject(null, 0);
	let primary = 1;
	let secondary = 0;
	let tertiary = 0;
	for (let i = 0; i < COLLATION.length; i++) {
		const unit = runtime.unitAt(COLLATION, i);
		if (unit === NEXT_PRIMARY) {
			primary++;
			secondary = 0;
			tertiary = 0;
			continue;
		}
		if (unit === NEXT_SECONDARY) {
			secondary++;
			tertiary = 0;
			continue;
		}
		const weight = (primary * SPREAD + secondary) * SPREAD + tertiary++;
		if (unit === 48) firstDigit = primary;
		// Which the signs that are no punctuation start with.
		else if (unit === 96) firstSymbol = primary;
		read[runtime.unitTextAt(COLLATION, i)] = weight;
	}
	return read;
};

/**
 * @param {number} point a code point that is not in the table
 * @returns {number} its weight
 */
const otherWeight = (point) => {
	if (
		point < 32 ||
		(point >= 127 && point < 160) ||
		(point >= 8203 && point <= 8207) ||
		(point >= 65024 && point <= 65039) ||
		point === 65279
	) {
		return IGNORED;
	}
	const isSign =
		(point >= 8208 && point < 11264) || (point >= 127744 && point < 130048);
	return isSign
		? // Between the last sign and the first digit, in their order.
			(firstDigit - 1 + point / 2e6) * SPREAD * SPREAD
		: (FIRST_OTHER + point) * SPREAD * SPREAD;
};

/**
 * @param {number} point a code point
 * @returns {boolean} whether it is a mark on the letter before it
 */
const isMark = (point) =>
	(point >= 768 && point < 880) || (point >= 12441 && point <= 12442);

/**
 * What a string is compared by.
 * @typedef {object} SortKey
 * @property {number[]} primary its letters
 * @property {number[]} secondary their marks
 * @property {number[]} tertiary their cases and other forms
 * @property {number[]} cases whether each letter is a capital one
 */

/**
 * @param {string} text a string
 * @param {boolean} isPunctuationIgnored whether spaces and punctuation are
 * @param {boolean} isNumeric whether digits are read as numbers
 * @returns {SortKey} what it is compared by
 */
const keyOf = (text, isPunctuationIgnored, isNumeric) => {
	if (weights === undefined) weights = readWeights();
	const table = weights;
	const normalized = runtime.normalizeText(text, false, false);
	/** @type {SortKey} */
	const key = { primary: [], secondary: [], tertiary: [], cases: [] };
	const { primary, secondary, tertiary, cases } = key;
	/**
	 * @param {string} part a string
	 * @param {number} from where it starts
	 * @returns {void}
	 */
	const read = (part, from) => {
		const { length } = part;
		for (let i = from; i < length;) {
			const point = runtime.pointAt(part, i);
			if (isNumeric && point >= 48 && point <= 57) {
				let end = i;
				while (runtime.unitAt(part, i) === 48 && i + 1 < length) i++;
				const start = i;
				while (
					end < length &&
					runtime.unitAt(part, end) >= 48 &&
					runtime.unitAt(part, end) <= 57
				) {
					end++;
				}
				if (start > end) i = end;
				// The more digits the larger, then digit by digit.
				runtime.push(primary, firstDigit + (end - i) / 1e6);
				for (; i < end; i++) {
					runtime.push(primary, runtime.unitAt(part, i) - 48);
				}
				runtime.push(secondary, 0);
				runtime.push(tertiary, 0);
				continue;
			}
			const size = point > 65535 ? 2 : 1;
			const letter = runtime.sliceText(part, i, i + size);
			i += size;
			if (isMark(point)) {
				runtime.push(secondary, point);
				continue;
			}
			const known = table[letter];
			if (known === undefined) {
				const wide = lookUp(EXPANSIONS, letter);
				if (wide !== undefined) {
					const { length: count } = primary;
					read(wide, 0);
					if (primary.length === count) continue;
					// It sorts right after the letters it stands for, some as if with a mark.
					const isLetter =
						runtime.normalizeText(letter, true, false) === letter;
					runtime.push(isLetter ? secondary : tertiary, 1);
					continue;
				}
			}
			const weight = known === undefined ? otherWeight(point) : known;
			if (weight === IGNORED) continue;
			const first = runtime.floor(weight / (SPREAD * SPREAD));
			if (isPunctuationIgnored && first < firstSymbol) continue;
			runtime.push(primary, known === undefined ? weight / 4096 : first);
			runtime.push(secondary, runtime.floor(weight / SPREAD) % SPREAD);
			runtime.push(tertiary, runtime.floor(weight) % SPREAD);
			runtime.push(cases, runtime.lowerText(letter) === letter ? 0 : 1);
		}
	};
	read(normalized, 0);
	return key;
};

/**
 * @param {number[]} first numbers
 * @param {number[]} second others
 * @returns {number} `-1`, `0` or `1` as the first come before, with or after
 */
const compareLists = (first, second) => {
	const count = first.length < second.length ? first.length : second.length;
	for (let i = 0; i < count; i++) {
		if (first[i] !== second[i]) return first[i] < second[i] ? -1 : 1;
	}
	return first.length === second.length
		? 0
		: first.length < second.length
			? -1
			: 1;
};

/**
 * `CompareStrings`.
 * @param {CollatorData} collator what matters
 * @param {string} first a string
 * @param {string} second another
 * @returns {number} `-1`, `0` or `1` as the first comes before, with or after
 */
const compareStrings = (collator, first, second) => {
	if (first === second) return 0;
	const { sensitivity, ignorePunctuation, numeric, caseFirst } = collator;
	const one = keyOf(first, ignorePunctuation, numeric);
	const other = keyOf(second, ignorePunctuation, numeric);
	const order = compareLists(one.primary, other.primary);
	if (order !== 0 || sensitivity === "base") return order;
	const byCase = compareLists(one.cases, other.cases);
	if (sensitivity === "case") return byCase;
	const byMark = compareLists(one.secondary, other.secondary);
	if (byMark !== 0 || sensitivity === "accent") return byMark;
	return caseFirst === "upper" && byCase !== 0
		? 0 - byCase
		: compareLists(one.tertiary, other.tertiary);
};

/**
 * `InitializeCollator`.
 * @param {unknown} locales the locales asked for
 * @param {unknown} options the options
 * @returns {CollatorData} what an `Intl.Collator` of them is
 */
const readCollator = (locales, options) => {
	const requested = canonicalizeList(locales);
	const given = coerceOptions(options);
	const usage = textOption(given, "usage", ["sort", "search"], "sort");
	readMatcher(given);
	const collation = typeOption(given, "collation");
	const isNumeric = flagOption(given, "numeric");
	const caseFirst = textOption(given, "caseFirst", ["upper", "lower", "false"]);
	const { locale, values } = resolveLocale(requested, [
		{
			key: "co",
			option: collation,
			isKnown: (value) => value === "emoji" || value === "eor"
		},
		{
			key: "kf",
			option: caseFirst,
			isKnown: (value) => isIn(["upper", "lower", "false"], value)
		},
		{
			key: "kn",
			option: isNumeric === undefined ? undefined : `${isNumeric}`,
			isKnown: (value) => value === "true" || value === "false"
		}
	]);
	const sensitivity = textOption(
		given,
		"sensitivity",
		["base", "accent", "case", "variant"],
		"variant"
	);
	const ignorePunctuation = flagOption(given, "ignorePunctuation");
	return {
		locale,
		usage,
		sensitivity,
		ignorePunctuation: ignorePunctuation === true,
		collation: values[0] === undefined ? "default" : values[0],
		numeric: values[2] === "true",
		caseFirst: values[1] === undefined ? "false" : values[1],
		compare: undefined
	};
};

const prototype = runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0);
runtime.COLLATOR_PROTOTYPE(prototype);
const CollatorClass = defineClass(
	CLASS_COLLATOR,
	0,
	function (locales = undefined, options = undefined) {
		const made = makeObject(CLASS_COLLATOR, undefined, new.target);
		runtime.setData(made, readCollator(locales, options));
		return made;
	},
	prototype
);
defineMethods(prototype, {
	get compare() {
		const data = dataIn(this, CLASS_COLLATOR);
		if (data.compare === undefined) {
			data.compare = nameless((x, y) =>
				compareStrings(data, runtime.toText(x), runtime.toText(y))
			);
		}
		return data.compare;
	},
	resolvedOptions() {
		const {
			locale,
			usage,
			sensitivity,
			ignorePunctuation,
			collation,
			numeric,
			caseFirst
		} = dataIn(this, CLASS_COLLATOR);
		return {
			locale,
			usage,
			sensitivity,
			ignorePunctuation,
			collation,
			numeric,
			caseFirst
		};
	}
});

module.exports = {
	CollatorClass,
	compareStrings,
	readCollator
};
