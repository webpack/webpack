/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `JSON`. The runtime (`json.js`) reads every text, and writes what runs none
 * of the program's code; the rest is written here, step by step.
 */

const { defineGlobal, defineMethods, defineValue } = require("./define");
const { RangeError, SyntaxError, TypeError, show } = require("./errors");
const { defineTag } = require("./iterators");

const CLASS_BOOLEAN = 4;
const CLASS_NUMBER = 5;
const CLASS_STRING = 6;
const CLASS_BIGINT = 8;
const CLASS_RAW = 106;
const ENUMERABLE = 2;
const PLAIN = 7;
const LONGEST_TEXT = 536870888;
// How much of a long text an error shows before and after what is wrong.
const SHOWN = 10;

runtime.WORD_TO_JSON("toJSON");

// By the numbers of `json.js`, from `2` on.
const FAILURES = [
	"Unexpected non-whitespace character after JSON",
	"Expected property name or '}' in JSON",
	"Expected double-quoted property name in JSON",
	"Expected ':' after property name in JSON",
	"Expected ',' or '}' after property value in JSON",
	"Expected ',' or ']' after array element in JSON",
	"Unterminated string in JSON",
	"Bad control character in string literal in JSON",
	"Bad escaped character in JSON",
	"Bad Unicode escape in JSON",
	"No number after minus sign in JSON",
	"Unterminated fractional number in JSON",
	"Exponent part is missing a number in JSON"
];

/**
 * @param {string} text a text
 * @param {number} place a place in it
 * @returns {string} where that is, as an error says it
 */
const describePlace = (text, place) => {
	let line = 1;
	let start = 0;
	for (let i = 0; i < place; i++) {
		const unit = runtime.unitAt(text, i);
		if (unit === 13 && i + 1 < place && runtime.unitAt(text, i + 1) === 10) i++;
		if (unit === 10 || unit === 13) {
			line++;
			start = i + 1;
		}
	}
	return `at position ${place} (line ${line} column ${place - start + 1})`;
};

/**
 * @param {string} text a text that is no JSON
 * @param {number} place where the unit is that it cannot have
 * @returns {Error} what names it
 */
const unexpectedAt = (text, place) => {
	const { length } = text;
	const isLong = length > SHOWN * 2;
	const isPastStart = isLong && place >= SHOWN;
	const isBeforeEnd = isLong && place < length - SHOWN;
	const shown = runtime.sliceText(
		text,
		isPastStart ? place - SHOWN : 0,
		isBeforeEnd ? place + SHOWN : length
	);
	return new SyntaxError(
		`Unexpected token '${runtime.unitTextAt(text, place)}', ${isPastStart ? "..." : ""}"${shown}"${isBeforeEnd ? "..." : ""} is not valid JSON`
	);
};

/**
 * @param {string} text a text that is no JSON
 * @returns {Error} what `JSON.parse` throws for it, once the runtime has read it
 */
const failureOf = (text) => {
	const place = runtime.jsonPlace();
	const failure = runtime.jsonFailure();
	const { length } = text;
	if (failure > 1) {
		return new SyntaxError(
			`${FAILURES[failure - 2]} ${describePlace(text, place)}`
		);
	}
	if (place >= length) return new SyntaxError("Unexpected end of JSON input");
	const unit = runtime.unitAt(text, place);
	if (unit === 45 || (unit >= 48 && unit <= 57)) {
		return new SyntaxError(
			`Unexpected number in JSON ${describePlace(text, place)}`
		);
	}
	if (unit === 34) {
		return new SyntaxError(
			`Unexpected string in JSON ${describePlace(text, place)}`
		);
	}
	if (
		text === "[object Object]" ||
		text === "NaN" ||
		text === "Infinity" ||
		text === "undefined"
	) {
		return new SyntaxError(`"${text}" is not valid JSON`);
	}
	return unexpectedAt(text, place);
};

/**
 * @param {string} text a text
 * @param {boolean} hasRecords whether to give what each value was read from
 * @returns {unknown} the value, or its record
 */
const parse = (text, hasRecords) => {
	const value = runtime.parseJson(text, hasRecords);
	if (runtime.isHole(value)) throw failureOf(text);
	return value;
};

/**
 * @param {object} object an object
 * @returns {string[]} the names of its own enumerable properties
 */
const namesOf = (object) => {
	const keys = runtime.ownKeys(object);
	const names = [];
	for (let i = 0; i < keys.length; i++) {
		if (
			typeof keys[i] === "string" &&
			runtime.getOwn(object, runtime.toKey(keys[i])) &&
			(runtime.foundFlags() & ENUMERABLE) !== 0
		) {
			runtime.push(names, keys[i]);
		}
	}
	return names;
};

