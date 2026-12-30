/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// cspell:ignore dgimsuvy tnvfr

/**
 * `RegExp`, its prototype, the literals of the language and the iterator of
 * `matchAll`. A regular expression's first slot holds its pattern's record, its
 * second one whether `RegExp`'s own properties may tell of its matches.
 */

const {
	CONFIGURABLE,
	defineConstructor,
	defineMethods,
	defineValue
} = require("./define");
const { SyntaxError, TypeError, showPlain } = require("./errors");
const { iteratorPrototype } = require("./iterators");
const { CLASS_REGEXP, isRegExp, substitute } = require("./strings");

const REGEXP_PROTOTYPE = 230;
const CLASS_REGEXP_ITERATOR = 80;
const WRITABLE = 1;
const HIGHEST_LENGTH = 9007199254740991;
const MOST_PARTS = 4294967295;
const MOST_CACHED = 256;

// The bits of the flags, as `flags` lists them.
const HAS_INDICES = 1;
const GLOBAL = 2;
const IGNORE_CASE = 4;
const MULTILINE = 8;
const DOT_ALL = 16;
const UNICODE = 32;
const UNICODE_SETS = 64;
const STICKY = 128;
const LETTERS = "dgimsuvy";

// The parts of a pattern's record.
const SOURCE = 0;
const FLAGS = 1;

// By the numbers of `FAIL_*` in `regexps.js` of the runtime.
const PROBLEMS = {
	2: "Regular expression too large",
	3: "Unterminated group",
	4: "Unmatched ')'",
	5: "\\ at end of pattern",
	6: "Invalid property name",
	7: "Invalid escape",
	8: "Invalid decimal escape",
	9: "Invalid Unicode escape",
	10: "Nothing to repeat",
	11: "Lone quantifier brackets",
	12: "numbers out of order in {} quantifier",
	13: "Incomplete quantifier",
	14: "Invalid quantifier",
	15: "Invalid group",
	16: "Multiple dashes in flag group",
	17: "Repeated flag in flag group",
	18: "Invalid flag group",
	19: "Too many captures",
	20: "Invalid capture group name",
	21: "Duplicate capture group name",
	22: "Invalid named reference",
	23: "Invalid named capture referenced",
	24: "Invalid class escape",
	25: "Invalid property name in character class",
	26: "Invalid character class",
	27: "Unterminated character class",
	28: "Range out of order in character class",
	29: "Invalid set operation in character class",
	30: "Invalid character in character class",
	32: "Negated character class may contain strings"
};

const prototype = runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0);
runtime.REGEXP_PROTOTYPE(prototype);
runtime.KEY_INDEX("index");
runtime.KEY_INPUT("input");
runtime.KEY_GROUPS("groups");
runtime.KEY_INDICES("indices");

// The records of the patterns compiled last, by their flags and source.
const cache = runtime.newCollection(false);

/**
 * @param {string} source a pattern
 * @param {string} flags its flags
 * @returns {unknown} its record
 */
const compile = (source, flags) => {
	const key = runtime.toKey(`${flags}/${source}`);
	const known = runtime.getHeld(cache, key);
	if (!runtime.isHole(known)) return known;
	const record = runtime.compilePattern(source, flags);
	if (typeof record === "number") {
		if (record === 1) {
			throw new SyntaxError(
				`Invalid flags supplied to RegExp constructor '${flags}'`
			);
		}
		let sorted = "";
		for (let i = 0; i < 8; i++) {
			const letter = runtime.unitTextAt(LETTERS, i);
			if (runtime.findText(flags, letter, 0) !== -1) sorted += letter;
		}
		throw new SyntaxError(
			`Invalid regular expression: /${source}/${sorted}: ${PROBLEMS[record]}`
		);
	}
	if (runtime.countHeld(cache) >= MOST_CACHED) runtime.clearHeld(cache);
	runtime.setHeld(cache, key, record);
	return record;
};

/**
 * @param {unknown} newTarget `new.target`
 * @returns {RegExp} a new regular expression, without a pattern yet
 */
