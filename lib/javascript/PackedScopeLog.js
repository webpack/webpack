/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const {
	CachedSource,
	ConcatSource,
	ReplaceSource
} = require("webpack-sources");

/** @import { Source } from "webpack-sources" */
/** @import { ScopeLog } from "./syntax-parser.js" */

/**
 * The scope log a module's build parse wrote, packed to keep on the module, so
 * concatenation reads its generated code's scopes without parsing it again.
 * @typedef {object} PackedScopeLog
 * @property {string} data one byte per character: zigzag integers in 7-bit groups: the event, scope and shorthand counts, each event's info, start and end, each scope's kind, block start, from, to, flags and parameter boundary, then each shorthand's start, positions as deltas
 * @property {string[]} kinds each scope kind: its type and the type of the node opening it, joined by a space
 * @property {(number | string)[] | undefined} names event index and name pairs for the names their source text spells otherwise, as an escape does
 */

/**
 * A replacement of a `ReplaceSource`, as `getReplacements` lists it.
 * @typedef {object} SourceReplacement
 * @property {number} start where it starts in the original, floored when applied
 * @property {number} end where it ends, inclusive, floored after adding one
 * @property {string} content the text it puts there
 */

const EVENT_SIZE = 3;
const SCOPE_SIZE = 6;
const HEADER_SIZE = 3;
// where inserted text sits: statements around the edited original, an edit's
// text, or an edit's text replacing exactly a name the parse logged
const TEXT_AROUND = 0;
const TEXT_IN_CODE = 1;
const TEXT_FOR_NAME = 2;
// what a bracket the scan follows opens: an arrow's body, a function's, an object
const OPEN_ARROW = 0;
const OPEN_FUNCTION = 1;
const OPEN_OBJECT = 2;
const OPEN_ARROW_BLOCK = 3;
const OPEN_BLOCK = 4;
const OPEN_CATCH = 5;
// a `for (const name in ...)` statement, and an arrow's body that is no block
// or parenthesized expression, both ending where their statement or list does
const OPEN_FOR = 7;
const OPEN_ARROW_EXPRESSION = 8;
const OPEN_SIZE = 6;
// how a function the scan reads is written
const FUNCTION_EXPRESSION = 0;
const FUNCTION_DECLARATION = 1;
const NAMED_FUNCTION_EXPRESSION = 2;
// a carried block's flag: whether the original inside declares lexically is
// read from the log when it closes
const LEXICAL_UNKNOWN = 2;
// a function expression's own name, as `ScopeLog` kinds and binds number it
const SCOPE_DECLARE = 3;
const SCOPE_DECLARE_OWN = 4;
const BINDS_HERE = 1;
const BINDS_VAR = 2;

/**
 * Words inserted text may hold that name nothing; any other keyword makes the
 * text something the scan cannot read, and a parse reads it instead.
 */
const VALUE_WORDS = new Set([
	"null",
	"true",
	"false",
	"void",
	"typeof",
	"this",
	"new",
	"in",
	"instanceof",
	"delete"
]);

/** Words that are a whole value, so an expression may end after them. */
const VALUE_ENDING_WORDS = new Set(["null", "true", "false", "this"]);

const LONGEST_VALUE_WORD = Math.max(
	...Array.from(VALUE_WORDS, (word) => word.length)
);

/** Words that are keywords only in places a scan cannot tell. */
const CONTEXTUAL_WORDS = [
	"let",
	"static",
	"yield",
	"await",
	"async",
	"of",
	"get",
	"set",
	"implements",
	"interface",
	"package",
	"private",
	"protected",
	"public",
	"enum"
];

/** Contextual words that are names wherever no name follows them. */
const NAME_WORDS = new Set(["get", "set", "of"]);

/** @type {Set<string> | undefined} */
let keywords;
let longestKeyword = 0;

/**
 * The one log every mapping refills: reused, its arrays grow once.
 * @type {ScopeLog | undefined}
 */
let sharedLog;
// function heads the scan read without their bodies, which the original holds
let headsWithoutBody = 0;
// `(` and `[` that text scanned for this mapping left open, for a later
// text's `,` to sit in
let openedParens = 0;
// brackets kept original text opened since the last text, which it closes
// before closing any `openedParens` holds
let keptDepth = 0;
// brackets text left open for a later text to close, as `OPEN_SIZE` slots
// whose depths count from the mapping's start, and how deep that text ended
/** @type {number[] | undefined} */
let carried;
let carriedDepth = 0;

/**
 * The parser's `ScopeLog`, loaded with the first mapping.
 * @type {typeof ScopeLog | undefined}
 */
let ScopeLogClass;

/**
 * @param {string} word a word
 * @returns {boolean} whether the parser may read it as more than a name
 */
const isKeyword = (word) => {
	if (keywords === undefined) {
		keywords = new Set(Object.keys(require("./syntax").parser.keywordTypes));
		for (const contextual of CONTEXTUAL_WORDS) keywords.add(contextual);
		for (const keyword of keywords) {
			if (keyword.length > longestKeyword) longestKeyword = keyword.length;
		}
	}
	// module references are long names, cheaper to measure than to hash
	return word.length <= longestKeyword && keywords.has(word);
};

/**
 * @param {number} code a character code
 * @returns {boolean} whether it is an ASCII digit
 */
const isDigit = (code) => code >= 48 && code <= 57;

/**
 * @param {number} code a character code
 * @returns {boolean} whether it starts an ASCII identifier
 */
const isNameStart = (code) =>
	(code >= 97 && code <= 122) ||
	(code >= 65 && code <= 90) ||
	code === 36 ||
	code === 95;

/**
 * @param {number} code a character code
 * @returns {boolean} whether it continues an ASCII identifier
 */
const isNamePart = (code) => isNameStart(code) || (code >= 48 && code <= 57);

/**
 * @param {number} code a character code
 * @returns {boolean} whether it ends a line, and with it a `//` comment
 */
const isLineBreak = (code) =>
	code === 10 || code === 13 || code === 0x2028 || code === 0x2029;

/**
 * @param {string} code the generated code
 * @param {number} from where the white space starts
 * @param {number} to where it ends
 * @returns {boolean} whether a line break sits between
 */
const hasLineBreak = (code, from, to) => {
	for (let i = from; i < to; i++) {
		if (isLineBreak(code.charCodeAt(i))) return true;
	}
	return false;
};

/**
 * @param {string} code the generated code
 * @param {number} at where a token ended
 * @returns {boolean} whether the next token ends the expression the token is in
 */
const endsExpression = (code, at) => {
	let i = at;
	for (;;) {
		while (i < code.length && isSpace(code.charCodeAt(i))) i++;
		if (code.startsWith("/*", i)) {
			const close = code.indexOf("*/", i + 2);
			if (close === -1) return false;
			i = close + 2;
		} else if (code.startsWith("//", i)) {
			while (i < code.length && !isLineBreak(code.charCodeAt(i))) i++;
		} else {
			break;
		}
	}
	if (i === code.length) return true;
	const char = code.charCodeAt(i);
	// `)`, `]`, `}`, `,`, `;` or a conditional's `:`
	return (
		char === 41 ||
		char === 93 ||
		char === 125 ||
		char === 44 ||
		char === 59 ||
		char === 58
	);
};

/**
 * @param {string} code the generated code
 * @param {number} at where a statement ended
 * @returns {boolean} whether `else` follows, continuing the `if` statement
 */
const elseFollows = (code, at) => {
	let i = at;
	while (i < code.length && isSpace(code.charCodeAt(i))) i++;
	return code.startsWith("else", i) && !isNamePart(code.charCodeAt(i + 4));
};

/**
 * @param {number} code a character code
 * @returns {boolean} whether it is white space a scan steps over
 */
const isSpace = (code) =>
	code === 32 || code === 9 || code === 10 || code === 13;

/**
 * @param {number} code a character code
 * @returns {boolean} whether it is an operator or separator a scan reads past
 */
const isPunctuator = (code) =>
	code === 40 ||
	code === 41 ||
	code === 91 ||
	code === 93 ||
	code === 44 ||
	code === 59 ||
	code === 61 ||
	code === 33 ||
	code === 126 ||
	code === 43 ||
	code === 45 ||
	code === 42 ||
	code === 37 ||
	code === 38 ||
	code === 124 ||
	code === 94 ||
	code === 60 ||
	code === 62 ||
	code === 63 ||
	code === 58;

const PLAIN_NAME_REGEXP = /^[A-Za-z_$][\w$]*$/;
// `const name in ` or `let name of ` in a `for (` head
const FOR_HEAD_REGEXP = /^(\s*(?:const|let)\s+)([A-Za-z_$][\w$]*)\s+(in|of)\s/;
// the rest of a name, run natively: module references are long names
const NAME_REST_REGEXP = /[\w$]*/y;

/**
 * @param {string} text a text
 * @returns {boolean} whether it is one plain name
 */
const isPlainName = (text) =>
	!text.includes(".") &&
	PLAIN_NAME_REGEXP.test(text) &&
	!isKeyword(text) &&
	!isValueWord(text);

/**
 * @param {string} word a word
 * @returns {boolean} whether it is a keyword that names nothing
 */
const isValueWord = (word) =>
	word.length <= LONGEST_VALUE_WORD && VALUE_WORDS.has(word);

/** @type {Buffer | undefined} bytes a pack writes before copying them into its string */
let packBytes;
/** @type {Int32Array} integers a read decodes, reused by the next read */
let decodedIntegers = new Int32Array(0);

/** the packed log a read decodes */
let readText = "";
/** where in it the next integer starts */
let readAt = 0;

/**
 * @returns {number} the next integer of the packed log a read decodes
 */
const readInteger = () => {
	let value = 0;
	let scale = 1;
	let byte = readText.charCodeAt(readAt++);
	while (byte >= 128) {
		value += (byte - 128) * scale;
		scale *= 128;
		byte = readText.charCodeAt(readAt++);
	}
	value += byte * scale;
	return (value % 2 === 0 ? value : -(value + 1)) / 2;
};

/**
 * Writes an integer, zigzag-encoded, as 7-bit groups lowest first.
 * @param {Buffer} bytes bytes to write to
 * @param {number} at where to write
 * @param {number} value an integer of at most 33 bits
 * @returns {number} where the next integer goes
 */
const writeInteger = (bytes, at, value) => {
	let rest = value < 0 ? -value * 2 - 1 : value * 2;
	while (rest >= 128) {
		bytes[at++] = (rest % 128) + 128;
		rest = Math.floor(rest / 128);
	}
	bytes[at++] = rest;
	return at;
};

/**
 * Packs a parse's scope log to keep on a module: a string on the JavaScript
 * heap costs no native allocation per module, and position deltas keep it short.
 * @param {ScopeLog} log the log the parse wrote
 * @returns {PackedScopeLog} the packed log
 */
const packScopeLog = (log) => {
	const { count, scopeCount, shorthandCount } = log;
	// five 7-bit groups hold the widest delta of two 32-bit positions
	const most =
		(HEADER_SIZE +
			count * EVENT_SIZE +
			scopeCount * SCOPE_SIZE +
			shorthandCount) *
		5;
	if (packBytes === undefined || packBytes.length < most) {
		packBytes = Buffer.allocUnsafeSlow(Math.max(most, 4096));
	}
	const bytes = packBytes;
	let at = writeInteger(bytes, 0, count);
	at = writeInteger(bytes, at, scopeCount);
	at = writeInteger(bytes, at, shorthandCount);
	const { infos, starts, ends, names } = log;
	/** @type {(number | string)[] | undefined} */
	let spelled;
	let previous = 0;
	for (let i = 0; i < count; i++) {
		const start = starts[i];
		const end = ends[i];
		const name = names[i];
		at = writeInteger(bytes, at, infos[i]);
		at = writeInteger(bytes, at, start - previous);
		at = writeInteger(bytes, at, end - start);
		previous = start;
		// an escape always spells a name longer than the name it stands for
		if (name.length !== end - start) {
			if (spelled === undefined) spelled = [];
			spelled.push(i, name);
		}
	}
	const { scopeTypes, blockTypes } = log;
	/** @type {string[]} */
	const kindScopes = [];
	/** @type {string[]} */
	const kindBlocks = [];
	previous = 0;
	for (let i = 0; i < scopeCount; i++) {
		const scopeType = scopeTypes[i];
		const blockType = blockTypes[i];
		// a module opens few kinds of scope, so a scan beats a map
		let index = 0;
		while (
			index < kindScopes.length &&
			(kindScopes[index] !== scopeType || kindBlocks[index] !== blockType)
		) {
			index++;
		}
		if (index === kindScopes.length) {
			kindScopes.push(scopeType);
			kindBlocks.push(blockType);
		}
		const from = log.scopeStarts[i];
		at = writeInteger(bytes, at, index);
		at = writeInteger(bytes, at, log.blockStarts[i] - from);
		at = writeInteger(bytes, at, from - previous);
		at = writeInteger(bytes, at, log.scopeEnds[i] - from);
		at = writeInteger(bytes, at, log.scopeFlags[i]);
		at = writeInteger(bytes, at, log.paramBoundaries[i] - from);
		previous = from;
	}
	previous = 0;
	for (let i = 0; i < shorthandCount; i++) {
		const start = log.shorthands[i];
		at = writeInteger(bytes, at, start - previous);
		previous = start;
	}
	/** @type {string[]} */
	const kinds = [];
	for (let i = 0; i < kindScopes.length; i++) {
		kinds.push(`${kindScopes[i]} ${kindBlocks[i]}`);
	}
	return {
		data: bytes.toString("latin1", 0, at),
		kinds,
		names: spelled
	};
};

/**
 * @param {PackedScopeLog} packed the packed log
 * @returns {Int32Array} its integers, in the array the next read refills
 */
const integersOf = (packed) => {
	readText = packed.data;
	readAt = 0;
	let integer = 0;
	const count = readInteger();
	const scopeCount = readInteger();
	const shorthandCount = readInteger();
	const size =
		HEADER_SIZE + count * EVENT_SIZE + scopeCount * SCOPE_SIZE + shorthandCount;
	if (decodedIntegers.length < size) {
		decodedIntegers = new Int32Array(
			Math.max(size, decodedIntegers.length * 2)
		);
	}
	const data = decodedIntegers;
	data[integer++] = count;
	data[integer++] = scopeCount;
	data[integer++] = shorthandCount;
	let previous = 0;
	for (let i = 0; i < count; i++) {
		data[integer++] = readInteger();
		const start = previous + readInteger();
		data[integer++] = start;
		data[integer++] = start + readInteger();
		previous = start;
	}
	previous = 0;
	for (let i = 0; i < scopeCount; i++) {
		const index = readInteger();
		const block = readInteger();
		const from = previous + readInteger();
		data[integer++] = index;
		data[integer++] = from + block;
		data[integer++] = from;
		data[integer++] = from + readInteger();
		data[integer++] = readInteger();
		data[integer++] = from + readInteger();
		previous = from;
	}
	previous = 0;
	for (let i = 0; i < shorthandCount; i++) {
		previous += readInteger();
		data[integer++] = previous;
	}
	return data;
};

