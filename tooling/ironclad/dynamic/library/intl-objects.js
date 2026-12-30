/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * How the classes of `Intl` are defined.
 */

const {
	CONFIGURABLE,
	defineMethods,
	defineValue,
	makeConstructor
} = require("./define");
const { TypeError, showPlain } = require("./errors");
const { supportedLocales } = require("./intl-tags");

// The classes, in the order of their prototypes among the intrinsics.
const CLASS_LOCALE = 140;
const CLASS_NUMBER_FORMAT = 141;
const CLASS_DATE_TIME_FORMAT = 142;
const CLASS_PLURAL_RULES = 143;
const CLASS_COLLATOR = 144;
const CLASS_LIST_FORMAT = 145;
const CLASS_RELATIVE_TIME_FORMAT = 146;
const CLASS_SEGMENTER = 147;
const CLASS_DISPLAY_NAMES = 148;
const CLASS_SEGMENTS = 149;
const CLASS_SEGMENT_ITERATOR = 150;
const PROTOTYPES = 220;
// One text, not one for each, so that none asks for the class it names.
const NAMES =
	"Locale NumberFormat DateTimeFormat PluralRules Collator ListFormat RelativeTimeFormat Segmenter DisplayNames";

/**
 * @param {number} type one of `CLASS_*`
 * @returns {string} the class's name
 */
const nameOfClass = (type) =>
	runtime.splitText(NAMES, " ", 9)[type - CLASS_LOCALE];

/**
 * Defines a class of `Intl`.
 * @param {number} type one of `CLASS_*`
 * @param {number} length how many arguments its constructor needs
 * @param {Function} constructor its constructor
 * @param {object} prototype the prototype of its objects
 * @returns {Function} it
 */
const defineClass = (type, length, constructor, prototype) => {
	const name = nameOfClass(type);
	makeConstructor(name, length, constructor, prototype);
	defineValue(
		prototype,
		runtime.SYMBOL_TO_STRING_TAG(),
		`Intl.${name}`,
		CONFIGURABLE
	);
	if (type !== CLASS_LOCALE) {
		defineMethods(constructor, {
			supportedLocalesOf(locales, options = undefined) {
				return supportedLocales(locales, options);
			}
		});
	}
	return constructor;
};

/**
 * @param {number} type one of `CLASS_*`
 * @param {unknown} data what the object is
 * @param {Function=} target what `new` was used with, none to use the class itself
 * @returns {object} an object of that class
 */
const makeObject = (type, data, target = undefined) => {
	const made =
		target === undefined
			? runtime.newObject(runtime.intrinsic(type + PROTOTYPES), type)
			: runtime.createFrom(target, type + PROTOTYPES, type);
	runtime.setData(made, data);
	return made;
};

/**
 * @param {unknown} value `this` of a method
 * @param {number} type one of `CLASS_*`
 * @returns {unknown} what it is
 */
const dataIn = (value, type) => {
	if (runtime.classOf(value) !== type) {
		throw new TypeError(
			`Method called on incompatible receiver ${showPlain(value)}`
		);
	}
	return runtime.dataOf(value);
};

/**
 * @param {Function | undefined} target `new.target` of a constructor
 * @param {number} type one of `CLASS_*`
 * @returns {void}
 */
const checkNew = (target, type) => {
	if (target === undefined) {
		throw new TypeError(`Constructor Intl.${nameOfClass(type)} requires 'new'`);
	}
};

/**
 * Copies the entries of a list into an object, without those that have no value.
 * @param {unknown[]} entries names, each followed by its value
 * @returns {object} the object
 */
const objectOf = (entries) => {
	const made = {};
	for (let i = 0; i < entries.length; i += 2) {
		if (entries[i + 1] !== undefined) {
			defineValue(made, entries[i], entries[i + 1], 7);
		}
	}
	return made;
};

module.exports = {
	CLASS_COLLATOR,
	CLASS_DATE_TIME_FORMAT,
	CLASS_DISPLAY_NAMES,
	CLASS_LIST_FORMAT,
	CLASS_LOCALE,
	CLASS_NUMBER_FORMAT,
	CLASS_PLURAL_RULES,
	CLASS_RELATIVE_TIME_FORMAT,
	CLASS_SEGMENTER,
	CLASS_SEGMENTS,
	CLASS_SEGMENT_ITERATOR,
	checkNew,
	dataIn,
	defineClass,
	makeObject,
	objectOf
};
