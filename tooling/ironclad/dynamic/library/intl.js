/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/* cspell:ignore segmenters */

/**
 * `Intl`: American English, which every other locale falls back to. It is
 * linked only into a program that names it, or gives a locale to a method.
 */

const {
	CONFIGURABLE,
	HIDDEN,
	defineGlobal,
	defineMethods,
	defineValue
} = require("./define");
const { RangeError } = require("./errors");
const { CollatorClass } = require("./intl-collators");
const { CURRENCY_NAMES, NUMBERING_SYSTEMS, UNITS } = require("./intl-data");
const { DateTimeFormatClass } = require("./intl-dates");
const { LocaleClass } = require("./intl-locales");
const { DisplayNamesClass } = require("./intl-names");
const { NumberFormatClass } = require("./intl-numbers");
const { SegmenterClass } = require("./intl-segmenters");
const { canonicalizeList, sortTexts } = require("./intl-tags");
const {
	ListFormatClass,
	PluralRulesClass,
	RelativeTimeFormatClass
} = require("./intl-words");
const { allZones } = require("./zones");

/**
 * @param {string} table entries `|key=value` of `intl-data.js`
 * @returns {string[]} their keys, sorted
 */
const keysOf = (table) => {
	/** @type {string[]} */
	const keys = [];
	let at = 0;
	for (;;) {
		const end = runtime.findText(table, "=", at);
		if (end === -1) return sortTexts(keys);
		runtime.push(keys, runtime.sliceText(table, at + 1, end));
		at = runtime.findText(table, "|", end);
	}
};

const intl = runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0);
defineValue(intl, runtime.SYMBOL_TO_STRING_TAG(), "Intl", CONFIGURABLE);
defineValue(intl, "Collator", CollatorClass, HIDDEN);
defineValue(intl, "DateTimeFormat", DateTimeFormatClass, HIDDEN);
defineValue(intl, "DisplayNames", DisplayNamesClass, HIDDEN);
defineValue(intl, "ListFormat", ListFormatClass, HIDDEN);
defineValue(intl, "Locale", LocaleClass, HIDDEN);
defineValue(intl, "NumberFormat", NumberFormatClass, HIDDEN);
defineValue(intl, "PluralRules", PluralRulesClass, HIDDEN);
defineValue(intl, "RelativeTimeFormat", RelativeTimeFormatClass, HIDDEN);
defineValue(intl, "Segmenter", SegmenterClass, HIDDEN);
defineMethods(intl, {
	getCanonicalLocales(locales) {
		return canonicalizeList(locales);
	},
	supportedValuesOf(key) {
		const name = runtime.toText(key);
		if (name === "calendar") {
			return ["buddhist", "gregory", "iso8601", "japanese", "roc"];
		}
		if (name === "collation") return ["emoji", "eor"];
		if (name === "currency") return keysOf(CURRENCY_NAMES);
		if (name === "numberingSystem") return keysOf(NUMBERING_SYSTEMS);
		if (name === "timeZone") return runtime.splitText(allZones(), " ", 999);
		if (name === "unit") {
			const all = keysOf(UNITS);
			/** @type {string[]} */
			const simple = [];
			for (let i = 0; i < all.length; i++) {
				if (runtime.findText(all[i], "-per-", 0) === -1) {
					runtime.push(simple, all[i]);
				}
			}
			return simple;
		}
		throw new RangeError(`Invalid key : ${name}`);
	}
});
defineGlobal("Intl", intl);