const allocate = (newTarget) => {
	const regexp = runtime.createFrom(newTarget, REGEXP_PROTOTYPE, CLASS_REGEXP);
	defineValue(regexp, "lastIndex", 0, WRITABLE);
	runtime.setExtra(regexp, newTarget === RegExpClass);
	return regexp;
};

/**
 * `RegExpInitialize`.
 * @param {RegExp} regexp a regular expression
 * @param {unknown} pattern its pattern
 * @param {unknown} flags its flags
 * @returns {RegExp} it
 */
const initialize = (regexp, pattern, flags) => {
	const source = pattern === undefined ? "" : runtime.toText(pattern);
	const letters = flags === undefined ? "" : runtime.toText(flags);
	runtime.setData(regexp, compile(source, letters));
	regexp.lastIndex = 0;
	return regexp;
};

/**
 * @param {number} bits a pattern's flags
 * @returns {string} their letters
 */
const lettersOf = (bits) => {
	let text = "";
	for (let i = 0; i < 8; i++) {
		if ((bits & (1 << i)) !== 0) text += runtime.unitTextAt(LETTERS, i);
	}
	return text;
};

/**
 * @param {unknown} value any value
 * @returns {boolean} whether it is a regular expression
 */
const hasPattern = (value) =>
	runtime.isObject(value) &&
	runtime.classOf(value) === CLASS_REGEXP &&
	runtime.dataOf(value) !== undefined;

const RegExpClass = defineConstructor(
	"RegExp",
	2,
	function (pattern, flags) {
		const isPattern = isRegExp(pattern);
		let target = new.target;
		if (target === undefined) {
			target = RegExpClass;
			if (
				isPattern &&
				flags === undefined &&
				pattern.constructor === RegExpClass
			) {
				return pattern;
			}
		}
		let source = pattern;
		let letters = flags;
		if (hasPattern(pattern)) {
			const record = runtime.dataOf(pattern);
			source = runtime.patternPart(record, SOURCE);
			if (flags === undefined) {
				letters = lettersOf(runtime.patternPart(record, FLAGS));
			}
		} else if (isPattern) {
			({ source } = pattern);
			if (flags === undefined) letters = pattern.flags;
		}
		return initialize(allocate(target), source, letters);
	},
	prototype
);

runtime.NEW_REGEXP((source, flags, record) => {
	const regexp = runtime.newObject(prototype, CLASS_REGEXP);
	defineValue(regexp, "lastIndex", 0, WRITABLE);
	runtime.setData(
		regexp,
		record === undefined || typeof record === "number"
			? compile(source, flags)
			: record
	);
	runtime.setExtra(regexp, true);
	return regexp;
});
runtime.REGEXP_SAMPLE(
	runtime.call(runtime.NEW_REGEXP(), undefined, "", "", undefined)
);

/**
 * @param {unknown} value what a method was called on
 * @param {string} name the method
 * @returns {void}
 */
const checkObject = (value, name) => {
	if (!runtime.isObject(value)) {
		throw new TypeError(
			`Method RegExp.prototype.${name} called on incompatible receiver ${showPlain(value)}`
		);
	}
};

/**
 * @param {unknown} value what a method was called on
 * @param {string} name the method
 * @returns {void}
 */
const checkPattern = (value, name) => {
	if (!hasPattern(value)) {
		throw new TypeError(
			`Method RegExp.prototype.${name} called on incompatible receiver ${showPlain(value)}`
		);
	}
};

/**
 * `ToLength`.
 * @param {unknown} value any value
 * @returns {number} it as a length
 */
const toLength = (value) => {
	const length = runtime.toInteger(value);
	return length <= 0 ? 0 : length > HIGHEST_LENGTH ? HIGHEST_LENGTH : length;
};

/**
 * `RegExpBuiltinExec`, but for what it returns: `matchEdge` and the like tell.
 * @param {RegExp} regexp a regular expression
 * @param {string} text the text
 * @returns {boolean} whether it matches
 */