/**
 * `InternalizeJSONProperty`.
 * @param {object} holder what has the property
 * @param {string} name its name
 * @param {(this: object, name: string, value: unknown, context: object) => unknown} reviver the program's function
 * @param {[unknown, unknown] | undefined} record what the value was read from, `undefined` when something changed it
 * @returns {unknown} what the reviver makes of it
 */
const revive = (holder, name, reviver, record) => {
	const value = holder[name];
	const known =
		record !== undefined && runtime.sameValue(record[0], value)
			? record[1]
			: undefined;
	const context = {};
	if (runtime.isObject(value)) {
		const isArray = runtime.isArray(value);
		// Records of elements are a list; those of properties, a plain object.
		const parts =
			known !== undefined && runtime.classOf(known) === (isArray ? 1 : 0)
				? known
				: undefined;
		const names = isArray ? undefined : namesOf(value);
		const count = isArray ? runtime.lengthOfObject(value) : names.length;
		for (let i = 0; i < count; i++) {
			const key = isArray ? `${i}` : names[i];
			const place = runtime.toKey(key);
			const part =
				parts !== undefined && runtime.getOwn(parts, place)
					? runtime.foundValue()
					: undefined;
			const item = revive(value, key, reviver, part);
			if (item === undefined) runtime.remove(value, place);
			else runtime.defineData(value, place, item, PLAIN);
		}
	} else if (known !== undefined) {
		context.source = known;
	}
	return runtime.call(reviver, holder, name, value, context);
};

/**
 * @param {string} name a property's name
 * @param {boolean} isIndex whether it is an array's
 * @returns {string} it as the error of a circle names it
 */
const showProperty = (name, isIndex) =>
	isIndex ? `index ${name}` : `property '${name}'`;

/**
 * @param {object} object an object
 * @returns {string} it as the error of a circle names it
 */
const showConstructor = (object) => {
	const text = show(object);
	const name =
		text === "[object Array]"
			? "Array"
			: runtime.sliceText(text, 2, text.length - 1);
	return `object with constructor '${name}'`;
};

/**
 * What one `JSON.stringify` works with.
 * @typedef {object} Writing
 * @property {Function | undefined} replacer what each value is given to first
 * @property {string[] | undefined} names the only properties wanted
 * @property {string} gap what indents
 * @property {string} indent what a line starts with
 * @property {object[]} around the objects around the value
 * @property {string[]} path the property each of them is written for
 */

/**
 * @param {Writing} state what is being written
 * @param {object} object an object around itself
 * @param {string} name the property that holds it
 * @returns {void}
 */
const failCircle = ({ around, path }, object, name) => {
	const { length } = around;
	let first = 0;
	while (around[first] !== object) first++;
	const describe = (at) =>
		`\n    |     ${showProperty(path[at], runtime.isArray(around[at - 1]))} -> ${showConstructor(around[at])}`;
	let text = `Converting circular structure to JSON\n    --> starting at ${showConstructor(object)}`;
	const isLong = length - first > 4;
	for (let i = first + 1; i < (isLong ? first + 3 : length); i++) {
		text += describe(i);
	}
	if (isLong) text += `\n    |     ...${describe(length - 1)}`;
	throw new TypeError(
		`${text}\n    --- ${showProperty(name, runtime.isArray(around[length - 1]))} closes the circle`
	);
};

/**
 * `SerializeJSONProperty`.
 * @param {Writing} state what is being written
 * @param {object} holder what has the property
 * @param {string} name its name
 * @returns {string | undefined} its value's text, `undefined` when it is left out
 */
