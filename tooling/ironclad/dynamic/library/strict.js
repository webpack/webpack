/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * What the dynamic side does where a program's dynamic files meet its strict
 * ones: the functions `boundary.js` makes call these when a value does not fit
 * a strict type, and for each error that crosses.
 */

const {
	Error,
	RangeError,
	SyntaxError,
	TypeError,
	URIError,
	showPlain
} = require("./errors");

const CLASS_ERROR = 3;

// What `STRICT_DESCRIBE` is asked for.
const NAME = 0;

// By its number, what each strict function a dynamic file calls is.
const known = [];
// By its number, each function the strict files take of a dynamic one, and what it is.
const imported = [];
const declared = [];

/**
 * @param {unknown[]} list a list
 * @param {number} place where in it
 * @param {unknown} value what goes there
 * @returns {void}
 */
const put = (list, place, value) => {
	while (list.length <= place) runtime.push(list, undefined);
	list[place] = value;
};

runtime.STRICT_IMPORTS(imported);

runtime.STRICT_REGISTER((place, name, parameters, types) => {
	put(known, place, { name, parameters, types });
});

runtime.STRICT_IMPORT((place, name, type, value) => {
	put(imported, place, value);
	put(declared, place, { name, type });
});

runtime.STRICT_MISMATCH((place, index, value) => {
	const shown = typeof value === "string" ? `"${value}"` : showPlain(value);
	if (index === -1) {
		const { name, type } = declared[place];
		throw new TypeError(
			`${name} returned ${shown}, not ${type} as its strict caller declares`
		);
	}
	const { name, parameters, types } = known[place];
	throw new TypeError(
		`${name} takes ${types[index]} as \`${parameters[index]}\`, not ${shown}`
	);
});

runtime.STRICT_ERROR((name, message) => {
	switch (name) {
		case "Error":
			return new Error(message);
		case "RangeError":
			return new RangeError(message);
		case "SyntaxError":
			return new SyntaxError(message);
		case "TypeError":
			return new TypeError(message);
		case "URIError":
			return new URIError(message);
		default: {
			const error = new Error(message);
			error.name = name;
			return error;
		}
	}
});

runtime.STRICT_DESCRIBE((value, part) => {
	if (!runtime.isObject(value) || runtime.classOf(value) !== CLASS_ERROR) {
		return part === NAME ? "Error" : showPlain(value);
	}
	try {
		const found = part === NAME ? value.name : value.message;
		if (typeof found === "string") return found;
	} catch (_err) {
		// An accessor of the program's, whose own error would hide this one.
	}
	return part === NAME ? "Error" : "";
});