const findIn = (regexp, text) => {
	let from = toLength(regexp.lastIndex);
	const record = runtime.dataOf(regexp);
	const bits = runtime.flagsOfPattern(record);
	const moves = (bits & (GLOBAL | STICKY)) !== 0;
	if (!moves) from = 0;
	if (
		from > text.length ||
		!runtime.findMatch(record, text, from, (bits & STICKY) !== 0)
	) {
		if (moves) regexp.lastIndex = 0;
		return false;
	}
	told = runtime.extraOf(regexp);
	if (moves) regexp.lastIndex = runtime.matchEdge(1);
	return true;
};

// Whether `RegExp`'s own properties tell of the last match: not of a subclass's.
let told = true;
// What `RegExp.input` was set to since, `undefined` for the last match's text.
let given;

/**
 * `RegExpBuiltinExec`.
 * @param {RegExp} regexp a regular expression
 * @param {string} text the text
 * @returns {RegExpExecArray | null} its match
 */
const execute = (regexp, text) => {
	// The groups' names are those of the pattern that matched.
	if (!findIn(regexp, text)) return null;
	given = undefined;
	return runtime.newMatch(runtime.dataOf(regexp));
};

/**
 * `RegExpExec`.
 * @param {object} regexp what is taken for a regular expression
 * @param {string} text the text
 * @returns {object | null} its match
 */
const matchBy = (regexp, text) => {
	const { exec } = regexp;
	if (exec === builtinExec && hasPattern(regexp)) return execute(regexp, text);
	if (typeof exec === "function") {
		const result = runtime.call(exec, regexp, text);
		if (result !== null && !runtime.isObject(result)) {
			throw new TypeError(
				"RegExp exec method returned something other than an Object or null"
			);
		}
		return result;
	}
	checkPattern(regexp, "exec");
	return execute(regexp, text);
};

/**
 * `AdvanceStringIndex`.
 * @param {string} text a text
 * @param {number} index a position, perhaps past its end
 * @param {boolean} isUnicode whether a surrogate pair is one
 * @returns {number} the next one
 */
const advance = (text, index, isUnicode) =>
	!isUnicode || index + 1 >= text.length
		? index + 1
		: runtime.nextIndex(index, text, true);

/**
 * `SpeciesConstructor`.
 * @param {object} regexp what is taken for a regular expression
 * @returns {Function} what makes another one
 */
const speciesOf = (regexp) => {
	const { constructor } = regexp;
	if (constructor === undefined) return RegExpClass;
	if (!runtime.isObject(constructor)) {
		throw new TypeError("The .constructor property is not an object");
	}
	const species = constructor[runtime.SYMBOL_SPECIES()];
	if (species === undefined || species === null) return RegExpClass;
	if (!runtime.isConstructor(species)) {
		throw new TypeError(
			"object.constructor[Symbol.species] is not a constructor"
		);
	}
	return species;
};

/**
 * Replaces a plain regular expression's matches by what a function returns.
 * @param {RegExp} regexp the regular expression
 * @param {string} text the text
 * @param {Function} replace the function
 * @param {boolean} isGlobal whether every match is replaced
 * @returns {string} the text with them replaced
 */
const replaceByCall = (regexp, text, replace, isGlobal) => {
	const record = runtime.dataOf(regexp);
	const bits = runtime.flagsOfPattern(record);
	const isSticky = (bits & STICKY) !== 0;
	const isUnicode = (bits & (UNICODE | UNICODE_SETS)) !== 0;
	const hasNames = runtime.patternPart(record, 3) !== undefined;
	// Every match is found before the function first runs, which may look at the
	// last one: for each its edges and its groups'.
	const edges = [];
	const named = [];
	let size = 0;
	let from = 0;
	while (
		from <= text.length &&
		runtime.findMatch(record, text, from, isSticky)
	) {
		size = runtime.pushEdges(edges);
		if (hasNames) runtime.push(named, runtime.newMatch(record).groups);
		if (!isGlobal) break;
		const end = runtime.matchEdge(1);
		from = end === runtime.matchEdge(0) ? advance(text, end, isUnicode) : end;
	}
	let result = "";
	let last = 0;
	for (let place = 0; place < edges.length; place += size) {
		const at = edges[place];
		const end = edges[place + 1];
		const match = runtime.sliceText(text, at, end);
		let made;
		if (size === 2) {
			made = runtime.call(replace, undefined, match, at, text);
		} else {
			const args = [match];
			for (let i = place + 2; i < place + size; i += 2) {
				runtime.push(
					args,
					edges[i] === -1
						? undefined
						: runtime.sliceText(text, edges[i], edges[i + 1])
				);
			}
			runtime.push(args, at);
			runtime.push(args, text);
			if (hasNames) runtime.push(args, named[place / size]);
			made = runtime.callArray(replace, undefined, args);
		}
		result += runtime.sliceText(text, last, at) + runtime.toText(made);
		last = end;
	}
	return edges.length === 0
		? text
		: result + runtime.sliceText(text, last, text.length);
};