const write = (state, holder, name) => {
	let value = holder[name];
	if (runtime.isObject(value) || typeof value === "bigint") {
		const { toJSON } = value;
		if (runtime.isCallable(toJSON)) value = runtime.call(toJSON, value, name);
	}
	if (state.replacer !== undefined) {
		value = runtime.call(state.replacer, holder, name, value);
	}
	if (runtime.isObject(value)) {
		const kind = runtime.classOf(value);
		if (kind === CLASS_RAW) return value.rawJSON;
		if (kind === CLASS_NUMBER) {
			value = runtime.toNumber(value);
		} else if (kind === CLASS_STRING) {
			value = runtime.toText(value);
		} else if (kind === CLASS_BOOLEAN || kind === CLASS_BIGINT) {
			value = runtime.dataOf(value);
		}
	}
	if (value === null) return "null";
	if (typeof value === "string") return runtime.quoteText(value);
	if (typeof value === "number") {
		return value - value === 0 ? `${value}` : "null";
	}
	if (typeof value === "boolean") return value ? "true" : "false";
	if (typeof value === "bigint") {
		throw new TypeError("Do not know how to serialize a BigInt");
	}
	if (!runtime.isObject(value) || runtime.isCallable(value)) return undefined;
	const { around, gap, indent, path } = state;
	const depth = around.length;
	for (let i = 0; i < depth; i++) {
		if (around[i] === value) failCircle(state, value, name);
	}
	runtime.push(around, value);
	runtime.push(path, name);
	const inner = indent + gap;
	state.indent = inner;
	const isArray = runtime.isArray(value);
	const names = isArray
		? undefined
		: state.names === undefined
			? namesOf(value)
			: state.names;
	const count = isArray ? runtime.lengthOfObject(value) : names.length;
	// A unit an element, and one between two.
	if (count > LONGEST_TEXT / 2) throw new RangeError("Invalid string length");
	const separator = gap === "" ? "," : `,\n${inner}`;
	let text = "";
	for (let i = 0; i < count; i++) {
		const key = isArray ? `${i}` : names[i];
		const item = write(state, value, key);
		if (item === undefined && !isArray) continue;
		if (text !== "") text += separator;
		text += isArray
			? item === undefined
				? "null"
				: item
			: `${runtime.quoteText(key)}:${gap === "" ? "" : " "}${item}`;
	}
	state.indent = indent;
	around.length = depth;
	path.length = depth;
	if (text !== "" && gap !== "") text = `\n${inner}${text}\n${indent}`;
	return isArray ? `[${text}]` : `{${text}}`;
};

/**
 * @param {object} list the second argument of `JSON.stringify`, an array
 * @returns {string[]} the property names it gives, each once
 */
const wantedNames = (list) => {
	const names = [];
	const seen = runtime.newObject(null, 0);
	const length = runtime.lengthOfObject(list);
	for (let i = 0; i < length; i++) {
		const item = list[i];
		const kind = runtime.classOf(item);
		if (
			typeof item !== "string" &&
			typeof item !== "number" &&
			kind !== CLASS_NUMBER &&
			kind !== CLASS_STRING
		) {
			continue;
		}
		const name = runtime.toText(item);
		if (seen[name] === true) continue;
		seen[name] = true;
		runtime.push(names, name);
	}
	return names;
};

/**
 * @param {unknown} space the third argument of `JSON.stringify`
 * @returns {string} what indents
 */
const gapOf = (space) => {
	const kind = runtime.classOf(space);
	const value =
		kind === CLASS_NUMBER
			? runtime.toNumber(space)
			: kind === CLASS_STRING
				? runtime.toText(space)
				: space;
	if (typeof value === "number") {
		const count = runtime.toInteger(value);
		return count < 1 ? "" : runtime.repeatText(" ", count > 10 ? 10 : count);
	}
	if (typeof value !== "string") return "";
	return value.length > 10 ? runtime.sliceText(value, 0, 10) : value;
};

/**
 * @param {number} unit a unit
 * @returns {boolean} whether JSON skips it
 */
const isSpace = (unit) =>
	unit === 32 || unit === 9 || unit === 10 || unit === 13;

const json = runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0);
defineMethods(json, {
	isRawJSON(value) {
		return runtime.classOf(value) === CLASS_RAW;
	},
	parse(text, reviver) {
		const source = runtime.toText(text);
		if (!runtime.isCallable(reviver)) return parse(source, false);
		const record = parse(source, true);
		return revive({ "": record[0] }, "", reviver, record);
	},
	rawJSON(text) {
		const source = runtime.toText(text);
		const { length } = source;
		if (length === 0) throw new SyntaxError("Invalid value for JSON.rawJSON");
		const first = runtime.unitAt(source, 0);
		if (isSpace(first) || first === 123 || first === 91) {
			throw unexpectedAt(source, 0);
		}
		if (isSpace(runtime.unitAt(source, length - 1))) {
			throw new SyntaxError("Invalid value for JSON.rawJSON");
		}
		parse(source, false);
		const raw = runtime.newObject(null, CLASS_RAW);
		defineValue(raw, "rawJSON", source, ENUMERABLE);
		runtime.preventExtensions(raw);
		return raw;
	},
	stringify(value, replacer, space) {
		let names;
		if (
			runtime.isObject(replacer) &&
			!runtime.isCallable(replacer) &&
			runtime.isArray(replacer)
		) {
			names = wantedNames(replacer);
		}
		const gap = gapOf(space);
		if (names === undefined && !runtime.isCallable(replacer)) {
			const text = runtime.writeJson(value, gap);
			if (!runtime.isHole(text)) return text;
		}
		return write(
			{
				replacer: runtime.isCallable(replacer) ? replacer : undefined,
				names,
				gap,
				indent: "",
				around: [],
				path: []
			},
			{ "": value },
			""
		);
	}
});
defineTag(json, "JSON");
defineGlobal("JSON", json);