/**
 * Where the original's kept text sits in the generated code, and where the
 * text each edit put in its place does.
 */
class EditedLayout {
	/**
	 * @param {string} original the text the edits apply to
	 * @param {SourceReplacement[]} replacements the edits, sorted
	 * @param {number} prefixLength the length of the text before the edited original
	 */
	constructor(original, replacements, prefixLength) {
		/** @type {number[]} where each kept span starts in the original */
		this.keptFrom = [];
		/** @type {number[]} where it ends there */
		this.keptTo = [];
		/** @type {number[]} where it starts in the generated code */
		this.keptAt = [];
		/** @type {number[]} where each edit's text starts in the generated code */
		this.insertedAt = [];
		/** @type {number[]} where it ends there */
		this.insertedTo = [];
		/** @type {number[]} where in the original the edit starts, in source order */
		this.insertedFrom = [];
		/** @type {number[]} where the original text the edit removed ends */
		this.removedTo = [];
		/** @type {string[]} the text the edit put in */
		this.insertedText = [];
		/** @type {number} the kept span the last lookup found */
		this._lastSpan = 0;
		// The walk `ReplaceSource#source` makes, so the positions agree.
		let out = prefixLength;
		let position = 0;
		for (const replacement of replacements) {
			const start = Math.floor(replacement.start);
			const end = Math.floor(replacement.end + 1);
			if (position < start) {
				this.keptFrom.push(position);
				this.keptTo.push(start);
				this.keptAt.push(out);
				out += start - position;
				position = start;
			}
			const content = replacement.content;
			if (position < end || content.length > 0) {
				this.insertedAt.push(out);
				this.insertedTo.push(out + content.length);
				this.insertedFrom.push(position);
				this.removedTo.push(Math.max(position, end));
				this.insertedText.push(content);
				out += content.length;
			}
			if (position < end) position = end;
		}
		if (position < original.length) {
			this.keptFrom.push(position);
			this.keptTo.push(original.length);
			this.keptAt.push(out);
			out += original.length - position;
		}
		/** @type {number} where the edited original ends in the generated code */
		this.end = out;
	}

	/**
	 * @param {number} position a position in the original
	 * @returns {number} the kept span holding the character there, `-1` where an edit removed it
	 */
	spanOf(position) {
		const { keptFrom, keptTo } = this;
		// events come mostly in source order, so the last span or the next holds most
		const last = this._lastSpan;
		if (last < keptFrom.length && keptFrom[last] <= position) {
			if (position < keptTo[last]) return last;
			if (
				last + 1 < keptFrom.length &&
				keptFrom[last + 1] <= position &&
				position < keptTo[last + 1]
			) {
				return (this._lastSpan = last + 1);
			}
		}
		let low = 0;
		let high = keptFrom.length - 1;
		while (low <= high) {
			const middle = (low + high) >> 1;
			if (keptTo[middle] <= position) {
				low = middle + 1;
			} else if (keptFrom[middle] > position) {
				high = middle - 1;
			} else {
				return (this._lastSpan = middle);
			}
		}
		return -1;
	}

	/**
	 * @param {number} from where a range starts in the original
	 * @param {number} to where it ends
	 * @returns {boolean} whether any of its text is kept
	 */
	keepsAny(from, to) {
		const { keptFrom, keptTo } = this;
		let low = 0;
		let high = keptFrom.length;
		while (low < high) {
			const middle = (low + high) >> 1;
			if (keptTo[middle] <= from) low = middle + 1;
			else high = middle;
		}
		return low < keptFrom.length && keptFrom[low] < to;
	}

	/**
	 * @param {number} position a position in the original whose character is kept
	 * @param {number} span the kept span holding it
	 * @returns {number} where that character is in the generated code
	 */
	at(position, span) {
		return this.keptAt[span] + position - this.keptFrom[span];
	}

	/**
	 * Where a node opening at a position of the original opens in the generated
	 * code: on the first token of the text an edit put there, where the edit
	 * starts at it.
	 * @param {number} position where the node opens in the original
	 * @returns {number} where it opens in the generated code, `-1` where an edit cut into it
	 */
	startAt(position) {
		const span = this.spanOf(position);
		if (span !== -1) return this.at(position, span);
		// the node opens on the first token the edits there put in
		for (
			let edit = this.firstEditFrom(position);
			edit < this.insertedFrom.length && this.insertedFrom[edit] === position;
			edit++
		) {
			const text = this.insertedText[edit];
			let i = 0;
			while (i < text.length) {
				const char = text.charCodeAt(i);
				if (isSpace(char)) {
					i++;
				} else if (char === 47 && text.charCodeAt(i + 1) === 42) {
					const close = text.indexOf("*/", i + 2);
					if (close === -1) return -1;
					i = close + 2;
				} else if (char === 47 && text.charCodeAt(i + 1) === 47) {
					return -1;
				} else {
					return this.insertedTo[edit] - text.length + i;
				}
			}
		}
		// text without a token leaves the node without its first one
		return -1;
	}

	/**
	 * Where a node closing at a position of the original closes in the generated
	 * code: after the text an edit put there, where the edit ends at it.
	 * @param {number} position where the node closes in the original
	 * @param {number} opening where it opens, which such an edit must start after
	 * @returns {number} where it closes in the generated code, `-1` where an edit cut into it
	 */
	endAt(position, opening) {
		const span = this.spanOf(position - 1);
		if (span !== -1) return this.at(position - 1, span) + 1;
		const edit = this.firstEditEndingAt(position);
		return edit < this.removedTo.length &&
			this.removedTo[edit] === position &&
			this.insertedFrom[edit] > opening
			? this.insertedTo[edit]
			: -1;
	}

	/**
	 * @param {number} position a position in the original
	 * @returns {number} the first edit whose removed text ends there or after
	 */
	firstEditEndingAt(position) {
		const { removedTo } = this;
		let low = 0;
		let high = removedTo.length;
		while (low < high) {
			const middle = (low + high) >> 1;
			if (removedTo[middle] < position) low = middle + 1;
			else high = middle;
		}
		return low;
	}

	/**
	 * @param {number} position a position in the original
	 * @returns {number} the first edit starting there or after
	 */
	firstEditFrom(position) {
		const { insertedFrom } = this;
		let low = 0;
		let high = insertedFrom.length;
		while (low < high) {
			const middle = (low + high) >> 1;
			if (insertedFrom[middle] < position) low = middle + 1;
			else high = middle;
		}
		return low;
	}
}

