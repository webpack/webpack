/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `String`, its prototype and its iterator.
 */

const {
	CONFIGURABLE,
	HIDDEN,
	defineConstructor,
	defineMethods,
	defineValue
} = require("./define");
const { RangeError, TypeError, show, showPlain } = require("./errors");
const { iteratorPrototype } = require("./iterators");

const STRING_PROTOTYPE = 3;
const CLASS_STRING = 6;
const CLASS_REGEXP = 60;
const CLASS_STRING_ITERATOR = 61;
const NOT_A_NUMBER = runtime.toNumber(undefined);
const MAXIMUM_LENGTH = 536870888;
const MOST_PARTS = 4294967295;
const HIGHEST_POINT = 1114111;
const REPLACEMENT_CHARACTER = "\uFFFD";

const START = 1;
const END = 2;

const prototype = runtime.newObject(runtime.OBJECT_PROTOTYPE(), CLASS_STRING);
runtime.setData(prototype, "");
runtime.STRING_PROTOTYPE(prototype);

/**
 * @param {symbol} symbol a symbol
 * @returns {string} it as `String` and its own `toString` write it
 */
const descriptionOf = (symbol) => {
	const description = runtime.symbolDescription(symbol);
	return `Symbol(${description === undefined ? "" : description})`;
};

const StringClass = defineConstructor(
	"String",
	1,
	function (value) {
		let text = "";
		if (runtime.argumentCount() > 0) {
			if (new.target === undefined && typeof value === "symbol") {
				return descriptionOf(value);
			}
			text = runtime.toText(value);
		}
		if (new.target === undefined) return text;
		const object = runtime.createFrom(
			new.target,
			STRING_PROTOTYPE,
			CLASS_STRING
		);
		runtime.setData(object, text);
		return object;
	},
	prototype
);

defineMethods(StringClass, {
	fromCharCode(...codes) {
		// The array is this call's own: its numbers take its values' places.
		for (let i = 0; i < codes.length; i++) {
			codes[i] = runtime.toNumber(codes[i]) & 65535;
		}
		return runtime.textOfUnits(codes);
	},
	fromCodePoint(...points) {
		const units = [];
		for (let i = 0; i < points.length; i++) {
			const point = runtime.toNumber(points[i]);
			if (!(point >= 0 && point <= HIGHEST_POINT) || point % 1 !== 0) {
				throw new RangeError(
					`Invalid code point ${typeof points[i] === "symbol" ? "" : runtime.toText(points[i])}`
				);
			}
			if (point > 65535) {
				runtime.push(units, 55296 + ((point - 65536) >> 10));
				runtime.push(units, 56320 + (point & 1023));
			} else {
				runtime.push(units, point);
			}
		}
		return runtime.textOfUnits(units);
	},
	raw(template, ...substitutions) {
		const literals = runtime.toObject(runtime.toObject(template).raw);
		const length = runtime.lengthOfObject(literals);
		let text = "";
		for (let i = 0; i < length; i++) {
			text += runtime.toText(literals[i]);
			if (i + 1 < length && i < substitutions.length) {
				text += runtime.toText(substitutions[i]);
			}
		}
		return text;
	}
});
defineValue(StringClass.fromCharCode, "length", 1, CONFIGURABLE);
defineValue(StringClass.fromCodePoint, "length", 1, CONFIGURABLE);

/**
 * `RequireObjectCoercible`.
 * @param {unknown} value `this` of a method
 * @param {string} name the method's name
 * @returns {void}
 */
const check = (value, name) => {
	if (value === undefined || value === null) {
		throw new TypeError(
			`String.prototype${name[0] === "[" ? "" : "."}${name} called on null or undefined`
		);
	}
};

/**
 * @param {unknown} value `this` of a method
 * @param {string} name the method's name
 * @returns {string} it as a string
 */
const textOfThis = (value, name) => {
	if (typeof value === "string") return value;
	check(value, name);
	return runtime.toText(value);
};

/**
 * @param {number} position a position, an integer or an infinity
 * @param {number} length a string's length
 * @returns {number} the position closest to it in the string
 */
const clamp = (position, length) =>
	position < 0 ? 0 : position > length ? length : position;

/**
 * @param {unknown} value a position as `slice` takes it, negative from the end
 * @param {number} length the string's length
 * @returns {number} the position closest to it in the string
 */
const relativePosition = (value, length) => {
	const position = runtime.toInteger(value);
	return clamp(position < 0 ? length + position : position, length);
};

