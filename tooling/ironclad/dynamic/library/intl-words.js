/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/* cspell:ignore qtrs */

/**
 * The classes of `Intl` that choose words: `PluralRules`, `RelativeTimeFormat`
 * and `ListFormat`.
 */

const { defineMethods } = require("./define");
const { RangeError, TypeError, showPlain } = require("./errors");
const {
	checkRange,
	digitEntries,
	objectOfAll,
	partsOfNumber,
	readDigitOptions,
	readNumberFormat,
	roundingEntries,
	toDecimal,
	writeDigits
} = require("./intl-numbers");
const {
	CLASS_LIST_FORMAT,
	CLASS_PLURAL_RULES,
	CLASS_RELATIVE_TIME_FORMAT,
	checkNew,
	dataIn,
	defineClass,
	makeObject
} = require("./intl-objects");
const {
	canonicalizeList,
	coerceOptions,
	isNumberingSystem,
	lookUp,
	readMatcher,
	requireOptions,
	resolveLocale,
	textOption,
	typeOption
} = require("./intl-tags");

/** @import { Decimal, DigitOptions, NumberFormatData } from "./intl-numbers.js" */

// The plurals

/**
 * What an `Intl.PluralRules` is.
 * @typedef {object} PluralRulesData
 * @property {string} locale the locale
 * @property {string} type `cardinal` or `ordinal`
 * @property {string} notation how a number is written
 * @property {string | undefined} compactDisplay whether that is with words
 * @property {DigitOptions} digits how many digits it is written with
 */

/**
 * `ResolvePlural`.
 * @param {PluralRulesData} rules the rules
 * @param {Decimal} decimal a number
 * @returns {{ category: string, text: string }} its category, and its digits
 */
const pluralOf = ({ type, digits }, decimal) => {
	if (decimal.type !== 0) return { category: "other", text: `${decimal.type}` };
	const { decimal: rounded, whole, fraction } = writeDigits(digits, decimal);
	const text = `${whole}.${fraction}`;
	const { length } = whole;
	const last = runtime.unitAt(whole, length - 1) - 48;
	const isTeen = length > 1 && runtime.unitAt(whole, length - 2) === 49;
	let category = "other";
	if (type === "cardinal") {
		// `1.0` is several, and the first is one with zeros after it, too.
		if (fraction === "" && runtime.toNumber(whole) === 1) category = "one";
	} else if (rounded.point >= rounded.digits.length && !isTeen) {
		category =
			last === 1 ? "one" : last === 2 ? "two" : last === 3 ? "few" : "other";
	}
	return { category, text };
};

const pluralPrototype = runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0);
runtime.PLURAL_RULES_PROTOTYPE(pluralPrototype);
const PluralRulesClass = defineClass(
	CLASS_PLURAL_RULES,
	0,
	function (locales = undefined, options = undefined) {
		checkNew(new.target, CLASS_PLURAL_RULES);
		const made = makeObject(CLASS_PLURAL_RULES, undefined, new.target);
		const requested = canonicalizeList(locales);
		const given = coerceOptions(options);
		readMatcher(given);
		const type = textOption(given, "type", ["cardinal", "ordinal"], "cardinal");
		const notation = textOption(
			given,
			"notation",
			["standard", "scientific", "engineering", "compact"],
			"standard"
		);
		const isCompact = notation === "compact";
		const compactDisplay = textOption(
			given,
			"compactDisplay",
			["short", "long"],
			"short"
		);
		runtime.setData(made, {
			locale: resolveLocale(requested, []).locale,
			type,
			notation,
			compactDisplay: isCompact ? compactDisplay : undefined,
			digits: readDigitOptions(given, 0, 3, isCompact)
		});
		return made;
	},
	pluralPrototype
);
defineMethods(pluralPrototype, {
	resolvedOptions() {
		const data = dataIn(this, CLASS_PLURAL_RULES);
		return objectOfAll([
			[
				"locale",
				data.locale,
				"type",
				data.type,
				"notation",
				data.notation,
				"compactDisplay",
				data.compactDisplay
			],
			digitEntries(data.digits),
			[
				"pluralCategories",
				data.type === "cardinal"
					? ["one", "other"]
					: ["one", "two", "few", "other"]
			],
			roundingEntries(data.digits)
		]);
	},
	select(value) {
		const data = dataIn(this, CLASS_PLURAL_RULES);
		return pluralOf(data, toDecimal(runtime.toNumeric(value))).category;
	},
	selectRange(start, end) {
		const data = dataIn(this, CLASS_PLURAL_RULES);
		checkRange(start, end);
		const first = toDecimal(runtime.toNumeric(start));
		const second = toDecimal(runtime.toNumeric(end));
		if (first.type === 2 || second.type === 2) {
			throw new RangeError("Invalid number value");
		}
		const from = pluralOf(data, first);
		const to = pluralOf(data, second);
		return from.text === to.text ? from.category : "other";
	}
});

// Times relative to now