// `class {` or `function (`, `function* (`: a default export with no name
const ANONYMOUS_DECLARATION_REGEXP = /^(?:class\s*\{|function\s*\*?\s*\()/;
const EXPRESSION_OF_DECLARATION = new Map([
	["class ClassDeclaration", "class ClassExpression"],
	["function FunctionDeclaration", "function FunctionExpression"]
]);

const OPENS_NOTHING = 0;
const OPENS_OPERAND = 1;
const OPENS_EXPRESSION = 2;

/**
 * Whether a `:` ends `= { key:` or the like, a property's value next, never
 * a label's statement.
 * @param {string} text the inserted text
 * @param {number} colon where its `:` is
 * @param {string} code the generated code
 * @param {number} at where the text starts in it
 * @returns {boolean} whether an object the text opens holds the `:`
 */
const opensProperty = (text, colon, code, at) => {
	let i = colon - 1;
	while (i >= 0 && isSpace(text.charCodeAt(i))) i--;
	const nameEnd = i;
	while (i >= 0 && isNamePart(text.charCodeAt(i))) i--;
	if (i === nameEnd) return false;
	while (i >= 0 && isSpace(text.charCodeAt(i))) i--;
	if (i < 0 || text.charCodeAt(i) !== 123) return false;
	i--;
	while (i >= 0 && isSpace(text.charCodeAt(i))) i--;
	// after these a `{` opens an object, never a block
	const before = i < 0 ? tokenBefore(code, at) : text.charCodeAt(i);
	return (
		before === 61 ||
		before === 40 ||
		before === 44 ||
		before === 91 ||
		before === 63
	);
};

/**
 * How inserted text ends, for the original text after it.
 * @param {string} text the inserted text
 * @param {string} code the generated code
 * @param {number} at where the text starts in it
 * @returns {number} `OPENS_NOTHING` after a statement, `OPENS_OPERAND` after a `(`, `[`, `,` or `=` the next node is an operand of, else `OPENS_EXPRESSION`
 */
const endsInExpression = (text, code, at) => {
	let i = text.length - 1;
	for (;;) {
		while (i >= 0 && isSpace(text.charCodeAt(i))) i--;
		if (i >= 1 && text.charCodeAt(i) === 47 && text.charCodeAt(i - 1) === 42) {
			const open = text.lastIndexOf("/*", i - 2);
			if (open === -1) return OPENS_EXPRESSION;
			i = open - 1;
			continue;
		}
		break;
	}
	if (i < 0) return OPENS_NOTHING;
	const last = text.charCodeAt(i);
	if (last === 59 || last === 125) return OPENS_NOTHING;
	if (last === 40 || last === 91 || last === 44) return OPENS_OPERAND;
	if (last === 58 && opensProperty(text, i, code, at)) return OPENS_OPERAND;
	if (last === 61) {
		const before = i > 0 ? text.charCodeAt(i - 1) : 32;
		// `==`, `<=` or `=>` compare or start a body
		if (before !== 61 && before !== 33 && before !== 60 && before !== 62) {
			return OPENS_OPERAND;
		}
	}
	return OPENS_EXPRESSION;
};

/**
 * @param {EditedLayout} layout the edits
 * @param {Uint8Array} taken how each edit's text was taken over
 * @param {number} position where a node opens in the original
 * @param {string} code the generated code
 * @returns {number} how text edits ending there leave the node, as `endsInExpression` tells it
 */
const opensExpression = (layout, taken, position, code) => {
	const { removedTo, insertedText } = layout;
	let opens = OPENS_NOTHING;
	for (
		let edit = layout.firstEditEndingAt(position);
		edit < removedTo.length && removedTo[edit] === position;
		edit++
	) {
		if (taken[edit] !== 0) continue;
		const ends = endsInExpression(
			insertedText[edit],
			code,
			layout.insertedAt[edit]
		);
		if (ends > opens) opens = ends;
	}
	return opens;
};

/**
 * The last character of the token before a position, past white space and
 * block comments, for telling a statement from an expression there.
 * @param {string} code the generated code
 * @param {number} at the position
 * @returns {number} its character code, `59` (a `;`) at the start of the code, `-1` where a line comment may hide it
 */
const tokenBefore = (code, at) => {
	let i = at - 1;
	for (;;) {
		while (i >= 0 && isSpace(code.charCodeAt(i))) i--;
		if (i >= 1 && code.charCodeAt(i) === 47 && code.charCodeAt(i - 1) === 42) {
			const open = code.lastIndexOf("/*", i - 2);
			if (open === -1) return -1;
			i = open - 1;
			continue;
		}
		break;
	}
	if (i < 0) return 59;
	// a `//` earlier on the line may make the character a comment's
	let lineStart = i;
	while (lineStart > 0 && !isLineBreak(code.charCodeAt(lineStart - 1))) {
		lineStart--;
	}
	const comment = code.lastIndexOf("//", i);
	if (comment >= lineStart) {
		let first = lineStart;
		while (first < comment && isSpace(code.charCodeAt(first))) first++;
		// a line holding only a comment is stepped over
		if (first !== comment) return -1;
		return tokenBefore(code, lineStart);
	}
	return code.charCodeAt(i);
};

/**
 * @param {number} char the character before a `function` or `{`, as `tokenBefore` gives it
 * @returns {boolean} whether a statement starts after it
 */
const startsStatement = (char) => char === 59 || char === 123 || char === 125;

/**
 * Whether an edit's text in place of a shorthand property may hold one again:
 * a name where a key goes, at its start or after a `,` of its own.
 * @param {string} text the edit's text
 * @returns {boolean} whether a parse may read a shorthand in it
 */
const mayBeShorthand = (text) => {
	let at = 0;
	while (at < text.length && isSpace(text.charCodeAt(at))) at++;
	const first = text.charCodeAt(at);
	if (at === text.length || isNameStart(first)) return true;
	let depth = 0;
	for (let i = at; i < text.length; i++) {
		const char = text.charCodeAt(i);
		if (char === 34 || char === 39) {
			i = stringEndAt(text, i, text.length) - 1;
			if (i < 0) return true;
		} else if (char === 40 || char === 91 || char === 123) {
			depth++;
		} else if (char === 41 || char === 93 || char === 125) {
			if (--depth < 0) return true;
		} else if (char === 47 || char === 96 || (char === 44 && depth === 0)) {
			return true;
		}
	}
	return false;
};

/**
 * Whether text sits alone in a call's arguments or an array's items, where a
 * `,` it holds separates items rather than declarators or parameters.
 * @param {string} code the generated code
 * @param {number} from where the text starts in it
 * @param {number} to where it ends
 * @returns {boolean} whether the brackets around the text make such a list
 */
const sitsInList = (code, from, to) => {
	let before = from - 1;
	while (before >= 0 && isSpace(code.charCodeAt(before))) before--;
	const opener = code.charCodeAt(before);
	if (opener !== 40 && opener !== 91) return false;
	let after = to;
	while (after < code.length && isSpace(code.charCodeAt(after))) after++;
	if (code.charCodeAt(after) !== (opener === 40 ? 41 : 93)) return false;
	after++;
	while (after < code.length && isSpace(code.charCodeAt(after))) after++;
	const next = code.charCodeAt(after);
	// a function's parameters or a pattern, not a list of values
	if (next === 123) return false;
	if (next === 61 && code.charCodeAt(after + 1) !== 61) return false;
	if (opener === 91) return true;
	// a call: `(` right after its callee, which no keyword is
	let callee = before - 1;
	while (callee >= 0 && isSpace(code.charCodeAt(callee))) callee--;
	const end = callee + 1;
	while (callee >= 0 && isNamePart(code.charCodeAt(callee))) callee--;
	if (end === callee + 1) {
		const close = code.charCodeAt(end - 1);
		return close === 41 || close === 93;
	}
	const word = code.slice(callee + 1, end);
	return !isKeyword(word) || word === "import" || word === "super";
};

/**
 * Whether text ends right before a `)` that closes values, as a call's
 * arguments, never parameters, which a body, an arrow or a default follows.
 * @param {string} code the generated code
 * @param {number} at where the text ends in it
 * @returns {boolean} whether a `,` the text holds separates values
 */
const endsArguments = (code, at) => {
	while (at < code.length && isSpace(code.charCodeAt(at))) at++;
	if (code.charCodeAt(at) !== 41) return false;
	at++;
	while (at < code.length && isSpace(code.charCodeAt(at))) at++;
	const next = code.charCodeAt(at);
	// a comment could hide the body that follows parameters
	if (next === 123 || next === 47) return false;
	return next !== 61 || code.charCodeAt(at + 1) === 61;
};

/**
 * Reads `const name in` or `let name of` after a `for (`.
 * @param {string} code the generated code
 * @param {number} at where the head starts, past its `(`
 * @param {number} to where the inserted text ends
 * @returns {number[] | undefined} the name's start and end, `1` for `of`, else `0`, and where the scan reads on; `undefined` for any other head
 */
const readForHead = (code, at, to) => {
	const match = FOR_HEAD_REGEXP.exec(code.slice(at, Math.min(to, at + 512)));
	if (match === null || isKeyword(match[2])) return undefined;
	const nameStart = at + match[1].length;
	return [
		nameStart,
		nameStart + match[2].length,
		match[3] === "of" ? 1 : 0,
		at + match[0].length
	];
};

/**
 * Whether a line break ends the statement or expression body open at the top
 * of the open brackets.
 * @param {number[]} open the open brackets, in `OPEN_SIZE` slots
 * @param {number} depth the depth at the line break
 * @returns {boolean} whether the top is one a line break may end there
 */
const endsByLineBreak = (open, depth) => {
	const top = open.length - OPEN_SIZE;
	const kind = open[top];
	return (
		open[top + 2] === depth &&
		(kind === OPEN_ARROW_EXPRESSION ||
			(kind === OPEN_FOR && open[top + 5] === 1))
	);
};

/**
 * Whether automatic semicolon insertion ends the statement at a line break:
 * an expression ends before it and a name no operator spells starts after it.
 * @param {string} code the generated code
 * @param {number} at where the line break is
 * @param {number} to where the inserted text ends
 * @param {number} headEnd where the last `if (` or `for (` head closed
 * @returns {boolean} whether a `;` is inserted there
 */
const insertsSemicolon = (code, at, to, headEnd) => {
	let end = at;
	while (end > 0 && isSpace(code.charCodeAt(end - 1))) end--;
	const before = code.charCodeAt(end - 1);
	if (end - 1 === headEnd) return false;
	if (isNamePart(before)) {
		let start = end - 1;
		while (start > 0 && isNamePart(code.charCodeAt(start - 1))) start--;
		const word = code.slice(start, end);
		// an operator such as `typeof` still awaits its operand
		if (isKeyword(word) && !VALUE_ENDING_WORDS.has(word)) return false;
	} else if (before !== 41 && before !== 93 && before !== 34 && before !== 39) {
		return false;
	}
	let i = at;
	for (;;) {
		while (i < to && isSpace(code.charCodeAt(i))) i++;
		if (code.startsWith("/*", i)) {
			const close = code.indexOf("*/", i + 2);
			if (close === -1 || close + 2 > to) return false;
			i = close + 2;
			continue;
		}
		break;
	}
	if (i >= to) return false;
	const first = code.charCodeAt(i);
	// `++` and `--` never continue an expression across a line break
	if ((first === 43 || first === 45) && code.charCodeAt(i + 1) === first) {
		return true;
	}
	if (!isNameStart(first)) return false;
	NAME_REST_REGEXP.lastIndex = i + 1;
	NAME_REST_REGEXP.test(code);
	const word = code.slice(i, NAME_REST_REGEXP.lastIndex);
	return word !== "in" && word !== "instanceof";
};

/**
 * The end of the last token before a position, past white space.
 * @param {string} code the generated code
 * @param {number} at the position
 * @returns {number} where that token ends
 */
const endBefore = (code, at) => {
	let end = at;
	while (end > 0 && isSpace(code.charCodeAt(end - 1))) end--;
	return end;
};

/**
 * Whether a block declares lexically, as its flag says or, for a block holding
 * original text, as the log the mapping wrote inside it says.
 * @param {ScopeLog} log the log
 * @param {number[]} open the open brackets, in `OPEN_SIZE` slots
 * @param {number} top the block's slot
 * @param {number} end where its `}` is
 * @returns {boolean} whether a name is declared lexically right in the block
 */
const declaresLexically = (log, open, top, end) => {
	const flag = open[top + 5];
	if (flag !== LEXICAL_UNKNOWN) return flag === 1;
	const start = open[top + 3];
	for (let i = 0; i < log.count; i++) {
		const at = log.starts[i];
		const info = log.infos[i];
		// `var` binds in the function; any other declaration in the block
		if (
			at <= start ||
			at >= end ||
			(info & 7) !== SCOPE_DECLARE ||
			((info >> 3) & 3) === BINDS_VAR
		) {
			continue;
		}
		let nested = false;
		for (let j = 0; j < log.scopeCount; j++) {
			// a class's name is declared outside its scope, its body by functions
			if (
				log.scopeTypes[j] !== "class" &&
				log.scopeStarts[j] > start &&
				log.scopeStarts[j] <= at &&
				log.scopeEnds[j] > at
			) {
				nested = true;
				break;
			}
		}
		if (!nested) return true;
	}
	return false;
};

/**
 * @param {number[]} open the open brackets, in `OPEN_SIZE` slots
 * @returns {boolean} whether the top one opened no bracket, as an arrow's expression body or a `for` statement's body, so a bracket closing at its depth is one inside it
 */
const livesAtDepth = (open) => {
	const top = open.length - OPEN_SIZE;
	return (
		open[top] === OPEN_ARROW_EXPRESSION ||
		(open[top] === OPEN_FOR && open[top + 5] === 1)
	);
};

/**
 * Ends the expression bodies of arrows open at this depth, before a `,`, a
 * closing bracket or the end of a statement.
 * @param {ScopeLog} log the log to add to
 * @param {string} code the generated code
 * @param {number[]} open the open brackets, in `OPEN_SIZE` slots
 * @param {number} depth the depth there
 * @param {number} at where the token ending them is
 * @returns {void}
 */
const closeExpressions = (log, code, open, depth, at) => {
	for (
		let top = open.length - OPEN_SIZE;
		top >= 0 && open[top] === OPEN_ARROW_EXPRESSION && open[top + 2] === depth;
		top -= OPEN_SIZE
	) {
		log.scope(
			"function",
			"ArrowFunctionExpression",
			open[top + 1],
			open[top + 1],
			endBefore(code, at),
			1,
			open[top + 4]
		);
		open.length = top;
	}
};

/**
 * Ends the arrows' expression bodies and the `for` statement a `;` or a line
 * break ends at this depth.
 * @param {ScopeLog} log the log to add to
 * @param {string} code the generated code
 * @param {number[]} open the open brackets, in `OPEN_SIZE` slots
 * @param {number} depth the depth there
 * @param {number} at where the `;` or line break is
 * @param {boolean} inserted whether the `;` is one a line break inserts
 * @returns {boolean} whether the statement ends there for certain, not before an `else` that continues an `if` a loop's body is
 */
const closeStatement = (log, code, open, depth, at, inserted) => {
	closeExpressions(log, code, open, depth, at);
	const top = open.length - OPEN_SIZE;
	if (
		top >= 0 &&
		open[top] === OPEN_FOR &&
		open[top + 5] === 1 &&
		open[top + 2] === depth
	) {
		if (elseFollows(code, inserted ? at : at + 1)) return false;
		log.scope(
			"for",
			open[top + 3] === 1 ? "ForOfStatement" : "ForInStatement",
			open[top + 1],
			open[top + 1],
			inserted ? endBefore(code, at) : at + 1,
			0,
			-1
		);
		open.length = top;
	}
	return true;
};

/**
 * Ends the `for` statement whose body a block at this depth ends: a block
 * right after a `)`, as an `if (...)` or the loop's own head closes.
 * @param {ScopeLog} log the log to add to
 * @param {string} code the generated code
 * @param {number[]} open the open brackets, in `OPEN_SIZE` slots
 * @param {number} depth the depth outside the block
 * @param {number} start where the block's `{` is
 * @param {number} end where its `}` is
 * @param {boolean} block whether the braces are a block, else maybe an empty object
 * @returns {boolean} whether the loop's extent is certain: `false` for a block no head opens, as `try`'s, or one before an `else`
 */
const closeLoop = (log, code, open, depth, start, end, block) => {
	const top = open.length - OPEN_SIZE;
	if (
		top < 0 ||
		open[top] !== OPEN_FOR ||
		open[top + 5] !== 1 ||
		open[top + 2] !== depth
	) {
		return true;
	}
	// an empty object in the body, or a block no head opens
	if (code.charCodeAt(endBefore(code, start) - 1) !== 41) return !block;
	if (elseFollows(code, end + 1)) return false;
	log.scope(
		"for",
		open[top + 3] === 1 ? "ForOfStatement" : "ForInStatement",
		open[top + 1],
		open[top + 1],
		end + 1,
		0,
		-1
	);
	open.length = top;
	return true;
};

/**
 * The state of the scan `logInserted` makes of one inserted text.
 */
class InsertedScan {
	constructor() {
		/** @type {boolean} whether a `.` came last, making the next name a property */
		this.afterDot = false;
		/** @type {number} 1 after `const`, 2 after `var`: the next name is declared */
		this.declaring = 0;
		/** @type {boolean} whether the scan is in a declaration */
		this.inDeclaration = false;
		/** @type {number} the kind of the declaration a `,` may add a declarator to */
		this.declarationKind = 0;
		/** @type {number} its depth */
		this.declarationDepth = 0;
		/** @type {number[] | undefined} the kind and depth of each declaration a function in its value interrupts */
		this.outerDeclarations = undefined;
		/** @type {number} how many brackets are open */
		this.depth = 0;
		/** @type {number} the lowest depth reached: below it, the text closed brackets it did not open */
		this.floor = 0;
		/** @type {number} `(` and `[` opened less those closed, to add to `openedParens` */
		this.parens = 0;
		/** @type {number} the last character that is not white space or a comment */
		this.last = -1;
		/** @type {number} the one before it */
		this.previous = -1;
		/** @type {number[] | undefined} what each open bracket of these kinds opens, in `OPEN_SIZE` slots: kind, start, the depth outside it, where its scope starts, a function's parameter boundary, and its form or whether a block declared lexically */
		this.open = undefined;
		/** @type {boolean} whether the scan is at a property's key, right after an object's `{` or `,` */
		this.atKey = false;
		/** @type {number} `?` of conditional expressions whose `:` is still to come */
		this.conditionals = 0;
		/** @type {boolean} whether the last word was `return`, after which `{` opens an object */
		this.afterReturn = false;
		/** @type {number} where an `async` before the function or arrow read next starts it */
		this.asyncStart = -1;
		/** @type {number} the depth inside an `if (` or `for (` head */
		this.headDepth = -1;
		/** @type {number} where the last such head closed */
		this.headEnd = -1;
	}
}

// one scan runs at a time; split in parts, so each compiles on its own
const scan = new InsertedScan();

/**
 * Goes back to the declaration a closed function's value interrupted.
 * @returns {void}
 */
const restoreDeclaration = () => {
	// a declaration in brackets they close ends with them
	const saved = scan.outerDeclarations;
	if (saved === undefined || saved.length === 0) {
		scan.inDeclaration = false;
		return;
	}
	scan.declarationDepth = /** @type {number} */ (saved.pop());
	scan.declarationKind = /** @type {number} */ (saved.pop());
	scan.inDeclaration = true;
};

/**
 * Reads a property's key in an object the inserted text opened.
 * @param {ScopeLog} log the log to add to
 * @param {string} code the generated code
 * @param {number} to where the inserted text ends
 * @param {number} i where the key starts
 * @param {number} char the character there
 * @returns {number} where the scan goes on, `-1` where only a parse can tell
 */
const scanKey = (log, code, to, i, char) => {
	// a key names no binding; a shorthand, method or accessor is refused
	scan.atKey = false;
	if (
		char === 46 &&
		code.charCodeAt(i + 1) === 46 &&
		code.charCodeAt(i + 2) === 46
	) {
		// a spread, its value read next
		i += 3;
		return i;
	}
	let keyEnd;
	if (char === 34 || char === 39) {
		keyEnd = stringEndAt(code, i, to);
	} else if (char === 91) {
		// a computed key that is a string, as `["a"]`
		const quote = code.charCodeAt(i + 1);
		keyEnd = quote === 34 || quote === 39 ? stringEndAt(code, i + 1, to) : -1;
		if (keyEnd === -1 || code.charCodeAt(keyEnd) !== 93) return -1;
		keyEnd++;
	} else if (isNameStart(char)) {
		NAME_REST_REGEXP.lastIndex = i + 1;
		NAME_REST_REGEXP.test(code);
		keyEnd = Math.min(NAME_REST_REGEXP.lastIndex, to);
		const method = readMethodHead(code, i, keyEnd, to);
		if (method !== undefined) {
			// `name(params) {` or `get name() {`: a function scope from `(`
			const [paren, body] = method;
			for (let k = 2; k < method.length; k += 2) {
				log.declare(
					method[k],
					method[k + 1],
					code.slice(method[k], method[k + 1]),
					true,
					0
				);
			}
			if (scan.open === undefined) scan.open = [];
			scan.open.push(
				OPEN_FUNCTION,
				paren,
				scan.depth,
				paren,
				method.length > 2 ? body : -1,
				FUNCTION_EXPRESSION
			);
			scan.depth++;
			scan.last = 123;
			i = body + 1;
			return i;
		}
	} else {
		return -1;
	}
	if (keyEnd === -1) return -1;
	while (keyEnd < to && isSpace(code.charCodeAt(keyEnd))) keyEnd++;
	if (keyEnd >= to || code.charCodeAt(keyEnd) !== 58) return -1;
	scan.last = 58;
	i = keyEnd + 1;
	return i;
};

/**
 * Reads a word of the inserted text: a name it reads or declares, or a keyword.
 * @param {ScopeLog} log the log to add to
 * @param {string} code the generated code
 * @param {number} from where the inserted text starts
 * @param {number} to where it ends
 * @param {number} place `TEXT_AROUND`, `TEXT_IN_CODE` or `TEXT_FOR_NAME`
 * @param {number} i where the word starts
 * @returns {number} where the scan goes on, `-1` where only a parse can tell
 */
const scanWord = (log, code, from, to, place, i) => {
	NAME_REST_REGEXP.lastIndex = i + 1;
	NAME_REST_REGEXP.test(code);
	const j = Math.min(NAME_REST_REGEXP.lastIndex, to);
	if (scan.afterDot) {
		scan.afterDot = false;
		i = j;
		return i;
	}
	const word = code.slice(i, j);
	let next = j;
	while (next < code.length && isSpace(code.charCodeAt(next))) next++;
	const following = code.charCodeAt(next);
	if (scan.declaring !== 0) {
		// a contextual word is a name where a declaration binds one
		if (
			isValueWord(word) ||
			(isKeyword(word) && !CONTEXTUAL_WORDS.includes(word))
		) {
			return -1;
		}
		// a `for (var name in|of` head assigns it as `=` does
		const initialized =
			(following === 61 && code.charCodeAt(next + 1) !== 61) ||
			(scan.depth === scan.headDepth &&
				(code.startsWith("in", next) || code.startsWith("of", next)) &&
				!isNamePart(code.charCodeAt(next + 2)));
		log.declare(i, j, word, scan.declaring === 2, initialized ? 1 : 0);
		scan.declaring = 0;
		scan.inDeclaration = true;
	} else if (word === "const" || word === "let" || word === "var") {
		if (scan.inDeclaration && scan.depth > scan.declarationDepth) {
			// in a declarator's value: the outer declaration goes on after
			if (scan.outerDeclarations === undefined) scan.outerDeclarations = [];
			scan.outerDeclarations.push(scan.declarationKind, scan.declarationDepth);
		}
		scan.declaring = word === "var" ? 2 : 1;
		scan.declarationKind = scan.declaring;
		scan.declarationDepth = scan.depth;
		if (scan.declaring === 1) markLexical(scan.open, scan.depth);
	} else if (word === "function") {
		// `function [name](params) {`: a function scope, as parsed
		const head = readFunctionHead(code, j, to);
		if (head === undefined) return -1;
		const functionStart = scan.asyncStart === -1 ? i : scan.asyncStart;
		scan.asyncStart = -1;
		const [nameStart, nameEnd, body] = head;
		const before =
			scan.previous === -1 ? tokenBefore(code, from) : scan.previous;
		if (before === -1) return -1;
		// a statement after `;`, `{` or `}`, else an expression
		const form = startsStatement(before)
			? FUNCTION_DECLARATION
			: nameStart === -1
				? FUNCTION_EXPRESSION
				: NAMED_FUNCTION_EXPRESSION;
		if (body >= to) {
			// `function name() ` before the original's body, or `function name(`
			// before its parameters: the name it declares, the scope the original's
			if (
				place !== TEXT_IN_CODE ||
				form !== FUNCTION_DECLARATION ||
				head.length > 3
			) {
				return -1;
			}
			headsWithoutBody++;
			log.declare(nameStart, nameEnd, code.slice(nameStart, nameEnd), false, 0);
			markLexical(scan.open, scan.depth);
			if (code.charCodeAt(endBefore(code, to) - 1) === 40) {
				// the original's `)` closes it
				scan.parens++;
				scan.last = 40;
			} else {
				scan.last = 41;
			}
			i = to;
			return i;
		}
		if (form === FUNCTION_DECLARATION) {
			if (nameStart === -1) return -1;
			log.declare(nameStart, nameEnd, code.slice(nameStart, nameEnd), false, 0);
			markLexical(scan.open, scan.depth);
		} else if (form === NAMED_FUNCTION_EXPRESSION) {
			log.add(
				SCOPE_DECLARE_OWN,
				nameStart,
				nameEnd,
				code.slice(nameStart, nameEnd),
				BINDS_HERE,
				0
			);
		}
		const params = head.length > 3;
		for (let k = 3; k < head.length; k += 2) {
			log.declare(
				head[k],
				head[k + 1],
				code.slice(head[k], head[k + 1]),
				true,
				0
			);
		}
		if (scan.open === undefined) scan.open = [];
		scan.open.push(
			OPEN_FUNCTION,
			functionStart,
			scan.depth,
			nameStart === -1 ? functionStart : nameEnd,
			params ? body : -1,
			form
		);
		scan.depth++;
		scan.last = 123;
		i = body + 1;
		return i;
	} else if (word === "async") {
		// `async function` or `async (params) =>`: the node starts here
		if (
			following === 40
				? readArrowHead(code, next, to) === undefined
				: !code.startsWith("function", next) ||
					isNamePart(code.charCodeAt(next + 8))
		) {
			return -1;
		}
		scan.asyncStart = i;
		i = next;
		return i;
	} else if (word === "for") {
		// `for (const name in|of ...)` around the original: a scope binding
		// the name, the statement's end closing it
		if (
			(place !== TEXT_AROUND && !inFunction(scan.open)) ||
			following !== 40 ||
			scan.headDepth !== -1
		) {
			return -1;
		}
		const head =
			place === TEXT_AROUND ? readForHead(code, next + 1, to) : undefined;
		if (head === undefined) {
			// any other head without `let` or `const`, scoped as `if (` is
			let first = next + 1;
			while (first < to && isSpace(code.charCodeAt(first))) first++;
			NAME_REST_REGEXP.lastIndex = first;
			NAME_REST_REGEXP.test(code);
			const headWord = code.slice(first, NAME_REST_REGEXP.lastIndex);
			if (headWord !== "var" && isKeyword(headWord)) return -1;
			scan.headDepth = scan.depth + 1;
			i = j;
			return i;
		}
		log.declare(head[0], head[1], code.slice(head[0], head[1]), false, 1);
		if (scan.open === undefined) scan.open = [];
		scan.open.push(OPEN_FOR, i, scan.depth, head[2], -1, 0);
		scan.headDepth = scan.depth + 1;
		scan.depth++;
		scan.parens++;
		scan.last = 40;
		i = head[3];
		return i;
	} else if (word === "throw") {
		// a statement, naming nothing
	} else if (word === "return") {
		// only as a statement in a function body this text opened; a line
		// break after it ends the statement
		if (!inFunction(scan.open) || hasLineBreak(code, j, next)) return -1;
		scan.afterReturn = true;
	} else if (
		word === "try" ||
		word === "finally" ||
		(word === "else" && following === 123)
	) {
		// a block, a scope where it declares lexically
		if (following !== 123) return -1;
		if (scan.open === undefined) scan.open = [];
		scan.open.push(OPEN_BLOCK, next, scan.depth, next, -1, 0);
		scan.depth++;
		scan.last = 123;
		i = next + 1;
		return i;
	} else if (word === "catch") {
		// `catch (name) {`: a catch scope binding the name, then its block
		/** @type {number[]} */
		const param = [];
		let brace = readParams(code, next, to, param);
		if (brace === -1 || param.length !== 2) return -1;
		while (brace < to && isSpace(code.charCodeAt(brace))) brace++;
		if (brace >= to || code.charCodeAt(brace) !== 123) return -1;
		log.declare(param[0], param[1], code.slice(param[0], param[1]), false, 0);
		if (scan.open === undefined) scan.open = [];
		scan.open.push(OPEN_CATCH, i, scan.depth, brace, -1, 0);
		scan.depth++;
		scan.last = 123;
		i = brace + 1;
		return i;
	} else if (word === "class") {
		// `class {}` as an expression: a class scope holding nothing
		let close = next;
		if (following !== 123) return -1;
		close++;
		while (close < to && isSpace(code.charCodeAt(close))) close++;
		if (close >= to || code.charCodeAt(close) !== 125) return -1;
		if (
			!opensObject(scan.previous) &&
			scan.previous !== 124 &&
			scan.previous !== 38
		) {
			return -1;
		}
		log.scope("class", "ClassExpression", i, i, close + 1, 0, -1);
		scan.last = 125;
		i = close + 1;
		return i;
	} else if (word === "else") {
		// `else if`, the `if` read next
		if (place !== TEXT_AROUND && !inFunction(scan.open)) return -1;
	} else if (word === "if" || word === "while") {
		// a statement around the edited original or in a body the text opened
		if (
			(place !== TEXT_AROUND && !inFunction(scan.open)) ||
			following !== 40 ||
			scan.headDepth !== -1
		) {
			return -1;
		}
		scan.headDepth = scan.depth + 1;
	} else if (word === "await") {
		// before a name or a literal on its line only an operator: there a
		// name `await` would not parse
		if (
			hasLineBreak(code, j, next) ||
			!(
				isNameStart(following) ||
				isDigit(following) ||
				following === 34 ||
				following === 39
			)
		) {
			return -1;
		}
	} else if (word === "import") {
		// `import.meta` and `import(...)` read no name
		if (following !== 46 && following !== 40) return -1;
	} else if (!isValueWord(word)) {
		// `get`, `set` and `of` are names unless a name follows them
		if (isKeyword(word) && (!NAME_WORDS.has(word) || isNameStart(following))) {
			return -1;
		}
		// a key or a label, which a scan cannot tell; a name put in place
		// of a name the parse read is read too, a `:` past it the original's
		if (place !== TEXT_FOR_NAME || next < to) {
			if (following === 58 && scan.conditionals === 0) return -1;
			if (following === 61 && code.charCodeAt(next + 1) === 62) {
				// `name => body`: an arrow with one parameter
				const head = readArrowHead(code, i, to);
				if (head === undefined) return -1;
				const arrowStart = scan.asyncStart === -1 ? i : scan.asyncStart;
				scan.asyncStart = -1;
				if (scan.open === undefined) scan.open = [];
				const body = openArrow(
					log,
					code,
					scan.open,
					arrowStart,
					head,
					scan.depth,
					scan.conditionals,
					to
				);
				if (body === -1) return -1;
				const bodyChar = code.charCodeAt(body);
				scan.last = bodyChar === 123 ? 123 : 62;
				if (bodyChar === 123 || bodyChar === 40) {
					scan.depth++;
					if (bodyChar === 40) scan.parens++;
					i = body + 1;
				} else {
					i = body;
				}
				return i;
			}
		}
		log.read(i, j, word);
	}
	return j;
};

/**
 * Closes the bracket a `}` of the inserted text ends, logging the scope it opened.
 * @param {ScopeLog} log the log to add to
 * @param {string} code the generated code
 * @param {number} i where the `}` is
 * @returns {boolean} whether the scan can go on
 */
const closeBrace = (log, code, i) => {
	scan.atKey = false;
	if (scan.open !== undefined) {
		closeExpressions(log, code, scan.open, scan.depth, i);
	}
	if (
		scan.open === undefined ||
		scan.open.length === 0 ||
		scan.open[scan.open.length - OPEN_SIZE + 2] !== scan.depth - 1
	) {
		return false;
	}
	scan.depth--;
	if (scan.depth < scan.declarationDepth) restoreDeclaration();
	const top = scan.open.length - OPEN_SIZE;
	const kind = scan.open[top];
	const start = scan.open[top + 1];
	if (kind === OPEN_FUNCTION) {
		const form = scan.open[top + 5];
		log.scope(
			"function",
			form === FUNCTION_DECLARATION
				? "FunctionDeclaration"
				: "FunctionExpression",
			start,
			scan.open[top + 3],
			i + 1,
			3,
			scan.open[top + 4]
		);
		if (form === NAMED_FUNCTION_EXPRESSION) {
			log.scope(
				"function-expression-name",
				"FunctionExpression",
				start,
				start,
				i + 1,
				0,
				-1
			);
		}
	} else if (kind === OPEN_ARROW_BLOCK) {
		log.scope(
			"function",
			"ArrowFunctionExpression",
			start,
			start,
			i + 1,
			1,
			scan.open[top + 4]
		);
	} else if (kind === OPEN_BLOCK && declaresLexically(log, scan.open, top, i)) {
		log.scope("block", "BlockStatement", start, start, i + 1, 0, -1);
	} else if (kind === OPEN_CATCH) {
		log.scope("catch", "CatchClause", start, start, i + 1, 0, -1);
		if (declaresLexically(log, scan.open, top, i)) {
			const block = scan.open[top + 3];
			log.scope("block", "BlockStatement", block, block, i + 1, 0, -1);
		}
	}
	scan.open.length -= OPEN_SIZE;
	// a statement's block in a `for` statement's body ends the statement;
	// an object or function there does not
	return (
		!(kind === OPEN_BLOCK || kind === OPEN_CATCH) ||
		closeLoop(log, code, scan.open, scan.depth, start, i, true)
	);
};

/**
 * Reads a punctuator of the inserted text, opening and closing what it does.
 * @param {ScopeLog} log the log to add to
 * @param {string} code the generated code
 * @param {number} from where the inserted text starts
 * @param {number} to where it ends
 * @param {number} place `TEXT_AROUND`, `TEXT_IN_CODE` or `TEXT_FOR_NAME`
 * @param {number} i where the punctuator is
 * @param {number} char the character there
 * @returns {number} where the scan goes on, `-1` where only a parse can tell
 */
const scanPunctuator = (log, code, from, to, place, i, char) => {
	if (char === 40) {
		const head = readArrowHead(code, i, to);
		const arrowStart = scan.asyncStart === -1 ? i : scan.asyncStart;
		scan.asyncStart = -1;
		if (head !== undefined) {
			// `(params) => (body)` or `{ body }`: a function scope, as parsed
			if (scan.open === undefined) scan.open = [];
			const body = openArrow(
				log,
				code,
				scan.open,
				arrowStart,
				head,
				scan.depth,
				scan.conditionals,
				to
			);
			if (body === -1) return -1;
			const bodyChar = code.charCodeAt(body);
			if (bodyChar === 123) {
				scan.depth++;
				scan.last = 123;
				i = body + 1;
				return i;
			}
			if (bodyChar !== 40) {
				scan.last = 62;
				i = body;
				return i;
			}
			i = body;
		}
		scan.depth++;
		scan.parens++;
	} else if (char === 91) {
		scan.depth++;
		scan.parens++;
	} else if (char === 41 || char === 93) {
		if (scan.open !== undefined) {
			closeExpressions(log, code, scan.open, scan.depth, i);
		}
		scan.depth--;
		if (scan.depth < scan.declarationDepth) restoreDeclaration();
		scan.parens--;
		if (scan.depth < scan.floor) scan.floor = scan.depth;
		if (scan.depth + 1 === scan.headDepth && char === 41) {
			scan.headDepth = -1;
			scan.headEnd = i;
		}
		if (
			scan.open !== undefined &&
			scan.open.length > 0 &&
			scan.open[scan.open.length - OPEN_SIZE + 2] === scan.depth &&
			!livesAtDepth(scan.open)
		) {
			const top = scan.open.length - OPEN_SIZE;
			if (
				scan.open[top] === OPEN_FOR &&
				scan.open[top + 5] === 0 &&
				char === 41
			) {
				// the head closes; the statement after it is the body
				scan.open[top + 5] = 1;
				i++;
				return i;
			}
			// a bracket another kind opened closes first
			if (scan.open[top] !== OPEN_ARROW || char !== 41) {
				return -1;
			}
			// the body goes on past a `(...)` that only groups its first operand
			if (
				!endsExpression(code, i + 1) &&
				!insertsSemicolon(code, i + 1, code.length, -1)
			) {
				return -1;
			}
			const start = scan.open[scan.open.length - OPEN_SIZE + 1];
			log.scope(
				"function",
				"ArrowFunctionExpression",
				start,
				start,
				i + 1,
				1,
				scan.open[scan.open.length - OPEN_SIZE + 4]
			);
			scan.open.length -= OPEN_SIZE;
		}
	} else if (char === 44) {
		if (scan.open !== undefined) {
			closeExpressions(log, code, scan.open, scan.depth, i);
		}
		if (
			scan.open !== undefined &&
			scan.open.length > 0 &&
			scan.open[scan.open.length - OPEN_SIZE] === OPEN_OBJECT &&
			scan.open[scan.open.length - OPEN_SIZE + 2] === scan.depth - 1
		) {
			scan.atKey = true;
		} else if (scan.inDeclaration && scan.depth === scan.declarationDepth) {
			// the next declarator
			scan.declaring = scan.declarationKind;
		} else if (
			(scan.inDeclaration || place !== TEXT_AROUND) &&
			scan.depth <= scan.floor &&
			!(
				scan.depth === 0 &&
				scan.floor === 0 &&
				!scan.inDeclaration &&
				place === TEXT_IN_CODE &&
				(sitsInList(code, from, to) || endsArguments(code, to))
			) &&
			// in a call or list earlier text opened, as `f((` ... `), 1)`
			!(scan.parens <= 0 && openedParens + scan.parens > 0)
		) {
			// a second declarator, which the scan would read as a read, or a
			// sequence splitting the expression the text sits in
			return -1;
		}
	} else if (char === 59) {
		if (scan.depth <= scan.declarationDepth) scan.inDeclaration = false;
		if (
			scan.open !== undefined &&
			!closeStatement(log, code, scan.open, scan.depth, i, false)
		) {
			return -1;
		}
	} else if (char === 63) {
		const next = code.charCodeAt(i + 1);
		if (next === 63) {
			i++;
		} else if (next !== 46 || isDigit(code.charCodeAt(i + 2))) {
			// `?.` reads a property, unless a number follows as `a ?.5 : b`
			scan.conditionals++;
		}
	} else if (char === 58 && scan.conditionals > 0) {
		// the `:` of a conditional the arrow sits in, which a scan cannot end
		if (
			scan.open !== undefined &&
			scan.open.length > 0 &&
			scan.open[scan.open.length - OPEN_SIZE] === OPEN_ARROW_EXPRESSION &&
			scan.open[scan.open.length - OPEN_SIZE + 5] >= scan.conditionals
		) {
			return -1;
		}
		scan.conditionals--;
	}
	return i + 1;
};

/**
 * Logs the names inserted text reads and declares, scanning it as a tokenizer
 * would; text it cannot read for certain is refused, so a parse reads it.
 * @param {ScopeLog} log the log to add to
 * @param {string} code the generated code
 * @param {number} from where the inserted text starts in it
 * @param {number} to where it ends
 * @param {number} place `TEXT_AROUND`, `TEXT_IN_CODE` or `TEXT_FOR_NAME`
 * @returns {boolean} whether every name was logged
 */
const logInserted = (log, code, from, to, place) => {
	// a name glued to the text around it is a different name
	if (
		from > 0 &&
		isNamePart(code.charCodeAt(from - 1)) &&
		isNamePart(code.charCodeAt(from))
	) {
		return false;
	}
	if (
		to < code.length &&
		isNamePart(code.charCodeAt(to - 1)) &&
		isNamePart(code.charCodeAt(to))
	) {
		return false;
	}
	if (place !== TEXT_FOR_NAME) {
		let back = from - 1;
		while (back >= 0 && isSpace(code.charCodeAt(back))) back--;
		// a `.` before makes the first name a property, unless a comment holds it
		const before = tokenBefore(code, from);
		if (
			before === 46 ||
			(before === -1 && back >= 0 && code.charCodeAt(back) === 46)
		) {
			return false;
		}
	}
	scan.afterDot = false;
	scan.declaring = 0;
	scan.inDeclaration = false;
	scan.declarationKind = 0;
	scan.declarationDepth = 0;
	scan.outerDeclarations = undefined;
	scan.depth = 0;
	scan.floor = 0;
	scan.parens = 0;
	scan.last = -1;
	scan.previous = -1;
	scan.open = undefined;
	// text for a name sits inside whatever earlier text left open
	if (carried !== undefined && place !== TEXT_FOR_NAME) {
		scan.open = carried;
		carried = undefined;
		for (let top = 0; top < scan.open.length; top += OPEN_SIZE) {
			scan.open[top + 2] -= carriedDepth;
		}
	}
	scan.atKey = false;
	scan.conditionals = 0;
	scan.afterReturn = false;
	scan.asyncStart = -1;
	scan.headDepth = -1;
	scan.headEnd = -1;
	let i = from;
	while (i < to) {
		const char = code.charCodeAt(i);
		if (isSpace(char)) {
			// one decision for a whole run of white space, at its first line break
			let lineBreak = -1;
			let end = i;
			while (end < to && isSpace(code.charCodeAt(end))) {
				if (lineBreak === -1 && isLineBreak(code.charCodeAt(end))) {
					lineBreak = end;
				}
				end++;
			}
			if (
				lineBreak !== -1 &&
				scan.open !== undefined &&
				scan.open.length > 0 &&
				endsByLineBreak(scan.open, scan.depth) &&
				insertsSemicolon(code, lineBreak, to, scan.headEnd) &&
				!closeStatement(log, code, scan.open, scan.depth, lineBreak, true)
			) {
				return false;
			}
			i = end;
			continue;
		}
		if (char === 47) {
			const next = code.charCodeAt(i + 1);
			if (next === 42) {
				const close = code.indexOf("*/", i + 2);
				if (close === -1 || close + 2 > to) return false;
				i = close + 2;
				continue;
			}
			if (next === 47) {
				while (i < to && !isLineBreak(code.charCodeAt(i))) i++;
				// a comment running on past the text hides what follows it
				if (i === to && to < code.length && !isLineBreak(code.charCodeAt(to))) {
					return false;
				}
				continue;
			}
			// a division or a regexp: which one depends on what came before
			return false;
		}
		scan.previous = scan.last;
		scan.last = char;
		const returned = scan.afterReturn;
		scan.afterReturn = false;
		if (scan.atKey && char !== 125) {
			i = scanKey(log, code, to, i, char);
			if (i === -1) return false;
			continue;
		}
		if (char === 34 || char === 39) {
			if (scan.declaring !== 0) return false;
			const j = stringEndAt(code, i, to);
			if (j === -1) return false;
			i = j;
			scan.afterDot = false;
			continue;
		}
		if (isNameStart(char)) {
			i = scanWord(log, code, from, to, place, i);
			if (i === -1) return false;
			continue;
		}
		if (scan.declaring !== 0) return false;
		if (char >= 48 && char <= 57) {
			let j = i + 1;
			while (
				j < to &&
				(isNamePart(code.charCodeAt(j)) || code.charCodeAt(j) === 46)
			) {
				j++;
			}
			i = j;
			scan.afterDot = false;
			continue;
		}
		if (char === 46) {
			if (code.charCodeAt(i + 1) === 46 && code.charCodeAt(i + 2) === 46) {
				i += 3;
				continue;
			}
			scan.afterDot = true;
			i++;
			continue;
		}
		scan.afterDot = false;
		if (char === 123) {
			let close = i + 1;
			while (close < to && isSpace(code.charCodeAt(close))) close++;
			if (close < to && code.charCodeAt(close) === 125) {
				// an empty object or block holds no name and opens no scope
				if (
					scan.open !== undefined &&
					!closeLoop(log, code, scan.open, scan.depth, i, close, false)
				) {
					return false;
				}
				scan.last = 125;
				i = close + 1;
				continue;
			}
			if (scan.open === undefined) scan.open = [];
			const before =
				scan.previous === -1 ? tokenBefore(code, from) : scan.previous;
			if (
				before === 41 ||
				(scan.previous === -1 &&
					(startsStatement(before) || followsBlockWord(code, from)))
			) {
				// an `if (...)` statement's block, a scope where it declares lexically
				scan.open.push(OPEN_BLOCK, i, scan.depth, i, -1, 0);
				scan.depth++;
				i++;
				continue;
			}
			// an object only where an expression starts
			if (!returned && !opensObject(before)) return false;
			scan.open.push(OPEN_OBJECT, i, scan.depth, i, -1, 0);
			scan.depth++;
			scan.atKey = true;
			i++;
			continue;
		}
		if (char === 125) {
			if (!closeBrace(log, code, i)) return false;
			i++;
			continue;
		}
		if (char === 96) {
			// a template without substitutions reads no name
			let j = i + 1;
			while (j < to) {
				const c = code.charCodeAt(j);
				if (c === 96) break;
				if (c === 92) {
					j += 2;
					continue;
				}
				if (c === 36 && code.charCodeAt(j + 1) === 123) return false;
				j++;
			}
			if (j >= to) return false;
			i = j + 1;
			scan.afterDot = false;
			continue;
		}
		// arrows and escapes open what only a parse reads
		if (!isPunctuator(char)) return false;
		if (char === 61 && code.charCodeAt(i + 1) === 62) return false;
		i = scanPunctuator(log, code, from, to, place, i, char);
		if (i === -1) return false;
	}
	// a trailing `.` or declaring keyword changes the name after the text
	if (scan.declaring !== 0 || scan.last === 46 || scan.atKey) return false;
	if (scan.open !== undefined && scan.open.length > 0) {
		// a body or object a later text closes, around the original between
		if (place === TEXT_FOR_NAME) return false;
		for (let top = 0; top < scan.open.length; top += OPEN_SIZE) {
			const kind = scan.open[top];
			if (kind === OPEN_FOR || kind === OPEN_ARROW_EXPRESSION) return false;
			if (
				(kind === OPEN_BLOCK || kind === OPEN_CATCH) &&
				scan.open[top + 5] === 0
			) {
				scan.open[top + 5] = LEXICAL_UNKNOWN;
			}
			scan.open[top + 2] += carriedDepth;
		}
		carried = scan.open;
	}
	carriedDepth += scan.depth;
	openedParens = Math.max(openedParens + scan.parens, 0);
	// kept text closes what text left open first, so counts from here again
	if (scan.floor < 0 || scan.depth !== 0) keptDepth = 0;
	return true;
};

/**
 * @param {string} code the generated code
 * @param {number} at where a string's quote is
 * @param {number} to where the inserted text ends
 * @returns {number} where the string ends, else `-1`
 */
const stringEndAt = (code, at, to) => {
	const quote = code.charCodeAt(at);
	for (let j = at + 1; j < to; j++) {
		const inner = code.charCodeAt(j);
		if (inner === 92) {
			j++;
		} else if (inner === quote) {
			return j + 1;
		} else if (inner === 10 || inner === 13) {
			return -1;
		}
	}
	return -1;
};

/**
 * @param {number} previous the character before a `{`, `-1` at the start
 * @returns {boolean} whether the `{` opens an object, being where an expression starts
 */
const opensObject = (previous) =>
	previous === 40 ||
	previous === 44 ||
	previous === 58 ||
	previous === 91 ||
	previous === 63 ||
	previous === 61;

/**
 * @param {number[] | undefined} open the open brackets, in `OPEN_SIZE` slots
 * @returns {boolean} whether one of them is a function's body
 */
const inFunction = (open) => {
	if (open === undefined) return false;
	for (let top = open.length - OPEN_SIZE; top >= 0; top -= OPEN_SIZE) {
		if (open[top] === OPEN_FUNCTION || open[top] === OPEN_ARROW_BLOCK) {
			return true;
		}
	}
	return false;
};

/**
 * Marks the block a declaration sits directly in as declaring lexically, so
 * it opens a block scope as the parser's does.
 * @param {number[] | undefined} open the open brackets, in `OPEN_SIZE` slots
 * @param {number} depth the depth of the declaration
 * @returns {void}
 */
const markLexical = (open, depth) => {
	if (open === undefined || open.length === 0) return;
	const top = open.length - OPEN_SIZE;
	if (
		(open[top] === OPEN_BLOCK || open[top] === OPEN_CATCH) &&
		open[top + 2] === depth - 1
	) {
		open[top + 5] = 1;
	}
};

/**
 * Reads a parameter list of plain names.
 * @param {string} code the generated code
 * @param {number} at where its `(` should be
 * @param {number} to where the inserted text ends
 * @param {number[]} params receives each parameter's start and end
 * @returns {number} where the list ends after its `)`, else `-1`
 */
const readParams = (code, at, to, params) => {
	let i = at;
	if (code.charCodeAt(i) !== 40) return -1;
	i++;
	while (i < to && isSpace(code.charCodeAt(i))) i++;
	if (code.charCodeAt(i) === 41) return i + 1;
	for (;;) {
		if (!isNameStart(code.charCodeAt(i))) return -1;
		NAME_REST_REGEXP.lastIndex = i + 1;
		NAME_REST_REGEXP.test(code);
		const end = Math.min(NAME_REST_REGEXP.lastIndex, to);
		const name = code.slice(i, end);
		if (isKeyword(name) || isValueWord(name)) return -1;
		params.push(i, end);
		i = end;
		while (i < to && isSpace(code.charCodeAt(i))) i++;
		const char = code.charCodeAt(i);
		if (char === 41) return i + 1;
		if (char !== 44) return -1;
		i++;
		while (i < to && isSpace(code.charCodeAt(i))) i++;
	}
};

/**
 * Declares an arrow's parameters and opens its body: a block, a parenthesized
 * expression or an expression its list or statement ends.
 * @param {ScopeLog} log the log to add to
 * @param {string} code the generated code
 * @param {number[]} open the open brackets, in `OPEN_SIZE` slots
 * @param {number} start where the arrow starts
 * @param {number[]} head what `readArrowHead` read
 * @param {number} depth the depth of the arrow
 * @param {number} conditionals the `?` still waiting for their `:`
 * @param {number} to where the inserted text ends
 * @returns {number} where the body starts, `-1` where only a parse can tell
 */
const openArrow = (log, code, open, start, head, depth, conditionals, to) => {
	const body = head[0];
	for (let k = 1; k < head.length; k += 2) {
		log.declare(
			head[k],
			head[k + 1],
			code.slice(head[k], head[k + 1]),
			true,
			0
		);
	}
	let boundary = -1;
	if (head.length > 1) {
		// the body's node: past a parenthesized body's `(`, as parsed
		boundary = body;
		if (code.charCodeAt(body) === 40) {
			boundary++;
			while (boundary < to && isSpace(code.charCodeAt(boundary))) {
				boundary++;
			}
			const first = code.charCodeAt(boundary);
			// `((...))` or a comment hides where the node starts; an arrow's
			// own `(` starts it
			if (
				first === 47 ||
				(first === 40 && readArrowHead(code, boundary, to) === undefined)
			) {
				return -1;
			}
		}
	}
	const char = code.charCodeAt(body);
	if (char === 123) {
		open.push(OPEN_ARROW_BLOCK, start, depth, start, boundary, 0);
	} else if (char === 40) {
		open.push(OPEN_ARROW, start, depth, start, boundary, 0);
	} else {
		open.push(
			OPEN_ARROW_EXPRESSION,
			start,
			depth,
			start,
			boundary,
			conditionals
		);
	}
	return body;
};

/**
 * Reads a method's head at an object's key: `name(params) {`, or `get` or
 * `set` before the name.
 * @param {string} code the generated code
 * @param {number} at where the key starts
 * @param {number} keyEnd where its first name ends
 * @param {number} to where the inserted text ends
 * @returns {number[] | undefined} the `(`, the body's `{`, then each parameter's start and end; `undefined` for any other key
 */
const readMethodHead = (code, at, keyEnd, to) => {
	let i = keyEnd;
	while (i < to && isSpace(code.charCodeAt(i))) i++;
	const word = code.slice(at, keyEnd);
	if ((word === "get" || word === "set") && isNameStart(code.charCodeAt(i))) {
		NAME_REST_REGEXP.lastIndex = i + 1;
		NAME_REST_REGEXP.test(code);
		i = Math.min(NAME_REST_REGEXP.lastIndex, to);
		while (i < to && isSpace(code.charCodeAt(i))) i++;
	}
	if (code.charCodeAt(i) !== 40) return undefined;
	/** @type {number[]} */
	const params = [];
	let body = readParams(code, i, to, params);
	if (body === -1) return undefined;
	while (body < to && isSpace(code.charCodeAt(body))) body++;
	if (body >= to || code.charCodeAt(body) !== 123) return undefined;
	return [i, body, ...params];
};

/**
 * Reads an arrow's head at a `(` or a name: plain parameters, `=>` and the
 * token its body opens with.
 * @param {string} code the generated code
 * @param {number} at where the `(` or the one parameter is
 * @param {number} to where the inserted text ends
 * @returns {number[] | undefined} where the body opens, then each parameter's start and end; `undefined` for anything else
 */
const readArrowHead = (code, at, to) => {
	/** @type {number[]} */
	const head = [-1];
	let i;
	if (isNameStart(code.charCodeAt(at))) {
		// `name =>`, one parameter without parentheses
		NAME_REST_REGEXP.lastIndex = at + 1;
		NAME_REST_REGEXP.test(code);
		i = Math.min(NAME_REST_REGEXP.lastIndex, to);
		const name = code.slice(at, i);
		if (isKeyword(name) || isValueWord(name)) return undefined;
		head.push(at, i);
	} else {
		i = readParams(code, at, to, head);
	}
	if (i === -1) return undefined;
	while (i < to && isSpace(code.charCodeAt(i))) i++;
	if (code.charCodeAt(i) !== 61 || code.charCodeAt(i + 1) !== 62) {
		return undefined;
	}
	i += 2;
	while (i < to && isSpace(code.charCodeAt(i))) i++;
	const char = code.charCodeAt(i);
	// a body that is no regexp, template or other token a scan cannot end
	if (
		i >= to ||
		(char !== 40 &&
			char !== 123 &&
			char !== 91 &&
			char !== 34 &&
			char !== 39 &&
			char !== 33 &&
			!isNameStart(char) &&
			!(char >= 48 && char <= 57))
	) {
		return undefined;
	}
	head[0] = i;
	return head;
};

/**
 * Reads a function's head after its `function` keyword: an optional `*` and
 * name and plain parameters, up to the `{` of its body or a `(` ending the text.
 * @param {string} code the generated code
 * @param {number} at where its keyword ends
 * @param {number} to where the inserted text ends
 * @returns {number[] | undefined} the name's start and end (`-1` for none), the body's `{`, after the text where the original's body follows it, then each parameter's start and end; `undefined` for any other head
 */
const readFunctionHead = (code, at, to) => {
	let i = at;
	while (i < to && isSpace(code.charCodeAt(i))) i++;
	// a generator's `*`
	if (code.charCodeAt(i) === 42) {
		i++;
		while (i < to && isSpace(code.charCodeAt(i))) i++;
	}
	let nameStart = -1;
	let nameEnd = -1;
	if (isNameStart(code.charCodeAt(i))) {
		NAME_REST_REGEXP.lastIndex = i + 1;
		NAME_REST_REGEXP.test(code);
		nameStart = i;
		nameEnd = Math.min(NAME_REST_REGEXP.lastIndex, to);
		if (isKeyword(code.slice(nameStart, nameEnd))) return undefined;
		i = nameEnd;
		while (i < to && isSpace(code.charCodeAt(i))) i++;
	}
	// the original's parameters may follow the text's `(`
	if (code.charCodeAt(i) === 40 && endBefore(code, to) === i + 1) {
		return [nameStart, nameEnd, to];
	}
	/** @type {number[]} */
	const params = [];
	i = readParams(code, i, to, params);
	if (i === -1) return undefined;
	// the `{` may follow the text, as the original's body does
	while (i < code.length && isSpace(code.charCodeAt(i))) i++;
	if (code.charCodeAt(i) !== 123) return undefined;
	return [nameStart, nameEnd, i, ...params];
};

/** Keywords that make the names after them declarations. */
const DECLARING_WORDS = new Set([
	"let",
	"const",
	"var",
	"using",
	"class",
	"function",
	"async"
]);

/**
 * @param {string} original the original text
 * @param {number} from where removed text starts
 * @param {number} to where it ends
 * @returns {string | undefined} the keyword declaring what follows the removed text, if it ends in one
 */
const endsInDeclaringWord = (original, from, to) => {
	let end = to;
	while (end > from && isSpace(original.charCodeAt(end - 1))) end--;
	let start = end;
	while (start > from && isNamePart(original.charCodeAt(start - 1))) start--;
	if (start === end || end - start > 8) return;
	if (start > 0 && isNamePart(original.charCodeAt(start - 1))) return;
	// a property named so, as `style.class`, declares nothing
	let before = start;
	while (before > 0 && isSpace(original.charCodeAt(before - 1))) before--;
	if (before > 0 && original.charCodeAt(before - 1) === 46) return;
	const word = original.slice(start, end);
	return DECLARING_WORDS.has(word) ? word : undefined;
};

/**
 * @param {string} original the original text
 * @param {number} at where a keyword starts
 * @returns {boolean} whether `for (` comes right before it
 */
const followsForParen = (original, at) => {
	let before = at - 1;
	while (before >= 0 && isSpace(original.charCodeAt(before))) before--;
	if (original.charCodeAt(before) !== 40) return false;
	before--;
	while (before >= 0 && isSpace(original.charCodeAt(before))) before--;
	return (
		before >= 2 &&
		original.startsWith("for", before - 2) &&
		(before < 3 || !isNamePart(original.charCodeAt(before - 3)))
	);
};

/** Keywords whose declarators, without them, are assignments. */
const VARIABLE_WORDS = new Set(["let", "const", "var", "using"]);

/**
 * Finds where a variable declaration of plain names ends, when a `;` ends it,
 * or the `)` of the `for (var` head it sits in.
 * @param {string} original the original text
 * @param {number} from where its declarators start
 * @param {boolean} inHead whether a `for (var` head holds it
 * @returns {number} the end of its `;`, or -1 when no plain scan finds it
 */
const declarationEnd = (original, from, inHead) => {
	let depth = 0;
	// the last character that is not white space, after which a line break
	// may not end the declaration
	let last = -1;
	// a pattern's names log as a parse of the assignment reads them
	let first = from;
	while (first < original.length && isSpace(original.charCodeAt(first))) {
		first++;
	}
	const char = original.charCodeAt(first);
	if (char === 123 || char === 91) return -1;
	for (let i = from; i < original.length; i++) {
		const char = original.charCodeAt(i);
		if (i > from && !isSpace(original.charCodeAt(i - 1))) {
			last = original.charCodeAt(i - 1);
		}
		if (char === 34 || char === 39) {
			const quote = i;
			i = original.indexOf(String.fromCharCode(char), i + 1);
			if (i === -1) return -1;
			// an escape or a line break leaves the string to a parse
			for (let j = quote + 1; j < i; j++) {
				const c = original.charCodeAt(j);
				if (c === 92 || c === 10 || c === 13) return -1;
			}
		} else if (char === 40 || char === 91 || char === 123) {
			depth++;
		} else if (char === 41 || char === 93 || char === 125) {
			if (--depth < 0) return inHead && char === 41 ? i : -1;
		} else if (char === 59 && depth === 0) {
			return i + 1;
		} else if (
			char === 96 ||
			char === 47 ||
			char === 92 ||
			(depth === 0 &&
				(char === 10 || char === 13) &&
				last !== 44 &&
				last !== 61)
		) {
			// a template, a comment or a regular expression, an escape, or a
			// statement a line break may end
			return -1;
		}
	}
	return -1;
};

// comments and a key before a name, as `/* name */ "key": `
const KEY_BEFORE_NAME_REGEXP =
	/^\s*(?:\/\*(?:[^*]|\*(?!\/))*\*\/\s*)*(?:"[^"\\\n]*"|[A-Za-z_$][\w$]*)\s*:\s*$/;

/**
 * @param {Int32Array} data the packed log's data
 * @param {number} shorthandsAt where its shorthands start
 * @param {number} shorthandCount how many it has
 * @param {number} start a name's start
 * @returns {boolean} whether the name is a shorthand property
 */
const isShorthand = (data, shorthandsAt, shorthandCount, start) => {
	for (let i = 0; i < shorthandCount; i++) {
		if (data[shorthandsAt + i] === start) return true;
	}
	return false;
};

/**
 * Whether removed original text is whole statements, so a declaration in it
 * goes with its keyword and text put in its place is read on its own.
 * @param {string} original the original code
 * @param {number} from where the removed text starts
 * @param {number} to where it ends
 * @returns {boolean} whether it starts a statement and ends one
 */
const removesStatements = (original, from, to) => {
	let end = to;
	while (end > from && isSpace(original.charCodeAt(end - 1))) end--;
	const last = end > from ? original.charCodeAt(end - 1) : 0;
	if (last !== 59 && last !== 125) return false;
	let start = from;
	while (start < end && isSpace(original.charCodeAt(start))) start++;
	const before = tokenBefore(original, start);
	if (startsStatement(before) || before === 41) return true;
	return isNamePart(before) && followsBlockWord(original, start);
};

/**
 * @param {string} code the code
 * @param {number} at a position
 * @returns {boolean} whether `else` or `do` comes right before it, past white space, so a statement starts there
 */
const followsBlockWord = (code, at) => {
	let wordStart = at;
	while (wordStart > 0 && isSpace(code.charCodeAt(wordStart - 1))) {
		wordStart--;
	}
	const wordEnd = wordStart;
	while (wordStart > 0 && isNamePart(code.charCodeAt(wordStart - 1))) {
		wordStart--;
	}
	if (wordStart > 0 && code.charCodeAt(wordStart - 1) === 46) return false;
	const word = code.slice(wordStart, wordEnd);
	return word === "else" || word === "do";
};

/**
 * @param {string} text a text
 * @returns {boolean} whether it opens a template and ends before its first `${`, as `` `./dir/ ``
 */
const isTemplateHead = (text) =>
	text.charCodeAt(0) === 96 &&
	!text.includes("`", 1) &&
	!text.includes("$") &&
	!text.includes("{") &&
	!text.includes("\\");

/**
 * @param {string} text a text
 * @returns {boolean} whether it closes a template after its last `}`, as `` .js` ``
 */
const isTemplateTail = (text) =>
	text.indexOf("`") === text.length - 1 &&
	!text.includes("$") &&
	!text.includes("}") &&
	!text.includes("\\");

const MEMBER_CHAIN_REGEXP = /^[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)+$/;
const INDIRECT_CALLEE_REGEXP =
	/^\(0,\s*[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)+\)$/;

/**
 * The node a module reference put in place of a name is, as an import's
 * `a.b` or `(0, a.b)`.
 * @param {string} text the reference
 * @returns {[string, number] | undefined} the node's type and how far inside the text's ends it lies; `undefined` for any other text
 */
const valueNodeOf = (text) => {
	if (isPlainName(text)) return ["Identifier", 0];
	if (MEMBER_CHAIN_REGEXP.test(text)) return ["MemberExpression", 0];
	if (INDIRECT_CALLEE_REGEXP.test(text)) return ["SequenceExpression", 1];
	return undefined;
};

// what `PureExpressionDependency` puts before an unused pure expression
const PURE_WRAPPER_OPEN = "(/* unused pure expression or super */ null && (";

/**
 * Where `null && (value)` starts and ends, for a value an unused pure
 * expression's edits wrap as `(/* unused ... *\/ null && (value))`.
 * @param {EditedLayout} layout the edits
 * @param {number} from where the value starts in the original
 * @param {number} to where it ends
 * @returns {[number, number] | undefined} the logical expression's start and end in the code, else `undefined`
 */
const pureWrapperAt = (layout, from, to) => {
	const { insertedFrom, removedTo, insertedText, insertedTo } = layout;
	const open = layout.firstEditEndingAt(from);
	if (
		open >= removedTo.length ||
		removedTo[open] !== from ||
		insertedFrom[open] !== from ||
		insertedText[open] !== PURE_WRAPPER_OPEN
	) {
		return undefined;
	}
	const close = layout.firstEditFrom(to);
	if (
		close >= insertedFrom.length ||
		insertedFrom[close] !== to ||
		removedTo[close] !== to ||
		!insertedText[close].startsWith("))")
	) {
		return undefined;
	}
	return [
		insertedTo[open] -
			PURE_WRAPPER_OPEN.length +
			PURE_WRAPPER_OPEN.indexOf("null"),
		insertedTo[close] - insertedText[close].length + 1
	];
};

/**
 * Lets original text kept between edits close what earlier text opened: a
 * closer it does not open itself closes one, a regexp or template all.
 * @param {string} original the original code
 * @param {number} from where kept text starts
 * @param {number} to where it ends
 * @returns {void}
 */
const closeKept = (original, from, to) => {
	for (let i = from; i < to && openedParens > 0; i++) {
		const char = original.charCodeAt(i);
		if (char === 34 || char === 39) {
			i = stringEndAt(original, i, to) - 1;
			if (i < 0) openedParens = 0;
		} else if (char === 40 || char === 91 || char === 123) {
			keptDepth++;
		} else if (char === 41 || char === 93 || char === 125) {
			if (keptDepth > 0) keptDepth--;
			else openedParens--;
		} else if (char === 47 && original.charCodeAt(i + 1) === 42) {
			const close = original.indexOf("*/", i + 2);
			if (close === -1 || close + 2 > to) openedParens = 0;
			i = close + 1;
		} else if (char === 47 && original.charCodeAt(i + 1) === 47) {
			while (i < to && !isLineBreak(original.charCodeAt(i))) i++;
		} else if (char === 47 || char === 96) {
			openedParens = 0;
		}
	}
};

/**
 * Logs the names the text of one edit reads and declares.
 * @param {ScopeLog} log the log to add to
 * @param {string} code the generated code
 * @param {EditedLayout} layout the edits
 * @param {Uint8Array} taken how each edit's text was taken over
 * @param {number} edit the edit
 * @param {string} original the original code
 * @returns {boolean} whether every name was logged
 */
const logEdit = (log, code, layout, taken, edit, original) => {
	// original text kept since the last edit may close what earlier text opened
	closeKept(
		original,
		edit > 0 ? layout.removedTo[edit - 1] : 0,
		layout.insertedFrom[edit]
	);
	if (taken[edit] === 1) return true;
	const insertedAt = layout.insertedAt[edit];
	const insertedTo = layout.insertedTo[edit];
	if (insertedAt === insertedTo) return true;
	// a name no event logged, as a key, put in place by a name reads nothing
	if (
		taken[edit] === 0 &&
		isPlainName(layout.insertedText[edit]) &&
		isPlainName(
			original.slice(layout.insertedFrom[edit], layout.removedTo[edit])
		)
	) {
		taken[edit] = 3;
		return true;
	}
	// a template's head or tail put in place of one reads nothing
	const text = layout.insertedText[edit];
	const removed = original.slice(
		layout.insertedFrom[edit],
		layout.removedTo[edit]
	);
	if (
		(isTemplateHead(text) && isTemplateHead(removed)) ||
		(isTemplateTail(text) && isTemplateTail(removed))
	) {
		taken[edit] = 3;
		return true;
	}
	const place = taken[edit] === 2 ? TEXT_FOR_NAME : TEXT_IN_CODE;
	return logInserted(log, code, insertedAt, insertedTo, place);
};

/**
 * Forgets what text scanned for the last mapping left open.
 * @returns {void}
 */
const resetCarried = () => {
	openedParens = 0;
	keptDepth = 0;
	carried = undefined;
	carriedDepth = 0;
};

/**
 * @returns {ScopeLog} the log every mapping fills, emptied
 */
const getSharedLog = () => {
	if (sharedLog === undefined) {
		ScopeLogClass = require("./syntax").parser.ScopeLog;
		sharedLog = new ScopeLogClass();
	}
	sharedLog.reset();
	resetCarried();
	return sharedLog;
};

/**
 * Where the name ends in an edit's text that names an anonymous function's
 * head: `function name() ` or `function* name(`, the rest in the original.
 * @param {string} text the edit's text
 * @returns {number} the name's end in the text, else `-1`
 */
const namedHeadEnd = (text) => {
	let i = 0;
	for (;;) {
		while (i < text.length && isSpace(text.charCodeAt(i))) i++;
		if (text.startsWith("/*", i)) {
			const close = text.indexOf("*/", i + 2);
			if (close === -1) return -1;
			i = close + 2;
			continue;
		}
		break;
	}
	if (!text.startsWith("function", i)) return -1;
	i += 8;
	const nameStart = i;
	while (i < text.length && isSpace(text.charCodeAt(i))) i++;
	// a generator's `*` may stand in place of the space
	if (text.charCodeAt(i) === 42) {
		i++;
		while (i < text.length && isSpace(text.charCodeAt(i))) i++;
	}
	if (i === nameStart || !isNameStart(text.charCodeAt(i))) return -1;
	NAME_REST_REGEXP.lastIndex = i + 1;
	NAME_REST_REGEXP.test(text);
	const nameEnd = Math.min(NAME_REST_REGEXP.lastIndex, text.length);
	// its parameters, or the `(` the original's parameters follow
	return /^\s*\((?:\s*\)\s*)?$/.test(text.slice(nameEnd)) ? nameEnd : -1;
};

/**
 * @param {number[]} undeclared start and end pairs of declarations that lost their keyword
 * @param {Int32Array} data the packed log's data
 * @param {number} scopesAt where its scopes start
 * @param {number} scopeCount how many it has
 * @param {number} start a declared name's start
 * @returns {boolean} whether the name is now assigned, as a declarator of such a declaration outside any function inside it
 */
const assignsAt = (undeclared, data, scopesAt, scopeCount, start) => {
	for (let i = 0; i < undeclared.length; i += 2) {
		const from = undeclared[i];
		if (start < from || start >= undeclared[i + 1]) continue;
		for (let j = 0; j < scopeCount; j++) {
			const at = scopesAt + j * SCOPE_SIZE;
			if (
				data[at + 1] >= from &&
				data[at + 1] <= start &&
				data[at + 3] > start
			) {
				return false;
			}
		}
		return true;
	}
	return false;
};

/**
 * Shorthand properties, by where their name starts, an edit made keys of.
 * @type {Set<number> | undefined}
 */
let keyedStarts;

/**
 * Marks the shorthand properties whose name an inserted `:` makes a key.
 * @param {Int32Array} data the build parse's log, as integers
 * @param {string} original the text the build parsed, which the edits apply to
 * @param {EditedLayout} layout where the edits put the original's text
 * @param {string} code the whole generated code
 * @returns {boolean} whether every name ends where a scan can tell
 */
const keyShorthands = (data, original, layout, code) => {
	const count = data[0];
	const scopeCount = data[1];
	const shorthandCount = data[2];
	const eventsAt = HEADER_SIZE;
	const scopesAt = eventsAt + count * EVENT_SIZE;
	const shorthandsAt = scopesAt + scopeCount * SCOPE_SIZE;
	const edits = layout.insertedFrom.length;
	if (shorthandCount > 0 && edits > 0) {
		for (let i = 0; i < shorthandCount; i++) {
			const start = data[shorthandsAt + i];
			let end = start;
			while (end < original.length && isNamePart(original.charCodeAt(end))) {
				end++;
			}
			// an escape or a non-ASCII letter ends the scan early
			const next = end < original.length ? original.charCodeAt(end) : 0;
			if (end === start || next === 92 || next >= 128) return false;
			// a `:` put after the name, or the name replaced by `name: value`
			for (
				let edit = layout.firstEditFrom(start);
				edit < edits && layout.insertedFrom[edit] <= end;
				edit++
			) {
				let j = layout.insertedAt[edit];
				const insertedTo = layout.insertedTo[edit];
				if (layout.insertedFrom[edit] === start) {
					if (
						layout.removedTo[edit] !== end ||
						!code.startsWith(original.slice(start, end), j)
					) {
						continue;
					}
					j += end - start;
				} else if (layout.insertedFrom[edit] !== end) {
					continue;
				}
				while (j < insertedTo && isSpace(code.charCodeAt(j))) j++;
				if (j === insertedTo || code.charCodeAt(j) !== 58) continue;
				if (keyedStarts === undefined) keyedStarts = new Set();
				keyedStarts.add(start);
				// the scan reads on from after the `:`
				layout.insertedAt[edit] = j + 1;
			}
		}
	}
	return true;
};

/**
 * Logs the events of an edited original, and each edit's text once the
 * events reach it, keeping the log in source order.
 * @param {ScopeLog} log the log to add to
 * @param {PackedScopeLog} packed the build parse's log
 * @param {Int32Array} data its integers
 * @param {string} original the text the build parsed, which the edits apply to
 * @param {EditedLayout} layout where the edits put the original's text
 * @param {Uint8Array} taken how each edit's text is taken, as `logEdited` marks it
 * @param {string} code the whole generated code
 * @param {number[] | undefined} undeclared where text lost its declaring keyword, as `from, to` pairs
 * @returns {number} how many edits it logged, `-1` where only a parse can tell
 */
const logEditedEvents = (
	log,
	packed,
	data,
	original,
	layout,
	taken,
	code,
	undeclared
) => {
	const count = data[0];
	const scopeCount = data[1];
	const shorthandCount = data[2];
	const eventsAt = HEADER_SIZE;
	const scopesAt = eventsAt + count * EVENT_SIZE;
	const shorthandsAt = scopesAt + scopeCount * SCOPE_SIZE;
	const edits = layout.insertedFrom.length;
	/** @type {Map<number, string> | undefined} */
	let spelled;
	if (packed.names !== undefined) {
		spelled = new Map();
		for (let i = 0; i < packed.names.length; i += 2) {
			spelled.set(
				/** @type {number} */ (packed.names[i]),
				/** @type {string} */ (packed.names[i + 1])
			);
		}
	}
	// each edit's text is logged once the events reach it, keeping the log in
	// source order, which the analysis's sort reads in linear time
	let flushed = 0;
	for (let i = 0; i < count; i++) {
		const at = eventsAt + i * EVENT_SIZE;
		const info = data[at];
		const start = data[at + 1];
		const end = data[at + 2];
		// text inserted right at the name comes before it
		while (
			flushed < edits &&
			(layout.insertedFrom[flushed] < start ||
				(layout.insertedFrom[flushed] === start &&
					layout.removedTo[flushed] === start))
		) {
			if (!logEdit(log, code, layout, taken, flushed++, original)) return -1;
		}
		if (keyedStarts !== undefined && keyedStarts.has(start)) {
			// a pattern's shorthand binds its name: as `key: value` it binds the value
			if (/** @type {typeof ScopeLog} */ (ScopeLogClass).declares(info)) {
				return -1;
			}
			continue;
		}
		const assigned =
			undeclared !== undefined &&
			/** @type {typeof ScopeLog} */ (ScopeLogClass).declares(info) &&
			assignsAt(undeclared, data, scopesAt, scopeCount, start);
		const span = layout.spanOf(start);
		if (span !== -1 && end <= layout.keptTo[span]) {
			const name =
				spelled !== undefined && spelled.has(i)
					? /** @type {string} */ (spelled.get(i))
					: original.slice(start, end);
			const mapped = layout.at(start, span);
			if (assigned) {
				log.read(mapped, mapped + end - start, name);
				continue;
			}
			log.add(
				info & 7,
				mapped,
				mapped + end - start,
				name,
				(info >> 3) & 3,
				info >> 5
			);
			continue;
		}
		// an edit replacing exactly the name with another renames it
		let renamed = false;
		for (
			let edit = layout.firstEditFrom(start);
			edit < edits && layout.insertedFrom[edit] === start;
			edit++
		) {
			const text = layout.insertedText[edit];
			if (layout.removedTo[edit] !== end) continue;
			// an event logged out of order finds its edit's text logged already,
			// as a read, which is what an assigned name is
			if (edit < flushed) {
				if (assigned && isPlainName(text)) {
					renamed = true;
					break;
				}
				continue;
			}
			if (!isPlainName(text)) {
				const name = original.slice(start, end);
				// a shorthand given a key, `/* name */ "key": name`, names the same
				if (
					!assigned &&
					text.endsWith(name) &&
					KEY_BEFORE_NAME_REGEXP.test(
						text.slice(0, text.length - name.length)
					) &&
					isShorthand(data, shorthandsAt, shorthandCount, start)
				) {
					const mapped = layout.insertedAt[edit] + text.length - name.length;
					log.add(
						info & 7,
						mapped,
						mapped + name.length,
						name,
						(info >> 3) & 3,
						info >> 5
					);
					if (keyedStarts === undefined) keyedStarts = new Set();
					keyedStarts.add(start);
					taken[edit] = 1;
					renamed = true;
					break;
				}
				taken[edit] = 2;
				continue;
			}
			const mapped = layout.insertedAt[edit];
			if (assigned) {
				log.read(mapped, mapped + text.length, text);
			} else {
				log.add(
					info & 7,
					mapped,
					mapped + text.length,
					text,
					(info >> 3) & 3,
					info >> 5
				);
			}
			taken[edit] = 1;
			renamed = true;
			break;
		}
		if (renamed) continue;
		// an edit cutting through the name leaves what it now is to a parse
		if (assigned || layout.keepsAny(start, end)) return -1;
		// text put in place of a declaration may declare the name again
		if (/** @type {typeof ScopeLog} */ (ScopeLogClass).declares(info)) {
			const edit = layout.firstEditEndingAt(start + 1);
			if (
				edit < edits &&
				layout.insertedText[edit].length > 0 &&
				!removesStatements(
					original,
					layout.insertedFrom[edit],
					layout.removedTo[edit]
				)
			) {
				return -1;
			}
		}
	}
	return flushed;
};

/**
 * Logs the scopes of an edited original.
 * @param {ScopeLog} log the log to add to
 * @param {PackedScopeLog} packed the build parse's log
 * @param {Int32Array} data its integers
 * @param {string} original the text the build parsed, which the edits apply to
 * @param {EditedLayout} layout where the edits put the original's text
 * @param {Uint8Array} taken how each edit's text is taken, as `logEdited` marks it
 * @param {string} code the whole generated code
 * @returns {number} how many function heads the edits name, `-1` where only a parse can tell
 */
const logEditedScopes = (log, packed, data, original, layout, taken, code) => {
	const count = data[0];
	const scopeCount = data[1];
	const eventsAt = HEADER_SIZE;
	const scopesAt = eventsAt + count * EVENT_SIZE;
	const edits = layout.insertedFrom.length;
	let matchedHeads = 0;
	for (let i = 0; i < scopeCount; i++) {
		const at = scopesAt + i * SCOPE_SIZE;
		const blockStart = data[at + 1];
		const from = data[at + 2];
		const to = data[at + 3];
		if (from < to && !layout.keepsAny(from, to)) {
			// a value that was a name alone, as a field's, is the node of the
			// reference put in its place
			const edit = layout.firstEditFrom(from);
			const kind = packed.kinds[data[at]];
			if (
				from === blockStart &&
				edit < edits &&
				taken[edit] === 2 &&
				layout.insertedFrom[edit] === from &&
				layout.removedTo[edit] === to &&
				kind.endsWith(" Identifier")
			) {
				const text = layout.insertedText[edit];
				const value = valueNodeOf(text);
				if (value === undefined) return -1;
				const start = layout.insertedTo[edit] - text.length + value[1];
				log.scope(
					kind.slice(0, kind.indexOf(" ")),
					value[0],
					start,
					start,
					layout.insertedTo[edit] - value[1],
					data[at + 4],
					-1
				);
				continue;
			}
			// removed with its text, unless text put in its place opens it again
			for (
				let edit = Math.min(
					layout.firstEditFrom(from),
					layout.firstEditEndingAt(from + 1)
				);
				edit < edits && layout.insertedFrom[edit] < to;
				edit++
			) {
				if (
					layout.insertedText[edit].length > 0 &&
					(layout.insertedFrom[edit] > blockStart ||
						layout.removedTo[edit] < to ||
						!removesStatements(
							original,
							layout.insertedFrom[edit],
							layout.removedTo[edit]
						))
				) {
					return -1;
				}
			}
			continue;
		}
		let mappedFrom = layout.startAt(from);
		const mappedTo = from < to ? layout.endAt(to, from) : mappedFrom;
		if (from === blockStart && layout.spanOf(from) === -1) {
			// an anonymous function named by the edit's head scopes after the name
			const edit = layout.firstEditFrom(from);
			const text = layout.insertedText[edit];
			const nameEnd =
				packed.kinds[data[at]].startsWith("function ") &&
				layout.insertedFrom[edit] === from
					? namedHeadEnd(text)
					: -1;
			if (nameEnd !== -1) {
				mappedFrom = layout.insertedTo[edit] - text.length + nameEnd;
				matchedHeads++;
			}
		}
		const mappedBlock = layout.startAt(blockStart);
		if (mappedFrom === -1 || mappedTo === -1 || mappedBlock === -1) {
			return -1;
		}
		let kind = packed.kinds[data[at]];
		// the scope's kind names its node's type: a name replaced by other
		// text there changes it, unless a reference starts the same node
		if (layout.spanOf(blockStart) === -1) {
			const edit = layout.firstEditFrom(blockStart);
			if (
				taken[edit] === 2 &&
				(layout.removedTo[edit] >= to ||
					valueNodeOf(layout.insertedText[edit]) === undefined)
			) {
				return -1;
			}
		}
		// text leaving an expression open right before the scope's node makes a
		// declaration an expression, or wraps the expression the scope opens on
		const opens = opensExpression(layout, taken, blockStart, code);
		if (
			opens === OPENS_EXPRESSION ||
			(from !== blockStart &&
				opensExpression(layout, taken, from, code) !== OPENS_NOTHING)
		) {
			return -1;
		}
		// a field's initializer scope is named for its value, which the text wraps
		if (
			opens === OPENS_OPERAND &&
			// a function's scopes, its name's too, open on the function itself
			!kind.startsWith("function") &&
			!kind.startsWith("class ")
		) {
			const wrapped = pureWrapperAt(layout, blockStart, to);
			if (from !== blockStart || wrapped === undefined) return -1;
			log.scope(
				kind.slice(0, kind.indexOf(" ")),
				"LogicalExpression",
				wrapped[0],
				wrapped[0],
				wrapped[1],
				data[at + 4],
				-1
			);
			continue;
		}
		if (opens === OPENS_OPERAND && !kind.endsWith("Expression")) {
			// an anonymous declaration made an operand is the same expression
			const expression = ANONYMOUS_DECLARATION_REGEXP.test(
				original.slice(blockStart, blockStart + 32)
			)
				? EXPRESSION_OF_DECLARATION.get(kind)
				: undefined;
			if (expression === undefined) return -1;
			kind = expression;
		}
		const paramBoundary = data[at + 5];
		let mappedBoundary = -1;
		if (paramBoundary !== -1) {
			mappedBoundary = layout.startAt(paramBoundary);
			if (mappedBoundary === -1) return -1;
		}
		const space = kind.indexOf(" ");
		log.scope(
			kind.slice(0, space),
			kind.slice(space + 1),
			mappedBlock,
			mappedFrom,
			mappedTo,
			data[at + 4],
			mappedBoundary
		);
	}
	return matchedHeads;
};

/**
 * Logs the shorthand properties of an edited original.
 * @param {ScopeLog} log the log to add to
 * @param {Int32Array} data the build parse's log, as integers
 * @param {string} original the text the build parsed, which the edits apply to
 * @param {EditedLayout} layout where the edits put the original's text
 * @param {Uint8Array} taken how each edit's text is taken, as `logEdited` marks it
 * @returns {boolean} whether each one is certain
 */
const logEditedShorthands = (log, data, original, layout, taken) => {
	const count = data[0];
	const scopeCount = data[1];
	const shorthandCount = data[2];
	const eventsAt = HEADER_SIZE;
	const scopesAt = eventsAt + count * EVENT_SIZE;
	const shorthandsAt = scopesAt + scopeCount * SCOPE_SIZE;
	const edits = layout.insertedFrom.length;
	for (let i = 0; i < shorthandCount; i++) {
		const start = data[shorthandsAt + i];
		if (keyedStarts !== undefined && keyedStarts.has(start)) continue;
		const span = layout.spanOf(start);
		if (span !== -1) {
			log.shorthand(layout.at(start, span));
			continue;
		}
		// a renamed shorthand is a shorthand of the new name
		let renamed = false;
		for (
			let edit = layout.firstEditFrom(start);
			edit < edits && layout.insertedFrom[edit] === start;
			edit++
		) {
			if (taken[edit] === 1) {
				log.shorthand(layout.insertedAt[edit]);
				renamed = true;
				break;
			}
		}
		if (renamed) continue;
		// other text in its place may be a shorthand again, unless whole
		// statements went with it
		const edit = layout.firstEditEndingAt(start + 1);
		if (
			edit < edits &&
			layout.insertedText[edit].length > 0 &&
			mayBeShorthand(layout.insertedText[edit]) &&
			!removesStatements(
				original,
				layout.insertedFrom[edit],
				layout.removedTo[edit]
			)
		) {
			return false;
		}
	}
	return true;
};

/**
 * Logs the scopes of an edited original that starts at `codeStart` in the
 * generated code, from the log its build parse kept.
 * @param {ScopeLog} log the log to add to
 * @param {PackedScopeLog} packed the build parse's log
 * @param {string} original the text the build parsed, which the edits apply to
 * @param {SourceReplacement[]} replacements the edits, sorted
 * @param {number} codeStart where the edited original starts in the generated code
 * @param {string} code the whole generated code
 * @returns {number} where the edited original ends in the code, `-1` where the edits leave something only a parse can tell
 */
const logEdited = (log, packed, original, replacements, codeStart, code) => {
	headsWithoutBody = 0;
	const layout = new EditedLayout(original, replacements, codeStart);
	if (layout.end > code.length) return -1;
	// where `let x = 1;` lost its keyword: `x = 1;` assigns what it declared
	/** @type {number[] | undefined} */
	let undeclared;
	for (let edit = 0; edit < layout.insertedFrom.length; edit++) {
		const word = endsInDeclaringWord(
			original,
			layout.insertedFrom[edit],
			layout.removedTo[edit]
		);
		if (word === undefined) continue;
		const from = layout.removedTo[edit];
		const to =
			VARIABLE_WORDS.has(word) && layout.insertedText[edit].length === 0
				? declarationEnd(
						original,
						from,
						word === "var" &&
							followsForParen(original, layout.insertedFrom[edit])
					)
				: -1;
		if (to === -1) return -1;
		if (undeclared === undefined) undeclared = [];
		undeclared.push(from, to);
	}
	const data = integersOf(packed);
	const edits = layout.insertedFrom.length;
	// 1: an event took the edit's text over, so no scan logs it again;
	// 2: the edit replaces exactly a logged name, so its text is no property;
	// 3: it puts a name in place of a name no event logged, or a template's head
	const taken = new Uint8Array(edits);
	keyedStarts = undefined;
	if (
		data[2] > 0 &&
		edits > 0 &&
		!keyShorthands(data, original, layout, code)
	) {
		return -1;
	}
	let flushed = logEditedEvents(
		log,
		packed,
		data,
		original,
		layout,
		taken,
		code,
		undeclared
	);
	if (flushed === -1) return -1;
	const matchedHeads = logEditedScopes(
		log,
		packed,
		data,
		original,
		layout,
		taken,
		code
	);
	if (matchedHeads === -1) return -1;
	if (!logEditedShorthands(log, data, original, layout, taken)) return -1;
	while (flushed < edits) {
		if (!logEdit(log, code, layout, taken, flushed++, original)) return -1;
	}
	// each head read without its body names a function the original holds
	if (matchedHeads !== headsWithoutBody) return -1;
	return layout.end;
};

/**
 * The scope log of a module's generated code, made from the log its build
 * parse kept and the edits code generation made, without parsing it again.
 * @param {PackedScopeLog} packed the build parse's log
 * @param {string} original the text the build parsed, which the edits apply to
 * @param {SourceReplacement[]} replacements the edits, sorted
 * @param {string} prefix the generated text before the edited original
 * @param {string} code the whole generated code
 * @returns {ScopeLog | undefined} the log, which the next call refills, or `undefined` where the edits leave something only a parse can tell
 */
const scopeLogOfEdited = (packed, original, replacements, prefix, code) => {
	if (!code.startsWith(prefix)) return undefined;
	const log = getSharedLog();
	if (
		prefix.length > 0 &&
		!logInserted(log, code, 0, prefix.length, TEXT_AROUND)
	) {
		return undefined;
	}
	const end = logEdited(
		log,
		packed,
		original,
		replacements,
		prefix.length,
		code
	);
	if (end === -1) return undefined;
	if (
		end < code.length &&
		!logInserted(log, code, end, code.length, TEXT_AROUND)
	) {
		return undefined;
	}
	// a bracket text opened that no later text closed
	return carried === undefined ? log : undefined;
};

/**
 * @param {Source} source a source
 * @param {Source} parsed the source the build parsed
 * @returns {boolean} whether the source only blanks parts of the parsed one with white space, as the TypeScript support does, keeping every offset
 */
const blanks = (source, parsed) => {
	if (!(source instanceof ReplaceSource) || source.original() !== parsed) {
		return false;
	}
	for (const { start, end, content } of source.getReplacements()) {
		if (
			content.length !== Math.floor(end) + 1 - Math.floor(start) ||
			content.trim() !== ""
		) {
			return false;
		}
	}
	return true;
};

/**
 * The scope log of a module's generated source, made from the log its build
 * parse kept: the source has to be its edits of the parsed text, with text
 * only before and after them, at any depth of wrapping.
 * @param {PackedScopeLog} packed the build parse's log
 * @param {Source} source the generated source
 * @param {string} code its code
 * @param {Source} parsed the source the build parsed, which the edits have to apply to
 * @returns {ScopeLog | undefined} the log, which the next call refills, or `undefined` where only a parse can tell
 */
const scopeLogOfSource = (packed, source, code, parsed) => {
	/** @type {Source} */
	let edited = source;
	let prefix = "";
	// render hooks wrap the edits in more text, level by level
	for (;;) {
		if (edited instanceof CachedSource) {
			edited = edited.original();
			continue;
		}
		if (!(edited instanceof ConcatSource)) break;
		/** @type {Source | undefined} */
		let found;
		for (const child of edited.getChildren()) {
			const inner = child instanceof CachedSource ? child.original() : child;
			if (inner instanceof ReplaceSource || inner instanceof ConcatSource) {
				if (found !== undefined) return undefined;
				found = inner;
			} else if (found === undefined) {
				const text = child.source();
				if (typeof text !== "string") return undefined;
				prefix += text;
			}
		}
		if (found === undefined) return undefined;
		edited = found;
	}
	if (!(edited instanceof ReplaceSource)) return undefined;
	// edits of other text, as a render hook's, leave the log stale
	const editedSource = edited.original();
	if (editedSource !== parsed && !blanks(editedSource, parsed)) {
		return undefined;
	}
	const original = editedSource.source();
	if (typeof original !== "string") return undefined;
	return scopeLogOfEdited(
		packed,
		original,
		edited.getReplacements(),
		prefix,
		code
	);
};

/**
 * The scope log of generated code no parse logged, as a generator writes it,
 * read by the scan inserted text gets.
 * @param {string} code the generated code
 * @returns {ScopeLog | undefined} the log, which the next call refills, or `undefined` where only a parse can tell
 */
const scopeLogOfText = (code) => {
	const log = getSharedLog();
	return logInserted(log, code, 0, code.length, TEXT_AROUND) &&
		carried === undefined
		? log
		: undefined;
};

/** @type {WeakMap<ReplaceSource, [PackedScopeLog, Source] | null>} */
const editedParts = new WeakMap();

/**
 * Marks a source as edits of a module's generated code, so a source made of
 * parts maps that module's log for it rather than scanning it.
 * @param {ReplaceSource} source the edits, whose original is the module's generated source
 * @param {PackedScopeLog | undefined} packed the log the module's build parse kept, `undefined` for none
 * @param {Source | null} parsed the source the module's build parsed
 * @returns {void}
 */
const markEditedPart = (source, packed, parsed) => {
	editedParts.set(
		source,
		packed === undefined || parsed === null ? null : [packed, parsed]
	);
};

/** @type {ScopeLog | undefined} */
let partsLog;
// where the text not yet scanned starts, while `logParts` walks a source
let textFrom = 0;

/**
 * Logs a part of generated code: a marked part is mapped, other text is
 * left for one scan with the text around it.
 * @param {ScopeLog} log the log to add to
 * @param {Source} source the part
 * @param {string} code the whole generated code
 * @param {number} at where the part starts in it
 * @returns {number} where it ends, `-1` where only a parse can tell
 */
const logParts = (log, source, code, at) => {
	if (source instanceof CachedSource) {
		return logParts(log, source.original(), code, at);
	}
	if (source instanceof ConcatSource) {
		let end = at;
		for (const child of source.getChildren()) {
			end = logParts(log, child, code, end);
			if (end === -1) return -1;
		}
		return end;
	}
	const part =
		source instanceof ReplaceSource ? editedParts.get(source) : undefined;
	if (part === undefined) {
		const text = source.source();
		if (typeof text !== "string" || at + text.length > code.length) return -1;
		return at + text.length;
	}
	const inner = /** @type {ReplaceSource} */ (source).original();
	const innerCode = inner.source();
	if (typeof innerCode !== "string") return -1;
	const innerLog =
		part === null
			? scopeLogOfText(innerCode)
			: scopeLogOfSource(part[0], inner, innerCode, part[1]);
	if (innerLog === undefined) return -1;
	if (textFrom < at && !logInserted(log, code, textFrom, at, TEXT_AROUND)) {
		return -1;
	}
	const end = logEdited(
		log,
		packScopeLog(innerLog),
		innerCode,
		/** @type {ReplaceSource} */ (source).getReplacements(),
		at,
		code
	);
	textFrom = end;
	return end;
};

/**
 * The scope log of generated code made of parts: each part `markEditedPart`
 * marked is mapped from its module's log, the text between them is scanned.
 * @param {Source} source the generated source
 * @param {string} code its code
 * @returns {ScopeLog | undefined} the log, which the next call refills, or `undefined` where only a parse can tell
 */
const scopeLogOfParts = (source, code) => {
	if (partsLog === undefined) {
		getSharedLog();
		partsLog = new /** @type {typeof ScopeLog} */ (ScopeLogClass)();
	}
	const log = partsLog;
	log.reset();
	resetCarried();
	textFrom = 0;
	if (logParts(log, source, code, 0) !== code.length) return undefined;
	if (
		textFrom < code.length &&
		!logInserted(log, code, textFrom, code.length, TEXT_AROUND)
	) {
		return undefined;
	}
	return carried === undefined ? log : undefined;
};

module.exports.markEditedPart = markEditedPart;
module.exports.packScopeLog = packScopeLog;
module.exports.scopeLogOfEdited = scopeLogOfEdited;
module.exports.scopeLogOfParts = scopeLogOfParts;
module.exports.scopeLogOfSource = scopeLogOfSource;
module.exports.scopeLogOfText = scopeLogOfText;