const getSpecies = {
	get [runtime.SYMBOL_SPECIES()]() {
		return this;
	}
};
defineMethods(RegExpClass, getSpecies);
runtime.getOwn(RegExpClass, runtime.SYMBOL_SPECIES());
const speciesGetter = runtime.getterOf(runtime.foundValue());

/**
 * @param {RegExp} regexp a regular expression
 * @returns {boolean} whether what `split` makes of it is a plain one
 */
const hasPlainSpecies = (regexp) =>
	regexp.constructor === RegExpClass &&
	runtime.getOwn(RegExpClass, runtime.SYMBOL_SPECIES()) &&
	(runtime.foundFlags() & 8) !== 0 &&
	runtime.getterOf(runtime.foundValue()) === speciesGetter;

/**
 * @param {unknown} value what a flag's getter was called on
 * @param {string} name the flag
 * @param {number} bit its bit
 * @returns {boolean | undefined} whether the regular expression has it
 */
const flagOf = (value, name, bit) => {
	if (hasPattern(value)) {
		return (runtime.flagsOfPattern(runtime.dataOf(value)) & bit) !== 0;
	}
	if (value === prototype) return undefined;
	throw new TypeError(
		`RegExp.prototype.${name} getter called on non-RegExp object`
	);
};

defineMethods(prototype, {
	exec(string) {
		if (typeof string === "string") {
			const found = runtime.findPlain(this, string, false);
			if (found === 0) return null;
			if (found === 1) {
				told = true;
				given = undefined;
				return runtime.newMatch(runtime.dataOf(this));
			}
		}
		checkPattern(this, "exec");
		return execute(this, runtime.toText(string));
	},
	get dotAll() {
		return flagOf(this, "dotAll", DOT_ALL);
	},
	get flags() {
		if (!runtime.isObject(this)) {
			throw new TypeError(
				`RegExp.prototype.flags getter called on non-object ${showPlain(this)}`
			);
		}
		if (runtime.isPlainRegExp(this)) {
			return lettersOf(runtime.flagsOfPattern(runtime.dataOf(this)));
		}
		return (
			(this.hasIndices ? "d" : "") +
			(this.global ? "g" : "") +
			(this.ignoreCase ? "i" : "") +
			(this.multiline ? "m" : "") +
			(this.dotAll ? "s" : "") +
			(this.unicode ? "u" : "") +
			(this.unicodeSets ? "v" : "") +
			(this.sticky ? "y" : "")
		);
	},
	get global() {
		return flagOf(this, "global", GLOBAL);
	},
	get hasIndices() {
		return flagOf(this, "hasIndices", HAS_INDICES);
	},
	get ignoreCase() {
		return flagOf(this, "ignoreCase", IGNORE_CASE);
	},
	get multiline() {
		return flagOf(this, "multiline", MULTILINE);
	},
	get source() {
		if (hasPattern(this)) {
			const source = runtime.patternPart(runtime.dataOf(this), SOURCE);
			return source === "" ? "(?:)" : runtime.escapePattern(source);
		}
		if (this === prototype) return "(?:)";
		throw new TypeError(
			"RegExp.prototype.source getter called on non-RegExp object"
		);
	},
	get sticky() {
		return flagOf(this, "sticky", STICKY);
	},
	get unicode() {
		return flagOf(this, "unicode", UNICODE);
	},
	compile(pattern, flags) {
		checkPattern(this, "compile");
		if (!runtime.extraOf(this)) {
			throw new TypeError(
				"Method RegExp.prototype.compile called on a subclass's instance"
			);
		}
		if (!hasPattern(pattern)) return initialize(this, pattern, flags);
		if (flags !== undefined) {
			throw new TypeError("Invalid regular expression flags");
		}
		const record = runtime.dataOf(pattern);
		return initialize(
			this,
			runtime.patternPart(record, SOURCE),
			lettersOf(runtime.patternPart(record, FLAGS))
		);
	},
	toString() {
		checkObject(this, "toString");
		return `/${runtime.toText(this.source)}/${runtime.toText(this.flags)}`;
	},
	test(string) {
		let text = string;
		let found = 2;
		if (typeof string === "string") {
			found = runtime.findPlain(this, string, true);
		} else {
			checkObject(this, "test");
			text = runtime.toText(string);
			found = runtime.findPlain(this, text, true);
		}
		if (found === 0) return false;
		if (found === 1) {
			told = true;
			given = undefined;
			return true;
		}
		checkObject(this, "test");
		return matchBy(this, text) !== null;
	},
	get unicodeSets() {
		return flagOf(this, "unicodeSets", UNICODE_SETS);
	},
	[runtime.SYMBOL_MATCH()](string) {
		checkObject(this, "@@match");
		const text = runtime.toText(string);
		if (runtime.isPlainRegExp(this)) {
			const record = runtime.dataOf(this);
			const bits = runtime.flagsOfPattern(record);
			if ((bits & GLOBAL) === 0) return execute(this, text);
			this.lastIndex = 0;
			given = undefined;
			const found = runtime.matchAllTexts(record, text, (bits & STICKY) !== 0);
			return found.length === 0 ? null : found;
		}
		const flags = runtime.toText(this.flags);
		if (runtime.findText(flags, "g", 0) === -1) return matchBy(this, text);
		const isUnicode =
			runtime.findText(flags, "u", 0) !== -1 ||
			runtime.findText(flags, "v", 0) !== -1;
		this.lastIndex = 0;
		const found = [];
		for (;;) {
			const match = matchBy(this, text);
			if (match === null) return found.length === 0 ? null : found;
			const matched = runtime.toText(match[0]);
			runtime.push(found, matched);
			if (matched === "") {
				this.lastIndex = advance(text, toLength(this.lastIndex), isUnicode);
			}
		}
	},
	[runtime.SYMBOL_MATCH_ALL()](string) {
		checkObject(this, "@@matchAll");
		const text = runtime.toText(string);
		const Species = speciesOf(this);
		const flags = runtime.toText(this.flags);
		const matcher = new Species(this, flags);
		matcher.lastIndex = toLength(this.lastIndex);
		const iterator = runtime.newObject(
			regExpIteratorPrototype,
			CLASS_REGEXP_ITERATOR
		);
		runtime.setData(iterator, matcher);
		runtime.setExtra(iterator, {
			text,
			isGlobal: runtime.findText(flags, "g", 0) !== -1,
			isUnicode:
				runtime.findText(flags, "u", 0) !== -1 ||
				runtime.findText(flags, "v", 0) !== -1
		});
		return iterator;
	},
	[runtime.SYMBOL_REPLACE()](string, replaceValue) {
		checkObject(this, "@@replace");
		const text = runtime.toText(string);
		const isFunction = typeof replaceValue === "function";
		const template = isFunction ? "" : runtime.toText(replaceValue);
		if (runtime.isPlainRegExp(this)) {
			const record = runtime.dataOf(this);
			const bits = runtime.flagsOfPattern(record);
			if ((bits & (GLOBAL | STICKY)) !== STICKY) {
				const isGlobal = (bits & GLOBAL) !== 0;
				// Reading it may run code, which the program sees as with a match.
				if (isGlobal) this.lastIndex = 0;
				else toLength(this.lastIndex);
				given = undefined;
				if (runtime.dataOf(this) === record) {
					return isFunction
						? replaceByCall(this, text, replaceValue, isGlobal)
						: runtime.replaceByText(
								record,
								text,
								template,
								0,
								isGlobal,
								(bits & STICKY) !== 0
							);
				}
			}
		}
		const flags = runtime.toText(this.flags);
		const isGlobal = runtime.findText(flags, "g", 0) !== -1;
		const isUnicode =
			runtime.findText(flags, "u", 0) !== -1 ||
			runtime.findText(flags, "v", 0) !== -1;
		if (isGlobal) this.lastIndex = 0;
		const results = [];
		for (;;) {
			const result = matchBy(this, text);
			if (result === null) break;
			runtime.push(results, result);
			if (!isGlobal) break;
			if (runtime.toText(result[0]) === "") {
				this.lastIndex = advance(text, toLength(this.lastIndex), isUnicode);
			}
		}
		let made = "";
		let from = 0;
		for (let i = 0; i < results.length; i++) {
			const result = results[i];
			const count = toLength(result.length);
			const matched = runtime.toText(result[0]);
			const index = runtime.toInteger(result.index);
			const at = index < 0 ? 0 : index > text.length ? text.length : index;
			const captures = [];
			for (let group = 1; group < count; group++) {
				const taken = result[group];
				runtime.push(
					captures,
					taken === undefined ? undefined : runtime.toText(taken)
				);
			}
			const { groups } = result;
			let replacement;
			if (isFunction) {
				const args = [matched];
				for (let group = 0; group < captures.length; group++) {
					runtime.push(args, captures[group]);
				}
				runtime.push(args, at);
				runtime.push(args, text);
				if (groups !== undefined) runtime.push(args, groups);
				replacement = runtime.toText(
					runtime.callArray(replaceValue, undefined, args)
				);
			} else {
				replacement = substitute(
					matched,
					text,
					at,
					captures,
					groups === undefined ? undefined : runtime.toObject(groups),
					template
				);
			}
			if (at >= from) {
				made += runtime.sliceText(text, from, at) + replacement;
				from = at + matched.length;
			}
		}
		return from >= text.length
			? made
			: made + runtime.sliceText(text, from, text.length);
	},
	[runtime.SYMBOL_SEARCH()](string) {
		checkObject(this, "@@search");
		const text = runtime.toText(string);
		const before = this.lastIndex;
		if (!runtime.sameValue(before, 0)) this.lastIndex = 0;
		const isPlain = runtime.isPlainRegExp(this);
		if (isPlain) given = undefined;
		const result = isPlain ? findIn(this, text) : matchBy(this, text);
		const at = isPlain && result ? runtime.matchEdge(0) : -1;
		const after = this.lastIndex;
		if (!runtime.sameValue(after, before)) this.lastIndex = before;
		if (isPlain) return at;
		return result === null ? -1 : result.index;
	},
	[runtime.SYMBOL_SPLIT()](string, limit) {
		checkObject(this, "@@split");
		const text = runtime.toText(string);
		if (
			(limit === undefined || typeof limit === "number") &&
			runtime.isPlainRegExp(this) &&
			hasPlainSpecies(this)
		) {
			given = undefined;
			return runtime.splitByPattern(
				runtime.dataOf(this),
				text,
				limit === undefined ? MOST_PARTS : limit >>> 0
			);
		}
		const Species = speciesOf(this);
		const flags = runtime.toText(this.flags);
		const isUnicode =
			runtime.findText(flags, "u", 0) !== -1 ||
			runtime.findText(flags, "v", 0) !== -1;
		const splitter = new Species(
			this,
			runtime.findText(flags, "y", 0) === -1 ? `${flags}y` : flags
		);
		const parts = [];
		const most =
			limit === undefined ? MOST_PARTS : runtime.toNumber(limit) >>> 0;
		if (most === 0) return parts;
		if (text === "") {
			if (matchBy(splitter, text) === null) runtime.push(parts, text);
			return parts;
		}
		let start = 0;
		let from = 0;
		while (from < text.length) {
			splitter.lastIndex = from;
			const match = matchBy(splitter, text);
			const last = match === null ? 0 : toLength(splitter.lastIndex);
			const end = last > text.length ? text.length : last;
			if (match === null || end === start) {
				from = advance(text, from, isUnicode);
				continue;
			}
			runtime.push(parts, runtime.sliceText(text, start, from));
			if (parts.length === most) return parts;
			start = end;
			const count = toLength(match.length);
			for (let i = 1; i < count; i++) {
				runtime.push(parts, match[i]);
				if (parts.length === most) return parts;
			}
			from = start;
		}
		runtime.push(parts, runtime.sliceText(text, start, text.length));
		return parts;
	}
});
defineValue(prototype[runtime.SYMBOL_REPLACE()], "length", 2, CONFIGURABLE);
const builtinExec = prototype.exec;