/**
 * `IsRegExp`.
 * @param {unknown} value any value
 * @returns {boolean} whether it is taken for a regular expression
 */
const isRegExp = (value) => {
	if (!runtime.isObject(value)) return false;
	const matcher = value[runtime.SYMBOL_MATCH()];
	return matcher === undefined
		? runtime.classOf(value) === CLASS_REGEXP
		: runtime.toBoolean(matcher);
};

/**
 * @param {unknown} value what is looked for
 * @param {string} name the method's name
 * @returns {string} it as a string
 */
const searchText = (value, name) => {
	if (isRegExp(value)) {
		throw new TypeError(
			`First argument to String.prototype.${name} must not be a regular expression`
		);
	}
	return runtime.toText(value);
};

/**
 * @param {unknown} pattern what a method was given
 * @param {symbol} symbol the symbol of the method it may have for it
 * @returns {Function | undefined} that method, `undefined` for a primitive value
 */
const methodOf = (pattern, symbol) => {
	if (!runtime.isObject(pattern)) return undefined;
	const method = pattern[symbol];
	if (method === undefined || method === null) return undefined;
	if (typeof method !== "function") {
		throw new TypeError(
			`${typeof method}${runtime.isObject(method) ? "" : ` ${show(method)}`} is not a function`
		);
	}
	return method;
};

/**
 * `RegExpCreate`.
 * @param {unknown} pattern the pattern, or `undefined`
 * @param {string} flags the flags
 * @returns {RegExp} a new regular expression
 */
const createRegExp = (pattern, flags) =>
	runtime.call(
		runtime.NEW_REGEXP(),
		undefined,
		pattern === undefined ? "" : runtime.toText(pattern),
		flags
	);

/**
 * `GetSubstitution`.
 * @param {string} matched what was found
 * @param {string} text where
 * @param {number} position at which place
 * @param {(string | undefined)[]} captures what each group took, the first one's at `0`
 * @param {object | undefined} named what each named group took
 * @param {string} template what it is replaced with
 * @returns {string} the template with its `$` read
 */
const substitute = (matched, text, position, captures, named, template) => {
	const length = template.length;
	let at = runtime.findText(template, "$", 0);
	if (at === -1) return template;
	let from = 0;
	let result = "";
	while (at !== -1 && at + 1 < length) {
		const unit = runtime.unitAt(template, at + 1);
		let end = at + 2;
		let part;
		if (unit === 36) {
			part = "$";
		} else if (unit === 38) {
			part = matched;
		} else if (unit === 96) {
			part = runtime.sliceText(text, 0, position);
		} else if (unit === 39) {
			const after = position + matched.length;
			part =
				after >= text.length ? "" : runtime.sliceText(text, after, text.length);
		} else if (unit >= 48 && unit <= 57) {
			let index = unit - 48;
			const next = end < length ? runtime.unitAt(template, end) - 48 : -1;
			if (next >= 0 && next <= 9 && index * 10 + next <= captures.length) {
				index = index * 10 + next;
				end++;
			}
			if (index >= 1 && index <= captures.length) {
				const capture = captures[index - 1];
				part = capture === undefined ? "" : capture;
			}
		} else if (unit === 60 && named !== undefined) {
			const close = runtime.findText(template, ">", end);
			if (close !== -1) {
				const capture = named[runtime.sliceText(template, end, close)];
				part = capture === undefined ? "" : runtime.toText(capture);
				end = close + 1;
			}
		}
		if (part === undefined) {
			end = at + 1;
		} else {
			result += runtime.sliceText(template, from, at) + part;
			from = end;
		}
		at = runtime.findText(template, "$", end);
	}
	return result + runtime.sliceText(template, from, length);
};

/**
 * @param {string} text a string
 * @param {unknown} length how long it has to be
 * @param {unknown} filler what fills it up
 * @returns {string} what it lacks to be that long
 */
const paddingOf = (text, length, filler) => {
	const wanted = runtime.toInteger(length);
	const missing = wanted - text.length;
	if (missing <= 0) return "";
	const part = filler === undefined ? " " : runtime.toText(filler);
	if (part === "") return "";
	if (wanted > MAXIMUM_LENGTH) throw new RangeError("Invalid string length");
	const whole = runtime.toInteger(missing / part.length);
	return (
		(whole > 0 ? runtime.repeatText(part, whole) : "") +
		runtime.sliceText(part, 0, missing - whole * part.length)
	);
};

/**
 * @param {string} text a string
 * @returns {string} it with every surrogate that lacks its other half replaced
 */
