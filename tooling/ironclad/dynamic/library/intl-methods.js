/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * The methods of other classes that `Intl` does the work of, in place of those
 * a program without it has.
 */

const { joinSlowly, prototype: arrayPrototype } = require("./arrays");
const { bigIntOf, prototype: bigIntPrototype } = require("./bigints");
const { prototype: datePrototype, timeIn } = require("./dates");
const { defineMethods } = require("./define");
const { compareStrings, readCollator } = require("./intl-collators");
const {
	ANY,
	DATE,
	TIME,
	partsOfDate,
	readDateTimeFormat
} = require("./intl-dates");
const {
	partsOfNumber,
	readNumberFormat,
	textOfParts,
	toDecimal
} = require("./intl-numbers");
const { canonicalizeList } = require("./intl-tags");
const { numberOf, prototype: numberPrototype } = require("./numbers");
const { prototype: stringPrototype, textOfThis } = require("./strings");
const { lengthOf, prototype: typedPrototype } = require("./typed-arrays");

/** @import { CollatorData } from "./intl-collators.js" */

defineMethods(numberPrototype, {
	toLocaleString(locales = undefined, options = undefined) {
		const number = numberOf(this, "toLocaleString");
		const format = readNumberFormat(locales, options);
		return textOfParts(partsOfNumber(format, toDecimal(number)));
	}
});
defineMethods(bigIntPrototype, {
	toLocaleString(locales = undefined, options = undefined) {
		const integer = bigIntOf(this, "toLocaleString");
		const format = readNumberFormat(locales, options);
		return textOfParts(partsOfNumber(format, toDecimal(integer)));
	}
});

/**
 * @param {unknown} value `this` of a method
 * @param {unknown} locales the locales
 * @param {unknown} options the options
 * @param {number} required what must be asked for, or the defaults are written
 * @param {number} defaults what is written by default
 * @returns {string} the date
 */
const dateText = (value, locales, options, required, defaults) => {
	const time = timeIn(value);
	if (time !== time) return "Invalid Date";
	return textOfParts(
		partsOfDate(readDateTimeFormat(locales, options, required, defaults), time)
	);
};
defineMethods(datePrototype, {
	toLocaleDateString(locales = undefined, options = undefined) {
		return dateText(this, locales, options, DATE, DATE);
	},
	toLocaleString(locales = undefined, options = undefined) {
		return dateText(this, locales, options, ANY, ANY);
	},
	toLocaleTimeString(locales = undefined, options = undefined) {
		return dateText(this, locales, options, TIME, TIME);
	}
});

defineMethods(arrayPrototype, {
	toLocaleString(locales = undefined, options = undefined) {
		return joinSlowly(runtime.toObject(this), ",", (item) =>
			item.toLocaleString(locales, options)
		);
	}
});
defineMethods(typedPrototype, {
	toLocaleString(locales = undefined, options = undefined) {
		const length = lengthOf(this, "%TypedArray%.prototype.toLocaleString");
		let text = "";
		for (let i = 0; i < length; i++) {
			if (i > 0) text += ",";
			const item = runtime.viewAt(this, i);
			if (item !== undefined) {
				text += `${item.toLocaleString(locales, options)}`;
			}
		}
		return text;
	}
});

/** @type {CollatorData | undefined} */
let usual;

defineMethods(stringPrototype, {
	localeCompare(that, locales = undefined, options = undefined) {
		const text = textOfThis(this, "localeCompare");
		const other = runtime.toText(that);
		if (locales !== undefined || options !== undefined) {
			return compareStrings(readCollator(locales, options), text, other);
		}
		if (usual === undefined) usual = readCollator(undefined, undefined);
		return compareStrings(usual, text, other);
	},
	toLocaleLowerCase(locales = undefined) {
		const text = textOfThis(this, "toLocaleLowerCase");
		canonicalizeList(locales);
		return runtime.lowerText(text);
	},
	toLocaleUpperCase(locales = undefined) {
		const text = textOfThis(this, "toLocaleUpperCase");
		canonicalizeList(locales);
		return runtime.upperText(text);
	}
});