// What `isPlainRegExp` holds the prototype to, `exec` first.
const methods = [runtime.toKey("exec"), builtinExec];
for (const name of [
	"dotAll",
	"flags",
	"global",
	"hasIndices",
	"ignoreCase",
	"multiline",
	"sticky",
	"unicode",
	"unicodeSets"
]) {
	const key = runtime.toKey(name);
	runtime.getOwn(prototype, key);
	runtime.push(methods, key);
	runtime.push(methods, runtime.getterOf(runtime.foundValue()));
}
runtime.REGEXP_METHODS(methods);

const regExpIteratorPrototype = runtime.newObject(iteratorPrototype, 0);
defineMethods(regExpIteratorPrototype, {
	next() {
		if (
			!runtime.isObject(this) ||
			runtime.classOf(this) !== CLASS_REGEXP_ITERATOR
		) {
			throw new TypeError(
				`Method %RegExpStringIterator%.prototype.next called on incompatible receiver ${showPlain(this)}`
			);
		}
		const matcher = runtime.dataOf(this);
		if (matcher === undefined) return { value: undefined, done: true };
		const { text, isGlobal, isUnicode } = runtime.extraOf(this);
		const match = matchBy(matcher, text);
		if (match === null || !isGlobal) runtime.setData(this, undefined);
		if (match === null) return { value: undefined, done: true };
		if (isGlobal && runtime.toText(match[0]) === "") {
			matcher.lastIndex = advance(text, toLength(matcher.lastIndex), isUnicode);
		}
		return { value: match, done: false };
	}
});
defineValue(
	regExpIteratorPrototype,
	runtime.SYMBOL_TO_STRING_TAG(),
	"RegExp String Iterator",
	CONFIGURABLE
);