const wellFormedOf = (text) => {
	let at = runtime.findLoneSurrogate(text, 0);
	let from = 0;
	let result = "";
	while (at !== -1) {
		result += runtime.sliceText(text, from, at) + REPLACEMENT_CHARACTER;
		from = at + 1;
		at = runtime.findLoneSurrogate(text, from);
	}
	return from === 0
		? text
		: result + runtime.sliceText(text, from, text.length);
};

/**
 * @param {unknown} value `this` of an HTML method
 * @param {string} name the method's name
 * @param {string} tag the element's name
 * @param {string} attribute an attribute's name, empty for none
 * @param {unknown=} held the attribute's value
 * @returns {string} the string in that element
 */
const elementOf = (value, name, tag, attribute, held) => {
	const text = textOfThis(value, name);
	let start = `<${tag}`;
	if (attribute !== "") {
		const parts = runtime.splitText(runtime.toText(held), '"', MOST_PARTS);
		start += ` ${attribute}="`;
		for (let i = 0; i < parts.length; i++) {
			start += i === 0 ? parts[i] : `&quot;${parts[i]}`;
		}
		start += '"';
	}
	return `${start}>${text}</${tag}>`;
};

// ASCII but letters and digits, in the order the root collation sorts it.
const SYMBOLS = "_-,;:!?.'\"()[]{}@*/\\&#%`^+<=>|~$";

/**
 * What a code point sorts by, letters by themselves whatever their case.
 * @param {string} text a string, decomposed and in lower case
 * @param {number} at where it starts
 * @returns {number} its place among the others, `-1` for a mark, which only tells equal ones apart
 */
const weightAt = (text, at) => {
	const point = runtime.pointAt(text, at);
	if (point >= 768 && point <= 879) return -1;
	if (point < 33 || point === 160) return point < 9 ? -1 : point;
	if (point > 126) return point + 1024;
	if ((point >= 48 && point <= 57) || (point >= 97 && point <= 122)) {
		return point + 512;
	}
	return 128 + runtime.findText(SYMBOLS, runtime.textOfPoint(point), 0);
};

/**
 * @param {string} first a string
 * @param {string} second another
 * @returns {number} `-1`, `0` or `1` as the first comes before, with or after
 */
const compareUnits = (first, second) => {
	const order = runtime.compareText(first, second);
	return order < 0 ? -1 : order > 0 ? 1 : 0;
};

/**
 * Orders letters first by which they are, then by their marks, then small ones
 * before capitals. Past ASCII it is no locale's order but the code points'.
 * @param {string} first a string
 * @param {string} second another
 * @returns {number} `-1`, `0` or `1` as the first comes before, with or after
 */
const compareLocale = (first, second) => {
	if (first === second) return 0;
	const left = runtime.normalizeText(first, false, false);
	const right = runtime.normalizeText(second, false, false);
	const lowerLeft = runtime.lowerText(left);
	const lowerRight = runtime.lowerText(right);
	let i = 0;
	let j = 0;
	for (;;) {
		let one = -1;
		let other = -1;
		while (i < lowerLeft.length && one === -1) one = weightAt(lowerLeft, i++);
		while (j < lowerRight.length && other === -1) {
			other = weightAt(lowerRight, j++);
		}
		if (one !== other) return one < other ? -1 : 1;
		if (one === -1) break;
	}
	const order = compareUnits(lowerLeft, lowerRight);
	// A capital's unit is below its small letter's, which sorts first.
	return order === 0 ? compareUnits(right, left) : order;
};

const stringIteratorPrototype = runtime.newObject(iteratorPrototype, 0);
defineMethods(stringIteratorPrototype, {
	next() {
		if (runtime.classOf(this) !== CLASS_STRING_ITERATOR) {
			throw new TypeError(
				`Method String Iterator.prototype.next called on incompatible receiver ${showPlain(this)}`
			);
		}
		const text = runtime.dataOf(this);
		if (text === undefined) return { value: undefined, done: true };
		const at = runtime.extraOf(this);
		if (at >= text.length) {
			runtime.setData(this, undefined);
			return { value: undefined, done: true };
		}
		const point = runtime.pointAt(text, at);
		runtime.setExtra(this, at + (point > 65535 ? 2 : 1));
		return { value: runtime.textOfPoint(point), done: false };
	}
});
defineValue(
	stringIteratorPrototype,
	runtime.SYMBOL_TO_STRING_TAG(),
	"String Iterator",
	CONFIGURABLE
);