const STYLES = ["long", "short", "narrow"];
// What follows one and several of each unit, by style.
const RELATIVE_UNITS =
	"|second= second/ seconds; sec./ sec.;s/s|minute= minute/ minutes; min./ min.;m/m|hour= hour/ hours; hr./ hr.;h/h|day= day/ days; day/ days;d/d|week= week/ weeks; wk./ wk.;w/w|month= month/ months; mo./ mo.;mo/mo|quarter= quarter/ quarters; qtr./ qtrs.;q/q|year= year/ years; yr./ yr.;y/y|";

/**
 * What an `Intl.RelativeTimeFormat` is.
 * @typedef {object} RelativeTimeFormatData
 * @property {string} locale the locale
 * @property {string} style `long`, `short` or `narrow`
 * @property {string} numeric whether numbers are always written
 * @property {NumberFormatData} format how those are written
 */

/**
 * @param {string} table texts between semicolons, by style
 * @param {string} style the style
 * @returns {string} the text of that style
 */
const styleOf = (table, style) => {
	const parts = runtime.splitText(table, ";", 3);
	return parts[style === STYLES[0] ? 0 : style === STYLES[1] ? 1 : 2];
};

/**
 * @param {unknown} unit what a method is given
 * @returns {string} the unit, in the singular
 */
const toUnit = (unit) => {
	const text = runtime.toText(unit);
	const last = text.length - 1;
	const singular =
		last > 0 && runtime.unitAt(text, last) === 115
			? runtime.sliceText(text, 0, last)
			: text;
	if (lookUp(RELATIVE_UNITS, singular) === undefined) {
		throw new RangeError(
			`Invalid unit argument for Intl.RelativeTimeFormat '${text}'`
		);
	}
	return singular;
};

/**
 * @param {string} unit a unit
 * @param {number} value `-1`, `0` or `1`
 * @param {string} style the style
 * @returns {string} what is said instead of that number of it, `""` for nothing
 */
const wordFor = (unit, value, style) => {
	if (unit === "second") return value === 0 ? "now" : "";
	if (unit === "minute" || unit === "hour") {
		return value === 0 ? `this ${unit}` : "";
	}
	if (unit === "day") {
		return value === 0 ? "today" : value < 0 ? "yesterday" : "tomorrow";
	}
	const name = styleOf(
		/** @type {string} */ (lookUp(RELATIVE_UNITS, unit)),
		style === "narrow" ? "short" : style
	);
	return `${value === 0 ? "this" : value < 0 ? "last" : "next"}${runtime.sliceText(name, 0, runtime.findText(name, "/", 0))}`;
};

/**
 * `PartitionRelativeTimePattern`.
 * @param {RelativeTimeFormatData} data how it is written
 * @param {unknown} given how many
 * @param {unknown} givenUnit of what
 * @returns {string[][]} the parts of what is written, a third entry the unit
 */
const partsOfRelative = (data, given, givenUnit) => {
	const value = runtime.toNumber(given);
	const unit = toUnit(givenUnit);
	if (value - value !== 0) {
		throw new RangeError(
			"Invalid number value for Intl.RelativeTimeFormat.prototype.format()"
		);
	}
	const { style, numeric, format } = data;
	const isPast = value < 0 || (value === 0 && 1 / value < 0);
	if (numeric === "auto" && (value === 0 || value === 1 || value === -1)) {
		const word = wordFor(unit, value, style);
		if (word !== "") return [["literal", word]];
	}
	const parts = partsOfNumber(format, toDecimal(isPast ? -value : value));
	const names = styleOf(
		/** @type {string} */ (lookUp(RELATIVE_UNITS, unit)),
		style
	);
	const at = runtime.findText(names, "/", 0);
	const isOne = parts.length === 1 && (value === 1 || value === -1);
	const name = isOne
		? runtime.sliceText(names, 0, at)
		: runtime.sliceText(names, at + 1, names.length);
	/** @type {string[][]} */
	const all = [];
	if (!isPast) runtime.push(all, ["literal", "in "]);
	for (let i = 0; i < parts.length; i++) {
		runtime.push(all, [parts[i][0], parts[i][1], unit]);
	}
	runtime.push(all, ["literal", isPast ? `${name} ago` : name]);
	return all;
};