const HEXADECIMAL = "0123456789abcdef";
const SYNTAX = "^$\\.*+?()[]{}|/";
const CONTROLS = "\t\n\v\f\r";
const CONTROL_LETTERS = "tnvfr";
const PUNCTUATORS = ",-=<>#&!%:;@~'`\"";

/**
 * @param {number} unit a unit
 * @returns {string} it as `\x0a` or `\u000a`
 */
const hexEscape = (unit) => {
	const digit = (shift) =>
		runtime.unitTextAt(HEXADECIMAL, (unit >> shift) & 15);
	return unit < 256
		? `\\x${digit(4)}${digit(0)}`
		: `\\u${digit(12)}${digit(8)}${digit(4)}${digit(0)}`;
};

/**
 * @param {string} text a string
 * @param {number} at a position in it
 * @returns {string} the unit there, escaped so that any pattern takes it for itself
 */
const escapeUnit = (text, at) => {
	const letter = runtime.unitTextAt(text, at);
	const unit = runtime.unitAt(text, at);
	if (runtime.findText(SYNTAX, letter, 0) !== -1) return `\\${letter}`;
	const control = runtime.findText(CONTROLS, letter, 0);
	if (control !== -1) {
		return `\\${runtime.unitTextAt(CONTROL_LETTERS, control)}`;
	}
	const isAlone =
		unit >= 55296 &&
		unit <= 57343 &&
		runtime.findLoneSurrogate(text, at) === at;
	return isAlone ||
		runtime.findText(PUNCTUATORS, letter, 0) !== -1 ||
		runtime.trimText(letter, 3) === ""
		? hexEscape(unit)
		: letter;
};