/**
 * @param {string} text a string
 * @returns {Iterator<string>} an iterator of its code points
 */
const newStringIterator = (text) => {
	const iterator = runtime.newObject(
		stringIteratorPrototype,
		CLASS_STRING_ITERATOR
	);
	runtime.setData(iterator, text);
	runtime.setExtra(iterator, 0);
	return iterator;
};

defineMethods(prototype, {
	anchor(name) {
		return elementOf(this, "anchor", "a", "name", name);
	},
	at(index) {
		const text = textOfThis(this, "at");
		const position = runtime.toInteger(index);
		const place = position < 0 ? text.length + position : position;
		return place < 0 || place >= text.length
			? undefined
			: runtime.unitTextAt(text, place);
	},
	big() {
		return elementOf(this, "big", "big", "");
	},
	blink() {
		return elementOf(this, "blink", "blink", "");
	},
	bold() {
		return elementOf(this, "bold", "b", "");
	},
	charAt(position) {
		const text = textOfThis(this, "charAt");
		const place = runtime.toInteger(position);
		return place < 0 || place >= text.length
			? ""
			: runtime.unitTextAt(text, place);
	},
	charCodeAt(position) {
		const text = textOfThis(this, "charCodeAt");
		const place = runtime.toInteger(position);
		return place < 0 || place >= text.length
			? NOT_A_NUMBER
			: runtime.unitAt(text, place);
	},
	codePointAt(position) {
		const text = textOfThis(this, "codePointAt");
		const place = runtime.toInteger(position);
		return place < 0 || place >= text.length
			? undefined
			: runtime.pointAt(text, place);
	},
	concat(...values) {
		let text = textOfThis(this, "concat");
		for (let i = 0; i < values.length; i++) text += runtime.toText(values[i]);
		return text;
	},
	endsWith(searchString, endPosition) {
		const text = textOfThis(this, "endsWith");
		const search = searchText(searchString, "endsWith");
		const end =
			endPosition === undefined
				? text.length
				: clamp(runtime.toInteger(endPosition), text.length);
		return runtime.isTextBefore(text, search, end);
	},
	fixed() {
		return elementOf(this, "fixed", "tt", "");
	},
	fontcolor(color) {
		return elementOf(this, "fontcolor", "font", "color", color);
	},
	fontsize(size) {
		return elementOf(this, "fontsize", "font", "size", size);
	},
	includes(searchString, position) {
		const text = textOfThis(this, "includes");
		const search = searchText(searchString, "includes");
		const from = clamp(runtime.toInteger(position), text.length);
		return runtime.findText(text, search, from) !== -1;
	},
	indexOf(searchString, position) {
		const text = textOfThis(this, "indexOf");
		const search = runtime.toText(searchString);
		const from = clamp(runtime.toInteger(position), text.length);
		return runtime.findText(text, search, from);
	},
	isWellFormed() {
		return (
			runtime.findLoneSurrogate(textOfThis(this, "isWellFormed"), 0) === -1
		);
	},
	italics() {
		return elementOf(this, "italics", "i", "");
	},
	lastIndexOf(searchString, position) {
		const text = textOfThis(this, "lastIndexOf");
		const search = runtime.toText(searchString);
		const last = runtime.toNumber(position);
		const from =
			last !== last ? text.length : clamp(runtime.toInteger(last), text.length);
		return runtime.findLastText(text, search, from);
	},
	link(url) {
		return elementOf(this, "link", "a", "href", url);
	},
	localeCompare(that) {
		const text = textOfThis(this, "localeCompare");
		return compareLocale(text, runtime.toText(that));
	},
	match(regexp) {
		check(this, "match");
		const matcher = methodOf(regexp, runtime.SYMBOL_MATCH());
		if (matcher !== undefined) return runtime.call(matcher, regexp, this);
		const text = runtime.toText(this);
		return createRegExp(regexp, "")[runtime.SYMBOL_MATCH()](text);
	},
	matchAll(regexp) {
		check(this, "matchAll");
		if (isRegExp(regexp)) {
			const { flags } = regexp;
			check(flags, "matchAll");
			if (runtime.findText(runtime.toText(flags), "g", 0) === -1) {
				throw new TypeError(
					"String.prototype.matchAll called with a non-global RegExp argument"
				);
			}
		}
		const matcher = methodOf(regexp, runtime.SYMBOL_MATCH_ALL());
		if (matcher !== undefined) return runtime.call(matcher, regexp, this);
		const text = runtime.toText(this);
		return createRegExp(regexp, "g")[runtime.SYMBOL_MATCH_ALL()](text);
	},
	normalize() {
		const text = textOfThis(this, "normalize");
		const form = runtime.argumentList(0)[0];
		const name = form === undefined ? "NFC" : runtime.toText(form);
		if (
			name !== "NFC" &&
			name !== "NFD" &&
			name !== "NFKC" &&
			name !== "NFKD"
		) {
			throw new RangeError(
				"The normalization form should be one of NFC, NFD, NFKC, NFKD."
			);
		}
		return runtime.normalizeText(
			text,
			name.length === 4,
			name === "NFC" || name === "NFKC"
		);
	},
	padEnd(maxLength, fillString) {
		const text = textOfThis(this, "padEnd");
		return text + paddingOf(text, maxLength, fillString);
	},
	padStart(maxLength, fillString) {
		const text = textOfThis(this, "padStart");
		return paddingOf(text, maxLength, fillString) + text;
	},
	repeat(count) {
		const text = textOfThis(this, "repeat");
		const times = runtime.toInteger(count);
		if (times < 0 || times === 1 / 0) {
			throw new RangeError(`Invalid count value: ${runtime.toText(count)}`);
		}
		if (times === 0 || text === "") return "";
		if (times * text.length > MAXIMUM_LENGTH) {
			throw new RangeError("Invalid string length");
		}
		return runtime.repeatText(text, times);
	},
	replace(searchValue, replaceValue) {
		check(this, "replace");
		const replacer = methodOf(searchValue, runtime.SYMBOL_REPLACE());
		if (replacer !== undefined) {
			return runtime.call(replacer, searchValue, this, replaceValue);
		}
		const text = runtime.toText(this);
		const search = runtime.toText(searchValue);
		const isFunction = typeof replaceValue === "function";
		const template = isFunction ? "" : runtime.toText(replaceValue);
		const at = runtime.findText(text, search, 0);
		if (at === -1) return text;
		const replacement = isFunction
			? runtime.toText(runtime.call(replaceValue, undefined, search, at, text))
			: substitute(search, text, at, [], undefined, template);
		return (
			runtime.sliceText(text, 0, at) +
			replacement +
			runtime.sliceText(text, at + search.length, text.length)
		);
	},
	replaceAll(searchValue, replaceValue) {
		check(this, "replaceAll");
		if (isRegExp(searchValue)) {
			const { flags } = searchValue;
			check(flags, "replaceAll");
			if (runtime.findText(runtime.toText(flags), "g", 0) === -1) {
				throw new TypeError(
					"String.prototype.replaceAll called with a non-global RegExp argument"
				);
			}
		}
		const replacer = methodOf(searchValue, runtime.SYMBOL_REPLACE());
		if (replacer !== undefined) {
			return runtime.call(replacer, searchValue, this, replaceValue);
		}
		const text = runtime.toText(this);
		const search = runtime.toText(searchValue);
		const isFunction = typeof replaceValue === "function";
		const template = isFunction ? "" : runtime.toText(replaceValue);
		const step = search.length === 0 ? 1 : search.length;
		let at = runtime.findText(text, search, 0);
		if (at === -1) return text;
		let from = 0;
		let result = "";
		while (at !== -1) {
			const replacement = isFunction
				? runtime.toText(
						runtime.call(replaceValue, undefined, search, at, text)
					)
				: substitute(search, text, at, [], undefined, template);
			result += runtime.sliceText(text, from, at) + replacement;
			from = at + search.length;
			at =
				at + step > text.length
					? -1
					: runtime.findText(text, search, at + step);
		}
		return result + runtime.sliceText(text, from, text.length);
	},
	search(regexp) {
		check(this, "search");
		const searcher = methodOf(regexp, runtime.SYMBOL_SEARCH());
		if (searcher !== undefined) return runtime.call(searcher, regexp, this);
		const text = runtime.toText(this);
		return createRegExp(regexp, "")[runtime.SYMBOL_SEARCH()](text);
	},
	slice(start, end) {
		const text = textOfThis(this, "slice");
		const { length } = text;
		const from = relativePosition(start, length);
		const to = end === undefined ? length : relativePosition(end, length);
		return from >= to ? "" : runtime.sliceText(text, from, to);
	},
	small() {
		return elementOf(this, "small", "small", "");
	},
	split(separator, limit) {
		check(this, "split");
		const splitter = methodOf(separator, runtime.SYMBOL_SPLIT());
		if (splitter !== undefined) {
			return runtime.call(splitter, separator, this, limit);
		}
		const text = runtime.toText(this);
		const most =
			limit === undefined ? MOST_PARTS : runtime.toNumber(limit) >>> 0;
		const between = runtime.toText(separator);
		if (most === 0) return [];
		return separator === undefined
			? [text]
			: runtime.splitText(text, between, most);
	},
	startsWith(searchString, position) {
		const text = textOfThis(this, "startsWith");
		const search = searchText(searchString, "startsWith");
		const from = clamp(runtime.toInteger(position), text.length);
		return runtime.isTextAt(text, search, from);
	},
	strike() {
		return elementOf(this, "strike", "strike", "");
	},
	sub() {
		return elementOf(this, "sub", "sub", "");
	},
	substr(start, length) {
		const text = textOfThis(this, "substr");
		const size = text.length;
		const from = relativePosition(start, size);
		const count = length === undefined ? size : runtime.toInteger(length);
		const to = clamp(from + clamp(count, size), size);
		return from >= to ? "" : runtime.sliceText(text, from, to);
	},
	substring(start, end) {
		const text = textOfThis(this, "substring");
		const { length } = text;
		const first = clamp(runtime.toInteger(start), length);
		const second =
			end === undefined ? length : clamp(runtime.toInteger(end), length);
		return first < second
			? runtime.sliceText(text, first, second)
			: runtime.sliceText(text, second, first);
	},
	sup() {
		return elementOf(this, "sup", "sup", "");
	},
	toLocaleLowerCase() {
		return runtime.lowerText(textOfThis(this, "toLocaleLowerCase"));
	},
	toLocaleUpperCase() {
		return runtime.upperText(textOfThis(this, "toLocaleUpperCase"));
	},
	toLowerCase() {
		return runtime.lowerText(textOfThis(this, "toLowerCase"));
	},
	toString() {
		if (typeof this === "string") return this;
		if (runtime.classOf(this) !== CLASS_STRING) {
			throw new TypeError(
				"String.prototype.toString requires that 'this' be a String"
			);
		}
		return runtime.dataOf(this);
	},
	toUpperCase() {
		return runtime.upperText(textOfThis(this, "toUpperCase"));
	},
	toWellFormed() {
		return wellFormedOf(textOfThis(this, "toWellFormed"));
	},
	trim() {
		return runtime.trimText(textOfThis(this, "trim"), START | END);
	},
	trimEnd() {
		return runtime.trimText(textOfThis(this, "trimEnd"), END);
	},
	trimStart() {
		return runtime.trimText(textOfThis(this, "trimStart"), START);
	},
	valueOf() {
		if (typeof this === "string") return this;
		if (runtime.classOf(this) !== CLASS_STRING) {
			throw new TypeError(
				"String.prototype.valueOf requires that 'this' be a String"
			);
		}
		return runtime.dataOf(this);
	},
	[runtime.SYMBOL_ITERATOR()]() {
		return newStringIterator(textOfThis(this, "[Symbol.iterator]"));
	}
});
runtime.STRING_CODE_AT(prototype.charCodeAt);
runtime.STRING_SLICE(prototype.slice);
runtime.STRING_CHAR_AT(prototype.charAt);
runtime.STRING_INCLUDES(prototype.includes);
runtime.STRING_INDEX_OF(prototype.indexOf);
runtime.STRING_STARTS_WITH(prototype.startsWith);
// Their other parameters are optional: they do not count them.
defineValue(prototype.concat, "length", 1, CONFIGURABLE);
defineValue(prototype.endsWith, "length", 1, CONFIGURABLE);
defineValue(prototype.includes, "length", 1, CONFIGURABLE);
defineValue(prototype.indexOf, "length", 1, CONFIGURABLE);
defineValue(prototype.lastIndexOf, "length", 1, CONFIGURABLE);
defineValue(prototype.padEnd, "length", 1, CONFIGURABLE);
defineValue(prototype.padStart, "length", 1, CONFIGURABLE);
defineValue(prototype.startsWith, "length", 1, CONFIGURABLE);
defineValue(prototype, "trimLeft", prototype.trimStart, HIDDEN);
defineValue(prototype, "trimRight", prototype.trimEnd, HIDDEN);

module.exports = {
	CLASS_REGEXP,
	StringClass,
	descriptionOf,
	isRegExp,
	newStringIterator,
	prototype,
	substitute,
	textOfThis
};