const relativePrototype = runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0);
runtime.RELATIVE_TIME_FORMAT_PROTOTYPE(relativePrototype);
const RelativeTimeFormatClass = defineClass(
	CLASS_RELATIVE_TIME_FORMAT,
	0,
	function (locales = undefined, options = undefined) {
		checkNew(new.target, CLASS_RELATIVE_TIME_FORMAT);
		const made = makeObject(CLASS_RELATIVE_TIME_FORMAT, undefined, new.target);
		const requested = canonicalizeList(locales);
		const given = coerceOptions(options);
		readMatcher(given);
		const numberingSystem = typeOption(given, "numberingSystem");
		const { locale, values } = resolveLocale(requested, [
			{ key: "nu", option: numberingSystem, isKnown: isNumberingSystem }
		]);
		const style = textOption(given, "style", STYLES, "long");
		const numeric = textOption(given, "numeric", ["always", "auto"], "always");
		const formatOptions = runtime.newObject(null, 0);
		formatOptions.numberingSystem = values[0];
		runtime.setData(made, {
			locale,
			style,
			numeric,
			format: readNumberFormat(undefined, formatOptions)
		});
		return made;
	},
	relativePrototype
);
defineMethods(relativePrototype, {
	format(value, unit) {
		const data = dataIn(this, CLASS_RELATIVE_TIME_FORMAT);
		const parts = partsOfRelative(data, value, unit);
		let text = "";
		for (let i = 0; i < parts.length; i++) text += parts[i][1];
		return text;
	},
	formatToParts(value, unit) {
		const data = dataIn(this, CLASS_RELATIVE_TIME_FORMAT);
		const parts = partsOfRelative(data, value, unit);
		/** @type {object[]} */
		const list = [];
		for (let i = 0; i < parts.length; i++) {
			runtime.push(
				list,
				parts[i].length === 2
					? { type: parts[i][0], value: parts[i][1] }
					: { type: parts[i][0], value: parts[i][1], unit: parts[i][2] }
			);
		}
		return list;
	},
	resolvedOptions() {
		const data = dataIn(this, CLASS_RELATIVE_TIME_FORMAT);
		return {
			locale: data.locale,
			style: data.style,
			numeric: data.numeric,
			numberingSystem: data.format.numberingSystem
		};
	}
});

// Lists

/**
 * What an `Intl.ListFormat` is.
 * @typedef {object} ListFormatData
 * @property {string} locale the locale
 * @property {string} type `conjunction`, `disjunction` or `unit`
 * @property {string} style `long`, `short` or `narrow`
 */

/**
 * `StringListFromIterable`.
 * @param {unknown} iterable what a method is given
 * @returns {string[]} its strings
 */
const toStrings = (iterable) => {
	/** @type {string[]} */
	const list = [];
	if (iterable === undefined) return list;
	for (const item of iterable) {
		if (typeof item !== "string") {
			throw new TypeError(
				`Iterable yielded ${showPlain(item)} which is not a string`
			);
		}
		runtime.push(list, item);
	}
	return list;
};

/**
 * `CreatePartsFromList`.
 * @param {ListFormatData} data how it is written
 * @param {string[]} items the items
 * @returns {string[][]} the parts of what is written
 */
const partsOfList = ({ type, style }, items) => {
	const isNarrow = style === "narrow";
	const word =
		type === "disjunction"
			? "or"
			: type === "unit" || isNarrow
				? ""
				: style === "short"
					? "&"
					: "and";
	const between = type === "unit" && isNarrow ? " " : ", ";
	const count = items.length;
	/** @type {string[][]} */
	const parts = [];
	for (let i = 0; i < count; i++) {
		if (i > 0) {
			const isLast = i === count - 1 && word !== "";
			runtime.push(parts, [
				"literal",
				isLast ? `${count === 2 ? " " : between}${word} ` : between
			]);
		}
		runtime.push(parts, ["element", items[i]]);
	}
	return parts;
};

const listPrototype = runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0);
runtime.LIST_FORMAT_PROTOTYPE(listPrototype);
const ListFormatClass = defineClass(
	CLASS_LIST_FORMAT,
	0,
	function (locales = undefined, options = undefined) {
		checkNew(new.target, CLASS_LIST_FORMAT);
		const made = makeObject(CLASS_LIST_FORMAT, undefined, new.target);
		const requested = canonicalizeList(locales);
		const given = requireOptions(options);
		readMatcher(given);
		const { locale } = resolveLocale(requested, []);
		const type = textOption(
			given,
			"type",
			["conjunction", "disjunction", "unit"],
			"conjunction"
		);
		const style = textOption(given, "style", STYLES, "long");
		runtime.setData(made, { locale, type, style });
		return made;
	},
	listPrototype
);
defineMethods(listPrototype, {
	format(list) {
		const data = dataIn(this, CLASS_LIST_FORMAT);
		const parts = partsOfList(data, toStrings(list));
		let text = "";
		for (let i = 0; i < parts.length; i++) text += parts[i][1];
		return text;
	},
	formatToParts(list) {
		const data = dataIn(this, CLASS_LIST_FORMAT);
		const parts = partsOfList(data, toStrings(list));
		/** @type {object[]} */
		const made = [];
		for (let i = 0; i < parts.length; i++) {
			runtime.push(made, { type: parts[i][0], value: parts[i][1] });
		}
		return made;
	},
	resolvedOptions() {
		const { locale, type, style } = dataIn(this, CLASS_LIST_FORMAT);
		return { locale, type, style };
	}
});

module.exports = { ListFormatClass, PluralRulesClass, RelativeTimeFormatClass };