defineMethods(RegExpClass, {
	escape(string) {
		if (typeof string !== "string") {
			throw new TypeError(`${showPlain(string)} is not a string`);
		}
		let escaped = "";
		for (let i = 0; i < string.length; i++) {
			const unit = runtime.unitAt(string, i);
			const isWord =
				(unit >= 48 && unit <= 57) ||
				(unit >= 65 && unit <= 90) ||
				(unit >= 97 && unit <= 122);
			escaped += i === 0 && isWord ? hexEscape(unit) : escapeUnit(string, i);
			// The other half of a pair, which alone would be escaped.
			if (
				unit >= 55296 &&
				unit <= 56319 &&
				runtime.findLoneSurrogate(string, i) !== i
			) {
				escaped += runtime.unitTextAt(string, ++i);
			}
		}
		return escaped;
	}
});

/**
 * @param {unknown} value what one of `RegExp`'s own properties was read of
 * @param {string} name the property
 * @returns {void}
 */
const checkClass = (value, name) => {
	if (value !== RegExpClass) {
		throw new TypeError(`RegExp.${name} getter called on ${showPlain(value)}`);
	}
};

/**
 * @param {string} name a property of `RegExp` that tells of the last match
 * @param {() => string} read gives its value, once there was a match
 * @returns {void}
 */
const defineLast = (name, read) => {
	const getter = {
		get value() {
			checkClass(this, name);
			if (!told) throw new TypeError(`RegExp.${name} is not known`);
			return runtime.matchGroups() === 0 ? "" : read();
		}
	};
	runtime.getOwn(getter, runtime.toKey("value"));
	const get = runtime.getterOf(runtime.foundValue());
	defineValue(get, "name", `get ${name}`, CONFIGURABLE);
	runtime.define(
		RegExpClass,
		runtime.toPropertyKey(name),
		0x364,
		get,
		undefined
	);
};

/**
 * @param {number} group a group's number
 * @returns {string} what it took in the last match
 */
const lastText = (group) => {
	if (group >= runtime.matchGroups()) return "";
	const text = runtime.matchText(group);
	return text === undefined ? "" : text;
};

/**
 * @param {string} name a name of the property that holds the last match's text
 * @returns {void}
 */
const defineInput = (name) => {
	const accessor = {
		get value() {
			checkClass(this, name);
			if (given !== undefined) return given;
			if (!told) throw new TypeError(`RegExp.${name} is not known`);
			const input = runtime.matchInput();
			return input === undefined ? "" : input;
		},
		set value(value) {
			checkClass(this, name);
			given = runtime.toText(value);
		}
	};
	runtime.getOwn(accessor, runtime.toKey("value"));
	const found = runtime.foundValue();
	runtime.define(
		RegExpClass,
		runtime.toPropertyKey(name),
		0x364,
		runtime.getterOf(found),
		runtime.setterOf(found)
	);
};

defineInput("input");
defineInput("$_");
for (const name of ["lastMatch", "$&"]) defineLast(name, () => lastText(0));
for (const name of ["lastParen", "$+"]) {
	defineLast(name, () => {
		const last = runtime.matchGroups() - 1;
		return last === 0 ? "" : lastText(last);
	});
}
for (const name of ["leftContext", "$`"]) {
	defineLast(name, () =>
		runtime.sliceText(runtime.matchInput(), 0, runtime.matchEdge(0))
	);
}
for (const name of ["rightContext", "$'"]) {
	defineLast(name, () => {
		const text = runtime.matchInput();
		return runtime.sliceText(text, runtime.matchEdge(1), text.length);
	});
}
for (let i = 1; i < 10; i++) defineLast(`$${i}`, () => lastText(i));

module.exports = { RegExpClass, hasPattern };
