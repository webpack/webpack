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
const makeSerializable = require("../util/makeSerializable");
const memoize = require("../util/memoize");
const {
	generatedNamesOf,
	insertedTextsOf,
	prefixTextsOf
} = require("./insertedNames");

/** @import { Source } from "webpack-sources" */
/** @import { ScopeLog, SyntaxTree } from "./syntax-parser.js" */
/** @import { InitLayout } from "../optimize/ConcatenatedModule.js" */
/** @import { Scope } from "./ScopeAnalyzer.js" */
/** @import { InsertedName, InsertedTexts, PrefixTexts } from "./insertedNames.js" */
/** @import { ObjectDeserializerContext as GenericObjectDeserializerContext, ObjectSerializerContext as GenericObjectSerializerContext } from "../serialization/ObjectMiddleware.js" */
/** @typedef {GenericObjectDeserializerContext<[Buffer, string[], (number | string)[] | undefined, number[] | undefined]>} ObjectDeserializerContext */
/** @typedef {GenericObjectSerializerContext<[Buffer, string[], (number | string)[] | undefined, number[] | undefined]>} ObjectSerializerContext */

const getSyntaxParser = memoize(() => require("./syntax").parser);

/**
 * The scope log a module's build parse wrote, packed to keep on the module, so
 * concatenation reads its generated code's scopes without parsing it again.
 */
class PackedScopeLog {
	/**
	 * @param {string=} data one byte per character: zigzag integers in 7-bit groups: the event, scope and shorthand counts, each event's info, start and end, each scope's kind, block start, from, to, flags and parameter boundary, then each shorthand's start, positions as deltas
	 * @param {string[]=} kinds each scope kind: its type and the type of the node opening it, joined by a space
	 * @param {(number | string)[]=} names event index and name pairs for the names their source text spells otherwise, as an escape does
	 */
	constructor(data, kinds, names) {
		/** @type {string} */
		this.data = /** @type {string} */ (data);
		/** @type {string[]} */
		this.kinds = /** @type {string[]} */ (kinds);
		/** @type {(number | string)[] | undefined} */
		this.names = names;
		/** @type {number[] | undefined} each statement an init function moves: its start, end and `STATEMENT_*` kind, where the build logged them */
		this.statements = undefined;
	}

	/**
	 * Writes the data as a buffer: the cache reads a big string slowly.
	 * @param {ObjectSerializerContext} context context
	 */
	serialize(context) {
		context
			.write(Buffer.from(this.data, "latin1"))
			.write(this.kinds)
			.write(this.names)
			.write(this.statements);
	}

	/**
	 * Restores the data as a string, which costs no native allocation.
	 * @param {ObjectDeserializerContext} context context
	 */
	deserialize(context) {
		this.data = context.read().toString("latin1");
		const c1 = context.rest;
		this.kinds = c1.read();
		const c2 = c1.rest;
		this.names = c2.read();
		this.statements = c2.rest.read();
	}
}

makeSerializable(PackedScopeLog, "webpack/lib/javascript/PackedScopeLog");

/**
 * Where the texts of logged init fragments sit in the text before the edited
 * original, sorted, and the declarations each holds.
 * @typedef {object} PrefixDeclarations
 * @property {number[]} starts where each text starts
 * @property {number[]} ends where it ends
 * @property {InsertedName[][]} names the declarations it holds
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

// a function expression's own name, as `ScopeLog` kinds and binds number it
const SCOPE_DECLARE = 3;

const BINDS_HERE = 1;

// What a statement an init function moves is, in the low two bits of its kind.
const STATEMENT_FUNCTION = 1;
const STATEMENT_CLASS = 2;
const STATEMENT_DECLARATION = 3;
// a `var` of a loop head, which loses its keyword
const STATEMENT_HEAD = 4;
// a declaration losing only its keyword: a plain first name, then a last
// initializer or a `;`, so no token after it joins the assignment left
const STATEMENT_BARE = 8;
// a declaration ending with its own `;`
const STATEMENT_SEMICOLON = 16;
// a declaration an edit put in, which no build walk placed
const STATEMENT_GENERATED = 32;
// where its keyword's length starts in its kind
const STATEMENT_KEYWORD_SHIFT = 6;

/** Words that name nothing, which the parser's keyword table leaves out. */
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

const LONGEST_VALUE_WORD = Math.max(
	...Array.from(VALUE_WORDS, (word) => word.length)
);

/** Words that are keywords only in some places, which only a parse tells. */
const CONTEXTUAL_WORDS = new Set([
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
]);

/** @type {Set<string> | undefined} */
let keywords;

let longestKeyword = 0;

/**
 * The one log every mapping refills: reused, its arrays grow once.
 * @type {ScopeLog | undefined}
 */
let sharedLog;

// function heads logged without their bodies, which the original holds
let headsWithoutBody = 0;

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
		for (const keyword of keywords) {
			if (keyword.length > longestKeyword) longestKeyword = keyword.length;
		}
	}
	// module references are long names, cheaper to measure than to hash
	return word.length <= longestKeyword && keywords.has(word);
};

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
 * @param {number} code a character code
 * @returns {boolean} whether it is white space a scan steps over
 */
const isSpace = (code) =>
	code === 32 || code === 9 || code === 10 || code === 13;

const PLAIN_NAME_REGEXP = /^[A-Za-z_$][\w$]*$/;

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
		// a module opens few kinds of scope, so a linear search beats a map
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
	return new PackedScopeLog(bytes.toString("latin1", 0, at), kinds, spelled);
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
/**
 * Finds the names logged for one replacement; generators mostly log in
 * source order, so the search starts after the last match.
 * @param {InsertedTexts} inserted the texts generators logged
 * @param {Uint8Array} used which logged texts a replacement already matched
 * @param {number} from where the search starts
 * @param {number} start where the replacement starts, floored
 * @param {string} content its text
 * @returns {number} the logged text's index, `-1` where none matches
 */
const loggedTextOf = (inserted, used, from, start, content) => {
	const { starts, texts } = inserted;
	const count = starts.length;
	for (let step = 0; step < count; step++) {
		const i = (from + step) % count;
		if (used[i] === 0 && starts[i] === start && texts[i] === content) {
			used[i] = 1;
			return i;
		}
	}
	return -1;
};

class EditedLayout {
	/**
	 * @param {string} original the text the edits apply to
	 * @param {SourceReplacement[]} replacements the edits, sorted
	 * @param {number} prefixLength the length of the text before the edited original
	 * @param {InsertedTexts | undefined} inserted the names generators logged for their texts
	 */
	constructor(original, replacements, prefixLength, inserted) {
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
		/** @type {(InsertedName[] | undefined)[]} the names its generator logged for it */
		this.insertedNames = [];
		/** @type {number} the kept span the last lookup found */
		this._lastSpan = 0;
		const used =
			inserted === undefined
				? undefined
				: new Uint8Array(inserted.starts.length);
		let nextLogged = 0;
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
				const logged =
					used === undefined || content.length === 0
						? -1
						: loggedTextOf(
								/** @type {InsertedTexts} */ (inserted),
								used,
								nextLogged,
								start,
								content
							);
				if (logged !== -1) nextLogged = logged + 1;
				this.insertedNames.push(
					logged === -1
						? undefined
						: /** @type {InsertedTexts} */ (inserted).names[logged]
				);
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

// what may put a `//` in a string, a template, a regular expression or a comment
const QUOTE_OR_SLASH_REGEXP = /["'`/]/;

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
	// the last `//` on the line, searched no further back than its start
	let comment = i;
	while (
		comment >= lineStart &&
		(code.charCodeAt(comment) !== 47 || code.charCodeAt(comment + 1) !== 47)
	) {
		comment--;
	}
	if (comment >= lineStart) {
		let first = lineStart;
		while (first < comment && isSpace(code.charCodeAt(first))) first++;
		// a line holding only a comment is stepped over
		if (first === comment) return tokenBefore(code, lineStart);
		// as is one after code holding no quote or `/`, which the `//` could be in
		if (
			QUOTE_OR_SLASH_REGEXP.test(code.slice(first, comment)) ||
			code.slice(comment, i + 1).includes("*/")
		) {
			return -1;
		}
		return tokenBefore(code, comment);
	}
	return code.charCodeAt(i);
};

// the words a regular expression may follow, which no value is
const REGEXP_AFTER_WORDS = new Set([
	"await",
	"case",
	"delete",
	"do",
	"else",
	"in",
	"instanceof",
	"new",
	"of",
	"return",
	"throw",
	"typeof",
	"void",
	"yield"
]);

const SLASH_UNKNOWN = 0;
const SLASH_DIVISION = 1;
const SLASH_REGEXP = 2;

/**
 * What a `/` that opens no comment is: a division after a value, a regular
 * expression after a punctuator or a word that ends none, else unknown.
 * @param {string} code the generated code
 * @param {number} at where the `/` is
 * @param {number} last the last character of the token before, as `tokenBefore` gives it
 * @returns {number} `SLASH_DIVISION`, `SLASH_REGEXP`, or `SLASH_UNKNOWN` where only a parse tells
 */
const slashKind = (code, at, last) => {
	switch (last) {
		case 33: // !
		case 37: // %
		case 38: // &
		case 40: // (
		case 42: // *
		case 43: // +
		case 44: // ,
		case 45: // -
		case 58: // :
		case 59: // ;
		case 60: // <
		case 61: // =
		case 62: // >
		case 63: // ?
		case 91: // [
		case 94: // ^
		case 123: // {
		case 124: // |
		case 126: // ~
			return SLASH_REGEXP;
		case 34: // "
		case 39: // '
		case 41: // )
		case 48: // a number
		case 93: // ]
		case 96: // `
			return SLASH_DIVISION;
		case 97: {
			let end = at;
			while (end > 0 && isSpace(code.charCodeAt(end - 1))) end--;
			let start = end;
			while (start > 0 && isNamePart(code.charCodeAt(start - 1))) start--;
			// a property is a value, whatever its name
			if (start > 0 && code.charCodeAt(start - 1) === 46) {
				return SLASH_DIVISION;
			}
			const word = code.slice(start, end);
			if (REGEXP_AFTER_WORDS.has(word)) return SLASH_REGEXP;
			return isKeyword(word) && !isValueWord(word)
				? SLASH_UNKNOWN
				: SLASH_DIVISION;
		}
		default:
			return SLASH_UNKNOWN;
	}
};

/**
 * Where a regular expression literal ends, past its flags.
 * @param {string} code the generated code
 * @param {number} at where its `/` is
 * @param {number} to where the text ends
 * @returns {number} the position after it, `-1` where the text does not end it
 */
const regExpEndAt = (code, at, to) => {
	let inClass = false;
	for (let i = at + 1; i < to; i++) {
		const char = code.charCodeAt(i);
		if (isLineBreak(char)) return -1;
		if (char === 92) {
			i++;
		} else if (char === 91) {
			inClass = true;
		} else if (char === 93) {
			inClass = false;
		} else if (char === 47 && !inClass) {
			let end = i + 1;
			while (end < to && isNamePart(code.charCodeAt(end))) end++;
			return end;
		}
	}
	return -1;
};

/**
 * Where a part of a template literal ends: at its closing backtick, or at a
 * substitution, whose position comes back as `-2 - position`.
 * @param {string} code the generated code
 * @param {number} at where its opening backtick, or the `}` ending a substitution, is
 * @param {number} to where the text ends
 * @returns {number} the position after the backtick, `-2 -` the position after a `${`, `-1` where the text does not end it
 */
const templateEndAt = (code, at, to) => {
	for (let i = at + 1; i < to; i++) {
		const char = code.charCodeAt(i);
		if (char === 92) {
			i++;
		} else if (char === 96) {
			return i + 1;
		} else if (char === 36 && code.charCodeAt(i + 1) === 123) {
			return -2 - (i + 2);
		}
	}
	return -1;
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
 * @returns {number} the end of its `;`, or -1 where only a parse finds it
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

/** Keywords that bind a name, which only a logged declaration may hold. */
const BINDING_KEYWORDS = new Set([
	"var",
	"let",
	"const",
	"function",
	"class",
	"catch",
	"import"
]);

/**
 * @param {string} code the generated code
 * @param {number} at where to look from
 * @param {number} to where the text ends
 * @returns {number} the next character that is no white space, `0` at the end
 */
const charAfterSpace = (code, at, to) => {
	while (at < to && isSpace(code.charCodeAt(at))) at++;
	return at < to ? code.charCodeAt(at) : 0;
};

/**
 * @param {string} code the generated code
 * @param {number} at where to look from
 * @param {number} to where the text ends
 * @returns {number} the next character outside white space and block comments, `0` at the end
 */
const charAfterComments = (code, at, to) => {
	for (;;) {
		while (at < to && isSpace(code.charCodeAt(at))) at++;
		if (code.charCodeAt(at) !== 47 || code.charCodeAt(at + 1) !== 42) break;
		const close = code.indexOf("*/", at + 2);
		if (close === -1 || close + 2 > to) return 0;
		at = close + 2;
	}
	return at < to ? code.charCodeAt(at) : 0;
};

/**
 * @param {string} code the generated code
 * @param {number} at a position in it
 * @returns {number} where the token before it ends
 */
const endBefore = (code, at) => {
	while (isSpace(code.charCodeAt(at - 1))) at--;
	return at;
};

/**
 * @param {string} code the generated code
 * @param {number} open where a `(` or a `{` is
 * @param {number} to where the text ends
 * @returns {number} where the bracket closing it is, `-2` where the text ends first, `-1` where only a parse finds it
 */
const closeAt = (code, open, to) => {
	const closing = code.charCodeAt(open) === 123 ? 125 : 41;
	let depth = 0;
	for (let i = open; i < to; i++) {
		const char = code.charCodeAt(i);
		if (char === 34 || char === 39) {
			i = stringEndAt(code, i, to) - 1;
			if (i < 0) return -1;
		} else if (char === 40 || char === 91 || char === 123) {
			depth++;
		} else if (char === 41 || char === 93 || char === 125) {
			if (--depth === 0) return char === closing ? i : -1;
		} else if (char === 47 && code.charCodeAt(i + 1) === 42) {
			const end = code.indexOf("*/", i + 2);
			if (end === -1 || end + 2 > to) return -1;
			i = end + 1;
		} else if (char === 47 || char === 96) {
			// a line comment, a regular expression or a template
			return -1;
		}
	}
	return -2;
};

/**
 * @param {string} code the generated code
 * @param {number} at where to look from
 * @param {number} to where the text ends
 * @returns {number} where the next character that is no white space is
 */
const charAfterSpaceAt = (code, at, to) => {
	while (at < to && isSpace(code.charCodeAt(at))) at++;
	return at;
};

/**
 * @param {string} code the generated code
 * @param {number} start where an expression starts
 * @param {number} end where it ends
 * @returns {number} where the expression inside the parentheses wrapping all of it starts, as a parse sets its start
 */
const unwrappedStart = (code, start, end) => {
	while (
		code.charCodeAt(start) === 40 &&
		closeAt(code, start, end) === end - 1
	) {
		start = charAfterSpaceAt(code, start + 1, end);
	}
	return start;
};

/**
 * The brackets the text `logInsertedNames` reads opened, `0` for a body's.
 * @type {number[]}
 */
const OPENED = [];

/**
 * Each arrow whose body `logInsertedNames` reads: its start, the bracket depth
 * it opens at, and its body's start after parameters, else `-1`.
 * @type {number[]}
 */
const ARROWS = [];

/**
 * Logs the scopes of the arrows whose bodies end at a depth, innermost first.
 * @param {ScopeLog} log the log to add to
 * @param {string} code the generated code
 * @param {number} depth the bracket depth, `-1` for every arrow
 * @param {number} end where their bodies end
 * @returns {void}
 */
const closeArrows = (log, code, depth, end) => {
	let count = ARROWS.length;
	while (count !== 0) {
		if (depth !== -1 && ARROWS[count - 2] !== depth) return;
		count -= 3;
		const start = ARROWS[count];
		const body = ARROWS[count + 2];
		ARROWS.length = count;
		log.scope(
			"function",
			"ArrowFunctionExpression",
			start,
			start,
			end,
			1,
			body === -1 ? -1 : unwrappedStart(code, body, end)
		);
	}
};

/**
 * Logs the scope of an arrow whose body is a block.
 * @param {ScopeLog} log the log to add to
 * @param {string} code the generated code
 * @param {number} start where the arrow starts
 * @param {number} body where its `{` is
 * @param {number} to where the text ends
 * @param {boolean} params whether it has parameters
 * @returns {boolean} whether the text closes the block
 */
const logArrowBlock = (log, code, start, body, to, params) => {
	const end = closeAt(code, body, to);
	if (end < 0) return false;
	log.scope(
		"function",
		"ArrowFunctionExpression",
		start,
		start,
		end + 1,
		1,
		params ? body : -1
	);
	return true;
};

/**
 * @param {string} code the generated code
 * @param {number} open where a `(` is
 * @param {number} to where the text ends
 * @returns {number} where the `)` closing a list of plain names is, `-1` for any other list
 */
const paramsEnd = (code, open, to) => {
	let at = charAfterSpaceAt(code, open + 1, to);
	if (at < to && code.charCodeAt(at) === 41) return at;
	for (;;) {
		if (at >= to || !isNameStart(code.charCodeAt(at))) return -1;
		NAME_REST_REGEXP.lastIndex = at + 1;
		NAME_REST_REGEXP.test(code);
		const end = NAME_REST_REGEXP.lastIndex;
		const after = code.charCodeAt(end);
		if (end > to || after === 92 || after >= 128) return -1;
		if (isKeyword(code.slice(at, end))) return -1;
		at = charAfterSpaceAt(code, end, to);
		if (at >= to) return -1;
		const char = code.charCodeAt(at);
		if (char === 41) return at;
		if (char !== 44) return -1;
		at = charAfterSpaceAt(code, at + 1, to);
	}
};

/**
 * Logs the parameters of a list `paramsEnd` accepted.
 * @param {ScopeLog} log the log to add to
 * @param {string} code the generated code
 * @param {number} open where the `(` is
 * @param {number} close where the `)` is
 * @returns {boolean} whether the list holds a parameter
 */
const logParams = (log, code, open, close) => {
	let at = open + 1;
	let any = false;
	while (at < close) {
		const char = code.charCodeAt(at);
		if (isNameStart(char)) {
			NAME_REST_REGEXP.lastIndex = at + 1;
			NAME_REST_REGEXP.test(code);
			const end = NAME_REST_REGEXP.lastIndex;
			log.declare(at, end, code.slice(at, end), true, 0);
			any = true;
			at = end;
		} else {
			at++;
		}
	}
	return any;
};

/**
 * A scope a logged text opens and a later logged text closes: its type, where
 * its block starts, where its names start, its flags and its parameter boundary.
 * @typedef {[string, number, number, number, number]} OpenScope
 */

/**
 * Whether the text being read is one a generator logged, which vouches for the
 * bodies it opens and closes and writes no key outside a bracket it opens, and
 * the function bodies logged texts left open, innermost last.
 * @type {{ reading: boolean, openScopes: OpenScope[] }}
 */
const LOGGED_TEXT = { reading: false, openScopes: [] };

const WORD_REGEXP = /[\w$\\\u0080-\uFFFF]+/g;

/**
 * @param {string} text an edit's text
 * @returns {boolean} whether it holds a name, which numbers and words such as `false` are not
 */
const holdsName = (text) => {
	WORD_REGEXP.lastIndex = 0;
	let match;
	while ((match = WORD_REGEXP.exec(text)) !== null) {
		const word = match[0];
		const first = word.charCodeAt(0);
		if ((first < 48 || first > 57) && !isValueWord(word)) return true;
	}
	return false;
};

const LOOP_HEAD_REGEXP = /\s*\(\s*(?:const|let)\s+[\w$]+\s+(in|of)\b/y;

/**
 * @param {string} code the generated code
 * @param {number} at where a `for` ends
 * @param {number} to where the text ends
 * @returns {string | undefined} the loop's type where its head binds one name of its own, as in `for (const a in b)`
 */
const loopKind = (code, at, to) => {
	LOOP_HEAD_REGEXP.lastIndex = at;
	const match = LOOP_HEAD_REGEXP.exec(code);
	if (match === null || LOOP_HEAD_REGEXP.lastIndex > to) return undefined;
	return match[1] === "in" ? "ForInStatement" : "ForOfStatement";
};

/**
 * Where a statement a logged text writes on one line ends: a generator ends
 * it with the line, before a name that starts the next statement.
 * @param {string} code the generated code
 * @param {number} at a position in it
 * @param {number} to where the text ends
 * @returns {number} where it ends, `-1` where only a parse tells
 */
const lineStatementEnd = (code, at, to) => {
	let depth = 0;
	let i = at;
	while (i < to && !isLineBreak(code.charCodeAt(i))) {
		const char = code.charCodeAt(i);
		if (char === 34 || char === 39) {
			i = stringEndAt(code, i, to);
			if (i === -1) return -1;
			continue;
		}
		// a template, a regular expression or a comment may hold a bracket
		if (char === 96 || char === 47) return -1;
		if (char === 40 || char === 91 || char === 123) depth++;
		else if (char === 41 || char === 93 || char === 125) depth--;
		i++;
	}
	if (depth !== 0 || i === to) return -1;
	let end = i;
	while (isSpace(code.charCodeAt(end - 1))) end--;
	const ending = code.charCodeAt(end - 1);
	if (ending !== 59 && ending !== 41 && ending !== 93 && !isNamePart(ending)) {
		return -1;
	}
	let next = i;
	for (;;) {
		next = charAfterSpaceAt(code, next, to);
		if (!code.startsWith("/*", next)) break;
		const close = code.indexOf("*/", next + 2);
		if (close === -1 || close + 2 > to) return -1;
		next = close + 2;
	}
	if (next === to) return end;
	// only a name that is no operator starts the next statement
	NAME_REST_REGEXP.lastIndex = next;
	NAME_REST_REGEXP.test(code);
	const word = code.slice(next, NAME_REST_REGEXP.lastIndex);
	return isNameStart(code.charCodeAt(next)) &&
		word !== "in" &&
		word !== "instanceof"
		? end
		: -1;
};

/**
 * Logs the function a logged text left open, closed by the `}` at a position,
 * and the scope of its name, which closes with it.
 * @param {ScopeLog} log the log to add to
 * @param {number} at where the `}` is
 * @returns {void}
 */
const closeOpenBody = (log, at) => {
	const scopes = LOGGED_TEXT.openScopes;
	const body = /** @type {OpenScope} */ (scopes.pop());
	log.scope(
		body[0],
		"FunctionExpression",
		body[1],
		body[2],
		at + 1,
		body[3],
		body[4]
	);
	const name = scopes[scopes.length - 1];
	if (
		name !== undefined &&
		name[0] === "function-expression-name" &&
		name[1] === body[1]
	) {
		scopes.pop();
		log.scope(
			name[0],
			"FunctionExpression",
			name[1],
			name[2],
			at + 1,
			name[3],
			name[4]
		);
	}
};

/**
 * Logs a function expression `function name(a) { ... }` the text holds: its
 * name binds in a scope of its own around the function's, as a parse logs it.
 * @param {ScopeLog} log the log to add to
 * @param {string} code the generated code
 * @param {number} start where the function starts
 * @param {number} at where its name starts
 * @param {number} to where the text ends
 * @returns {number} where its body opens, `-1` for a head only a parse reads
 */
const namedFunctionBody = (log, code, start, at, to) => {
	NAME_REST_REGEXP.lastIndex = at + 1;
	NAME_REST_REGEXP.test(code);
	const nameEnd = NAME_REST_REGEXP.lastIndex;
	const name = code.slice(at, nameEnd);
	if (nameEnd >= to || code.charCodeAt(nameEnd) === 92 || isKeyword(name)) {
		return -1;
	}
	log.add(SCOPE_DECLARE, at, nameEnd, name, BINDS_HERE, 0);
	const body = functionBody(log, code, nameEnd, to, start, nameEnd);
	if (body === -1) return -1;
	const end = closeAt(code, body, to);
	if (end === -2) {
		// closed with its function, the scope inside it closing first
		const inner = /** @type {OpenScope} */ (LOGGED_TEXT.openScopes.pop());
		LOGGED_TEXT.openScopes.push(
			["function-expression-name", start, start, 0, -1],
			inner
		);
	} else {
		log.scope(
			"function-expression-name",
			"FunctionExpression",
			start,
			start,
			end + 1,
			0,
			-1
		);
	}
	return body;
};

/**
 * Logs a `const`, `let` or `var` the text writes in a function body it opens
 * itself, so the name binds nowhere outside the text: one plain name, set or not.
 * @param {ScopeLog} log the log to add to
 * @param {string} code the generated code
 * @param {number} start where the keyword starts
 * @param {number} at where the keyword ends
 * @param {number} to where the text ends
 * @param {string} keyword the keyword
 * @returns {number} where the name ends, `-1` for a declaration only a parse reads
 */
const logBodyDeclaration = (log, code, start, at, to, keyword) => {
	const nameStart = charAfterSpaceAt(code, at, to);
	if (nameStart >= to || !isNameStart(code.charCodeAt(nameStart))) return -1;
	NAME_REST_REGEXP.lastIndex = nameStart + 1;
	NAME_REST_REGEXP.test(code);
	const nameEnd = NAME_REST_REGEXP.lastIndex;
	const name = code.slice(nameStart, nameEnd);
	if (nameEnd >= to || code.charCodeAt(nameEnd) === 92 || isKeyword(name)) {
		return -1;
	}
	// more declarators or a pattern bind what this does not read
	const after = charAfterSpace(code, nameEnd, to);
	if (after !== 61 && after !== 59) return -1;
	log.declare(
		nameStart,
		nameEnd,
		name,
		keyword === "var",
		after === 61 ? 1 : 0
	);
	log.statement(
		start,
		-1,
		STATEMENT_DECLARATION |
			STATEMENT_GENERATED |
			STATEMENT_BARE |
			(keyword.length << STATEMENT_KEYWORD_SHIFT)
	);
	return nameEnd;
};

/**
 * Logs the scope and parameters of a function `(a, b) { ... }` the text holds.
 * @param {ScopeLog} log the log to add to
 * @param {string} code the generated code
 * @param {number} at where the text goes on before the `(`
 * @param {number} to where the text ends
 * @param {number} start where the function starts, `-1` for at its `(`
 * @param {number=} namesFrom where the names it holds start, after a function expression's name
 * @returns {number} where its body opens, `-1` for a head only a parse reads
 */
const functionBody = (log, code, at, to, start, namesFrom) => {
	const open = charAfterSpaceAt(code, at, to);
	if (open >= to || code.charCodeAt(open) !== 40) return -1;
	const close = paramsEnd(code, open, to);
	if (close === -1) return -1;
	const body = charAfterSpaceAt(code, close + 1, to);
	if (body >= to || code.charCodeAt(body) !== 123) return -1;
	const end = closeAt(code, body, to);
	if (end === -1 || (end === -2 && !LOGGED_TEXT.reading)) return -1;
	const from = start === -1 ? open : start;
	const paramBoundary = logParams(log, code, open, close) ? body : -1;
	const names = namesFrom === undefined ? from : namesFrom;
	if (end === -2) {
		// a logged text closes it later, around code in between
		LOGGED_TEXT.openScopes.push(["function", from, names, 3, paramBoundary]);
		return body;
	}
	log.scope(
		"function",
		"FunctionExpression",
		from,
		names,
		end + 1,
		3,
		paramBoundary
	);
	return body;
};

/**
 * Logs the names generated text holds: the declarations its generator logged,
 * and every other name as a read, since webpack logs every declaration it writes.
 * Text that may bind a name otherwise is refused, and a parse reads it.
 * @param {ScopeLog} log the log to add to
 * @param {string} code the generated code
 * @param {number} from where the text starts in it
 * @param {number} to where it ends
 * @param {InsertedName[]} names the declarations its generator logged, in order
 * @param {boolean} forName whether the text replaces a name the parse logged, so its first word is no property
 * @returns {boolean} whether the text binds no other name
 */
const logInsertedNames = (log, code, from, to, names, forName) => {
	if (from === to) return names.length === 0;
	// a name glued to the text around it is a different name
	if (
		(from > 0 &&
			isNamePart(code.charCodeAt(from - 1)) &&
			isNamePart(code.charCodeAt(from))) ||
		(to < code.length &&
			isNamePart(code.charCodeAt(to - 1)) &&
			isNamePart(code.charCodeAt(to)))
	) {
		return false;
	}
	let next = 0;
	// the last character of the token before, a `.` making a name a property
	let last = forName ? 59 : tokenBefore(code, from);
	if (last === 46) {
		let dot = from - 1;
		while (dot > 0 && isSpace(code.charCodeAt(dot))) dot--;
		// a spread before the text, whose name is no property
		if (code.charCodeAt(dot - 1) === 46) last = 0;
		// a property name and more makes a name after the text something else
		else if (!PLAIN_NAME_REGEXP.test(code.slice(from, to))) return false;
	}
	// where the last punctuator is
	let lastAt = from;
	// how many brackets are open
	let depth = 0;
	const opened = OPENED;
	opened.length = 0;
	ARROWS.length = 0;
	// where a loop binding its own name ends, which closes its scope
	let loopEnd = -1;
	// where the last `}` ending an object or a function the text opened is
	let valueEnd = -1;
	let i = from;
	while (i < to) {
		if (loopEnd !== -1 && i >= loopEnd) {
			closeArrows(log, code, depth, loopEnd);
			loopEnd = -1;
			last = 59;
		}
		const char = code.charCodeAt(i);
		if (isSpace(char)) {
			i++;
		} else if (char === 47) {
			const second = code.charCodeAt(i + 1);
			if (second === 42) {
				const close = code.indexOf("*/", i + 2);
				if (close === -1 || close + 2 > to) return false;
				i = close + 2;
			} else if (second === 47) {
				while (i < to && !isLineBreak(code.charCodeAt(i))) i++;
				// a comment running on past the text hides what follows
				if (i === to && to < code.length && !isLineBreak(code.charCodeAt(to))) {
					return false;
				}
			} else {
				// a `}` closing what the text opened ends an object or a function
				const kind =
					last === 125 && lastAt === valueEnd
						? SLASH_DIVISION
						: slashKind(code, i, last);
				if (kind === SLASH_UNKNOWN) return false;
				if (kind === SLASH_DIVISION) {
					last = 47;
					lastAt = i++;
				} else {
					i = regExpEndAt(code, i, to);
					if (i === -1) return false;
					last = 48;
				}
			}
		} else if (char === 34 || char === 39) {
			i = stringEndAt(code, i, to);
			if (i === -1) return false;
			last = char;
		} else if (
			char === 96 ||
			(char === 125 && opened.length !== 0 && opened[opened.length - 1] === 96)
		) {
			// a template's text holds no names, its substitutions are read on
			if (char === 125) {
				closeArrows(log, code, depth, endBefore(code, i));
				depth--;
				opened.pop();
			}
			const end = templateEndAt(code, i, to);
			if (end === -1) return false;
			if (end < -1) {
				i = -2 - end;
				depth++;
				opened.push(96);
				last = 123;
				lastAt = i - 1;
			} else {
				i = end;
				last = 96;
			}
		} else if (char >= 48 && char <= 57) {
			while (i < to && isNamePart(code.charCodeAt(i))) i++;
			last = 48;
		} else if (isNameStart(char)) {
			const start = i;
			NAME_REST_REGEXP.lastIndex = i + 1;
			NAME_REST_REGEXP.test(code);
			i = Math.min(NAME_REST_REGEXP.lastIndex, to);
			const after = code.charCodeAt(i);
			if (after === 92 || after >= 128) return false;
			const before = last;
			last = 97;
			if (before === 46) continue;
			const word = code.slice(start, i);
			const name = next < names.length ? names[next] : undefined;
			if (name !== undefined && name[1] === word) {
				next++;
				if (name[0] === "function") {
					// the original holds the function's parameters and body
					headsWithoutBody++;
					log.add(SCOPE_DECLARE, start, i, word, BINDS_HERE, 0);
				} else {
					log.declare(start, i, word, name[0] === "var", name[2] ? 1 : 0);
				}
				continue;
			}
			let arrow = i;
			while (arrow < to && isSpace(code.charCodeAt(arrow))) arrow++;
			if (code.charCodeAt(arrow) === 61 && code.charCodeAt(arrow + 1) === 62) {
				// `x => x` binds its one parameter in the arrow
				const body = charAfterSpaceAt(code, arrow + 2, to);
				if (isKeyword(word) || body >= to) return false;
				log.declare(start, i, word, true, 0);
				if (code.charCodeAt(body) === 123) {
					if (!logArrowBlock(log, code, start, body, to, true)) return false;
					i = body + 1;
					depth++;
					opened.push(0);
					last = 123;
					lastAt = body;
					continue;
				}
				ARROWS.push(start, depth, body);
				i = body;
				last = 62;
				continue;
			}
			const following = charAfterSpace(code, i, to);
			// the bracket the text opened around tells an object from the rest
			const keyed =
				(before === 123 || before === 44) &&
				(opened.length === 0
					? !LOGGED_TEXT.reading
					: opened[opened.length - 1] === 123);
			let body = -2;
			if (keyed && following === 40) {
				body = functionBody(log, code, i, to, -1);
			} else if (keyed && (word === "get" || word === "set")) {
				const key = charAfterSpaceAt(code, i, to);
				if (isNameStart(code.charCodeAt(key))) {
					NAME_REST_REGEXP.lastIndex = key + 1;
					NAME_REST_REGEXP.test(code);
					body = functionBody(log, code, NAME_REST_REGEXP.lastIndex, to, -1);
				}
			}
			if (body !== -2) {
				if (body === -1) return false;
				// a body's statements are no keys
				i = body + 1;
				depth++;
				opened.push(0);
				last = 123;
				lastAt = body;
				continue;
			}
			if (following === 58) {
				// a key of an object the text opens
				if (keyed) continue;
				// a label, which binds no variable
				if (before === 59 || before === 123 || before === 125) continue;
			}
			if (word === "break" || word === "continue") {
				// the label it names on its line is no variable
				let at = i;
				while (
					at < to &&
					(code.charCodeAt(at) === 32 || code.charCodeAt(at) === 9)
				) {
					at++;
				}
				if (isNameStart(code.charCodeAt(at))) {
					NAME_REST_REGEXP.lastIndex = at + 1;
					NAME_REST_REGEXP.test(code);
					i = NAME_REST_REGEXP.lastIndex;
					if (i > to || code.charCodeAt(i) === 92) return false;
				}
				continue;
			}
			if (isValueWord(word)) continue;
			if (word === "for" && following === 40) {
				const kind = LOGGED_TEXT.reading ? loopKind(code, i, to) : undefined;
				if (kind === undefined) continue;
				const end = loopEnd === -1 ? lineStatementEnd(code, i, to) : -1;
				if (end === -1) return false;
				log.scope("for", kind, start, start, end, 0, -1);
				loopEnd = end;
				continue;
			}
			if (
				(BINDING_KEYWORDS.has(word) &&
					// `import.meta` and `import()` bind nothing
					(word !== "import" || (following !== 46 && following !== 40))) ||
				(CONTEXTUAL_WORDS.has(word) && word !== "await" && word !== "yield")
			) {
				// a keyword of another kind than the next logged name's, as the
				// `function` of a body declaring it, starts something else
				const declared =
					name !== undefined &&
					(word === name[0] || (word === "async" && name[0] === "function"))
						? name
						: undefined;
				if (declared === undefined && word === "class") {
					// `class {}` binds no name and holds nothing
					const open = charAfterSpaceAt(code, i, to);
					if (code.charCodeAt(open) !== 123) return false;
					const close = charAfterSpaceAt(code, open + 1, to);
					if (code.charCodeAt(close) !== 125) return false;
					log.scope("class", "ClassExpression", start, start, close + 1, 0, -1);
					i = close + 1;
					last = 125;
					lastAt = close;
					continue;
				}
				if (
					declared === undefined &&
					(word === "const" || word === "let" || word === "var")
				) {
					// one in a body the text opens binds only in that body
					const nameEnd =
						opened.length !== 0 && opened[opened.length - 1] === 0
							? logBodyDeclaration(log, code, start, i, to, word)
							: -1;
					if (nameEnd === -1) return false;
					i = nameEnd;
					continue;
				}
				if (declared === undefined) {
					// `function (a) { ... }` binds no name, only its parameters,
					// and a function expression's name binds only in itself
					let body = -1;
					if (word === "function") {
						const at = charAfterSpaceAt(code, i, to);
						if (!isNameStart(code.charCodeAt(at))) {
							body = functionBody(log, code, i, to, start);
						} else if (!startsStatement(before) && before !== 97) {
							// after a word, as `return` and a line break, it may declare
							body = namedFunctionBody(log, code, start, at, to);
						}
					}
					if (body === -1) return false;
					i = body + 1;
					depth++;
					opened.push(0);
					last = 123;
					lastAt = body;
					continue;
				}
				// the keywords of a logged declaration, as `async function`, are
				// followed by its name; any other declares what no generator logged
				let at = charAfterSpaceAt(code, i, to);
				if (code.charCodeAt(at) === 42) at = charAfterSpaceAt(code, at + 1, to);
				const follows = word === "async" ? "function" : declared[1];
				if (
					!code.startsWith(follows, at) ||
					isNamePart(code.charCodeAt(at + follows.length))
				) {
					return false;
				}
				// a loop's head is no statement of its own
				if (word === declared[0] && word !== "function" && before !== 40) {
					const after = charAfterSpace(code, at + follows.length, to);
					log.statement(
						start,
						-1,
						STATEMENT_DECLARATION |
							STATEMENT_GENERATED |
							(after === 61 || after === 59 ? STATEMENT_BARE : 0) |
							(word.length << STATEMENT_KEYWORD_SHIFT)
					);
				}
				continue;
			}
			if (isKeyword(word) || word === "await" || word === "yield") continue;
			// a shorthand property, which renaming has to expand
			if (
				keyed &&
				(following === 44 || following === 125 || following === 61)
			) {
				return false;
			}
			log.read(start, i, word);
		} else if (
			// an escape or a non-ASCII name, which only a parse reads
			char === 92 ||
			char >= 128 ||
			// an arrow whose head no `(` before read
			(char === 61 && code.charCodeAt(i + 1) === 62) ||
			// a function, method or `catch` body after parameters read as values
			(char === 41 && charAfterSpace(code, i + 1, to) === 123)
		) {
			return false;
		} else if (char === 46 && code.charCodeAt(i + 1) === 46) {
			// a spread, whose name is no property
			i += 3;
			last = 0;
		} else if (
			char === 123 &&
			(last === 59 || last === 123 || last === 125) &&
			// a name's value, as a define puts in place, opens an object
			!(forName && lastAt === from && tokenBefore(code, from) === 61)
		) {
			// a block, whose scope the original does not hold
			return false;
		} else {
			const close = char === 40 ? paramsEnd(code, i, to) : -1;
			const arrow = close === -1 ? -1 : charAfterSpaceAt(code, close + 1, to);
			if (
				arrow !== -1 &&
				arrow + 1 < to &&
				code.charCodeAt(arrow) === 61 &&
				code.charCodeAt(arrow + 1) === 62
			) {
				// an arrow binds its parameters: `(a, b) => a`
				const params = logParams(log, code, i, close);
				const body = charAfterSpaceAt(code, arrow + 2, to);
				if (body >= to) return false;
				if (code.charCodeAt(body) === 123) {
					if (!logArrowBlock(log, code, i, body, to, params)) return false;
					i = body + 1;
					depth++;
					opened.push(0);
					last = 123;
					lastAt = body;
					continue;
				}
				// its body ends at a `,` or a bracket closing around it
				ARROWS.push(i, depth, params ? body : -1);
				i = body;
				last = 62;
				lastAt = arrow;
				continue;
			}
			if (char === 40 || char === 91 || char === 123) {
				depth++;
				opened.push(char);
			} else if (char === 41 || char === 93 || char === 125 || char === 44) {
				closeArrows(log, code, depth, endBefore(code, i));
				if (
					char === 125 &&
					opened.length === 0 &&
					LOGGED_TEXT.reading &&
					LOGGED_TEXT.openScopes.length !== 0
				) {
					closeOpenBody(log, i);
				}
				if (char !== 44) {
					depth--;
					// blocks are refused, so a brace the text opened held a value
					if (opened.pop() !== undefined && char === 125) valueEnd = i;
				}
			} else if (
				char === 58 &&
				ARROWS.length !== 0 &&
				ARROWS[ARROWS.length - 2] === depth
			) {
				// a `:` may end an arrow's body in a conditional, which a parse tells
				return false;
			}
			last = char;
			lastAt = i++;
		}
	}
	if (ARROWS.length !== 0) {
		// an arrow's body ends with the text only where the code after ends it
		const after = charAfterComments(code, to, code.length);
		if (
			after !== 41 &&
			after !== 44 &&
			after !== 59 &&
			after !== 93 &&
			after !== 125
		) {
			return false;
		}
		closeArrows(log, code, -1, endBefore(code, to));
	}
	// a `.` makes the name after the text a property
	return next === names.length && last !== 46;
};

/** @type {InsertedName[]} */
const NO_NAMES = [];

/**
 * @param {string} original the original text
 * @param {number} at a position in it
 * @returns {boolean} whether a name put there may be one the original binds: after a `(`, `,`, `{`, `[` or `...`, or a declaring keyword
 */
const bindsAfter = (original, at) => {
	const before = tokenBefore(original, at);
	return (
		before === 40 ||
		before === 44 ||
		before === 123 ||
		before === 91 ||
		before === 46 ||
		before === -1 ||
		endsInDeclaringWord(original, 0, at) !== undefined
	);
};

/**
 * Logs the names the text of one edit reads and declares, as its generator
 * logged them; text no generator logged has to hold none.
 * @param {ScopeLog} log the log to add to
 * @param {string} code the generated code
 * @param {EditedLayout} layout the edits
 * @param {Uint8Array} taken how each edit's text was taken over
 * @param {number} edit the edit
 * @param {string} original the original code
 * @param {Int32Array} data the build parse's log, as integers
 * @returns {boolean} whether every name was logged
 */
const logEdit = (log, code, layout, taken, edit, original, data) => {
	if (taken[edit] === 1) return true;
	const insertedAt = layout.insertedAt[edit];
	const insertedTo = layout.insertedTo[edit];
	if (insertedAt === insertedTo) return true;
	// a name and a property read, as a module reference is put in place, is
	// read without the scan: most texts are one
	if (layout.insertedNames[edit] === undefined) {
		const nameEnd = propertyReadNameEnd(code, insertedAt, insertedTo);
		if (
			nameEnd !== -1 &&
			(taken[edit] === 2 || tokenBefore(code, insertedAt) !== 46) &&
			!code.startsWith("=>", charAfterSpaceAt(code, insertedTo, code.length))
		) {
			const word = code.slice(insertedAt, nameEnd);
			if (!isKeyword(word) && !isValueWord(word)) {
				log.read(insertedAt, nameEnd, word);
				return true;
			}
		}
	}
	const text = layout.insertedText[edit];
	const removed = original.slice(
		layout.insertedFrom[edit],
		layout.removedTo[edit]
	);
	// a name no event logged, as a key, put in place by a name reads nothing
	if (taken[edit] === 0 && isPlainName(text) && isPlainName(removed)) {
		taken[edit] = 3;
		return true;
	}
	// a template's head or tail put in place of one reads nothing, as does the
	// escape of an `@` of `@@`, which only a literal or a comment holds
	if (
		(isTemplateHead(text) && isTemplateHead(removed)) ||
		(isTemplateTail(text) && isTemplateTail(removed)) ||
		(text === "\\u0040" && removed === "@")
	) {
		taken[edit] = 3;
		return true;
	}
	// names before `=>` are an arrow's parameters, which the original binds
	if (
		code.startsWith("=>", charAfterSpaceAt(code, insertedTo, code.length)) &&
		holdsName(text)
	) {
		return false;
	}
	const names = layout.insertedNames[edit];
	const logged = log.count;
	const scopesLogged = log.scopeCount;
	const shorthandsLogged = log.shorthandCount;
	const statementsLogged = log.statementCount;
	// a generator logging its text vouches for the bodies it opens and closes
	LOGGED_TEXT.reading = names !== undefined;
	const read = logInsertedNames(
		log,
		code,
		insertedAt,
		insertedTo,
		names === undefined ? NO_NAMES : names,
		taken[edit] === 2
	);
	LOGGED_TEXT.reading = false;
	if (!read) {
		// an expression no generator logged, as a defined value, is parsed alone
		if (
			names !== undefined ||
			(bindsAfter(original, layout.insertedFrom[edit]) && mayBind(text))
		) {
			return false;
		}
		log.count = logged;
		log.scopeCount = scopesLogged;
		log.shorthandCount = shorthandsLogged;
		log.statementCount = statementsLogged;
		return logParsedExpression(log, code, insertedAt, insertedTo);
	}
	// a name put where the original binds one, as in a parameter list, is no
	// read, which a generator logging its text rules out
	return (
		log.count === logged ||
		removed.length > 0 ||
		names !== undefined ||
		!startsBinding(text) ||
		(!bindsAfter(original, layout.insertedFrom[edit]) &&
			(text.trimStart().charCodeAt(0) !== 44 ||
				(charAfterSpace(
					original,
					layout.insertedFrom[edit],
					original.length
				) === 41 &&
					!inParameters(data, layout.insertedFrom[edit]))))
	);
};

/**
 * Where the name ends in a text that is one name and a `._` property read,
 * glued to nothing around it.
 * @param {string} code the generated code
 * @param {number} from where the text starts
 * @param {number} to where it ends
 * @returns {number} where its name ends, `-1` where the text is something else
 */
const propertyReadNameEnd = (code, from, to) => {
	const nameEnd = to - 2;
	if (
		nameEnd <= from ||
		code.charCodeAt(nameEnd) !== 46 ||
		code.charCodeAt(to - 1) !== 95 ||
		!isNameStart(code.charCodeAt(from)) ||
		(from > 0 && isNamePart(code.charCodeAt(from - 1))) ||
		(to < code.length && isNamePart(code.charCodeAt(to)))
	) {
		return -1;
	}
	NAME_REST_REGEXP.lastIndex = from + 1;
	NAME_REST_REGEXP.test(code);
	return NAME_REST_REGEXP.lastIndex === nameEnd ? nameEnd : -1;
};

/**
 * @param {string} text an edit's text
 * @returns {boolean} whether it may start a binding pattern or add one to a list
 */
const mayBind = (text) => {
	let at = 0;
	while (at < text.length && isSpace(text.charCodeAt(at))) at++;
	const first = text.charCodeAt(at);
	if (first === 91 || first === 123 || first === 46 || first === 44) {
		return true;
	}
	if (!isNameStart(first)) return false;
	NAME_REST_REGEXP.lastIndex = at + 1;
	NAME_REST_REGEXP.test(text);
	if (isKeyword(text.slice(at, NAME_REST_REGEXP.lastIndex))) return false;
	at = NAME_REST_REGEXP.lastIndex;
	while (at < text.length && isSpace(text.charCodeAt(at))) at++;
	const next = text.charCodeAt(at);
	return next !== 40 && next !== 46;
};

// WHY: a function around the text lets `yield` and `await` stand where they
// would; its own scope is left out, so `this` and `arguments` stay reads
const EXPRESSION_HEAD = "(async function* () { return (";
const EXPRESSION_TAIL = "); })";

/**
 * The scope logs of expressions parsed alone, by their text, positions taken
 * from the text's start; `null` for text that is no expression.
 * @type {Map<string, ScopeLog | null>}
 */
const parsedExpressions = new Map();

/**
 * Logs an expression no generator logged and no scan reads, as a defined value
 * holds, from a parse of that text alone: the module is never parsed again.
 * @param {ScopeLog} log the log to add to
 * @param {string} code the generated code
 * @param {number} from where the text starts
 * @param {number} to where it ends
 * @returns {boolean} whether the text is an expression whose meaning its neighbors keep
 */
const logParsedExpression = (log, code, from, to) => {
	// a name glued to the text around it, or a property after a `.`
	if (
		(from > 0 &&
			isNamePart(code.charCodeAt(from - 1)) &&
			isNamePart(code.charCodeAt(from))) ||
		(to < code.length &&
			isNamePart(code.charCodeAt(to - 1)) &&
			isNamePart(code.charCodeAt(to)))
	) {
		return false;
	}
	const before = tokenBefore(code, from);
	if (before === 46 || before === -1) return false;
	const text = code.slice(from, to);
	// at a statement's start, a brace or a keyword begins no expression
	if (startsStatement(before) && STATEMENT_HEAD_REGEXP.test(text)) {
		return false;
	}
	let parsed = parsedExpressions.get(text);
	if (parsed === undefined) {
		parsed = parseExpressionAlone(text);
		// defined values repeat across modules, while generated texts vary
		if (parsedExpressions.size >= 256) parsedExpressions.clear();
		parsedExpressions.set(text, parsed);
	}
	if (parsed === null) return false;
	for (let i = 0; i < parsed.count; i++) {
		const index = log.count++;
		log.infos[index] = parsed.infos[i];
		log.starts[index] = parsed.starts[i] + from;
		log.ends[index] = parsed.ends[i] + from;
		log.names[index] = parsed.names[i];
	}
	for (let i = 0; i < parsed.scopeCount; i++) {
		const paramBoundary = parsed.paramBoundaries[i];
		log.scope(
			parsed.scopeTypes[i],
			parsed.blockTypes[i],
			parsed.blockStarts[i] + from,
			parsed.scopeStarts[i] + from,
			parsed.scopeEnds[i] + from,
			parsed.scopeFlags[i],
			paramBoundary === -1 ? -1 : paramBoundary + from
		);
	}
	for (let i = 0; i < parsed.shorthandCount; i++) {
		log.shorthand(parsed.shorthands[i] + from);
	}
	return true;
};

const STATEMENT_HEAD_REGEXP =
	/^\s*(?:\{|(?:function|class|let|const|var|async|import|export)(?![\w$]))/;

/**
 * @param {string} text an expression's text
 * @returns {ScopeLog | null} the scope log of a parse of it alone, positions from its start, `null` where it is no expression
 */
const parseExpressionAlone = (text) => {
	const { parseProgram, parsedTree, Field, NodeType } = getSyntaxParser();
	// the mapping that reads the text made the class known
	const ScopeLogOf = /** @type {typeof ScopeLog} */ (ScopeLogClass);
	const wrapped = new ScopeLogOf();
	let program;
	try {
		program = parseProgram(`${EXPRESSION_HEAD}${text}${EXPRESSION_TAIL}`, 0, {
			sourceType: "module",
			scopes: wrapped
		});
	} catch (_err) {
		return null;
	}
	const tree = /** @type {SyntaxTree} */ (parsedTree());
	const wrapper = tree.field(
		0,
		Field.expression,
		tree.field(0, Field.body, program)
	);
	const returned = tree.field(
		0,
		Field.argument,
		tree.field(0, Field.body, tree.field(0, Field.body, wrapper))
	);
	const shift = EXPRESSION_HEAD.length;
	// a comma outside parentheses lists declarators or arguments in place
	if (
		tree.type(returned) === NodeType.SequenceExpression &&
		tree.start(returned) === shift + text.length - text.trimStart().length
	) {
		return null;
	}
	const parsed = new ScopeLogOf();
	for (let i = 0; i < wrapped.count; i++) {
		// what the function around the text logs
		if (wrapped.starts[i] < shift || wrapped.starts[i] >= shift + text.length) {
			continue;
		}
		parsed.add(
			wrapped.infos[i] & 7,
			wrapped.starts[i] - shift,
			wrapped.ends[i] - shift,
			wrapped.names[i],
			(wrapped.infos[i] >> 3) & 3,
			wrapped.infos[i] >> 5
		);
	}
	for (let i = 0; i < wrapped.scopeCount; i++) {
		// the function around the text
		if (wrapped.blockStarts[i] < shift) continue;
		const paramBoundary = wrapped.paramBoundaries[i];
		parsed.scope(
			wrapped.scopeTypes[i],
			wrapped.blockTypes[i],
			wrapped.blockStarts[i] - shift,
			wrapped.scopeStarts[i] - shift,
			wrapped.scopeEnds[i] - shift,
			wrapped.scopeFlags[i],
			paramBoundary === -1 ? -1 : paramBoundary - shift
		);
	}
	for (let i = 0; i < wrapped.shorthandCount; i++) {
		parsed.shorthand(wrapped.shorthands[i] - shift);
	}
	return parsed;
};

/**
 * Whether a position is in a function's parameters, where a `, name` put
 * before a `)` adds one; anywhere else before a `)` it is an operand.
 * @param {Int32Array} data the build parse's log, as integers
 * @param {number} at a position in the original
 * @returns {boolean} whether a function's parameters hold it
 */
const inParameters = (data, at) => {
	const scopesAt = HEADER_SIZE + data[0] * EVENT_SIZE;
	for (let i = 0; i < data[1]; i++) {
		const scope = scopesAt + i * SCOPE_SIZE;
		const paramBoundary = data[scope + 5];
		if (paramBoundary !== -1 && data[scope + 1] < at && at < paramBoundary) {
			return true;
		}
	}
	return false;
};

/**
 * @param {string} text an edit's text
 * @returns {boolean} whether it may start a binding, which a parenthesis, a call or a member never does
 */
const startsBinding = (text) => {
	let at = 0;
	while (at < text.length && isSpace(text.charCodeAt(at))) at++;
	const first = text.charCodeAt(at);
	if (first === 40) return false;
	if (!isNameStart(first)) return true;
	NAME_REST_REGEXP.lastIndex = at + 1;
	NAME_REST_REGEXP.test(text);
	at = NAME_REST_REGEXP.lastIndex;
	while (at < text.length && isSpace(text.charCodeAt(at))) at++;
	const next = text.charCodeAt(at);
	return next !== 40 && next !== 46;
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
 * @returns {boolean} whether every name ends where a plain walk can tell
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
			// an escape or a non-ASCII letter, which only a parse reads, ends it early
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
				// reading goes on from after the `:`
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
			if (!logEdit(log, code, layout, taken, flushed++, original, data)) {
				return -1;
			}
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
				holdsName(layout.insertedText[edit]) &&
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
			// removed with its text, unless text put in its place opens it again;
			// text replacing all of it is logged as any edit's text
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
						layout.removedTo[edit] < to)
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
 * @param {InsertedTexts | undefined} inserted the names generators logged for their texts
 * @param {number} codeStart where the edited original starts in the generated code
 * @param {string} code the whole generated code
 * @returns {number} where the edited original ends in the code, `-1` where the edits leave something only a parse can tell
 */
const logEdited = (
	log,
	packed,
	original,
	replacements,
	inserted,
	codeStart,
	code
) => {
	headsWithoutBody = 0;
	const layout = new EditedLayout(original, replacements, codeStart, inserted);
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
	// 1: an event took the edit's text over, so nothing logs it again;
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
		if (!logEdit(log, code, layout, taken, flushed++, original, data)) {
			return -1;
		}
	}
	// each head read without its body names a function the original holds
	if (matchedHeads !== headsWithoutBody) return -1;
	const statementsKept = logEditedStatements(
		log,
		packed.statements,
		layout,
		code
	);
	if (statementsKept === null) return -1;
	if (!statementsKept) log.statementCount = -1;
	return layout.end;
};

/**
 * Logs where the statements an init function moves sit in the generated code.
 * @param {ScopeLog} log the log to add to
 * @param {number[] | undefined} statements the build's statements, where it logged them
 * @param {EditedLayout} layout where the edits put the original's text
 * @param {string} code the whole generated code
 * @returns {boolean | null} whether the edits left each one where it can be told, `null` when an edit replaced a function or class head, so the log no longer tells the code's scopes
 */
const logEditedStatements = (log, statements, layout, code) => {
	if (statements === undefined) return false;
	for (let i = 0; i < statements.length; i += 3) {
		const start = statements[i];
		const info = statements[i + 2];
		const type = info & 3;
		let at;
		if (type === STATEMENT_DECLARATION) {
			// its keyword goes, so it has to stay whole
			const span = layout.spanOf(start);
			const last = start + (info >> STATEMENT_KEYWORD_SHIFT) - 1;
			if (span === -1 || layout.spanOf(last) !== span) return false;
			at = layout.at(start, span);
		} else {
			at = layout.startAt(start);
			const word = type === STATEMENT_FUNCTION ? "function" : "class";
			if (
				at === -1 ||
				!(
					code.startsWith(word, at) ||
					(type === STATEMENT_FUNCTION && code.startsWith("async", at))
				)
			) {
				return null;
			}
		}
		const end = layout.endAt(statements[i + 1], start);
		if (
			end === -1 &&
			(type !== STATEMENT_DECLARATION ||
				(info & (STATEMENT_HEAD | STATEMENT_BARE)) === 0)
		) {
			return false;
		}
		log.statement(at, end, info);
	}
	return true;
};

/**
 * Logs the text before the edited original: render hooks' text holds no names,
 * logged init fragments' text holds the declarations they logged.
 * @param {ScopeLog} log the log to add to
 * @param {string} code the whole generated code
 * @param {number} length the length of the text before the edited original
 * @param {PrefixDeclarations | undefined} declarations the logged texts in it
 * @returns {boolean} whether the text holds only names its logs tell
 */
const logPrefix = (log, code, length, declarations) => {
	let at = 0;
	if (declarations !== undefined) {
		const { starts, ends, names } = declarations;
		for (let i = 0; i < starts.length; i++) {
			if (!logInsertedNames(log, code, at, starts[i], NO_NAMES, false)) {
				return false;
			}
			at = ends[i];
			LOGGED_TEXT.reading = true;
			const read = logInsertedNames(log, code, starts[i], at, names[i], false);
			LOGGED_TEXT.reading = false;
			if (!read) return false;
		}
	}
	return logInsertedNames(log, code, at, length, NO_NAMES, false);
};

/**
 * The scope log of a module's generated code, made from the log its build
 * parse kept and the edits code generation made, without parsing it again.
 * @param {PackedScopeLog} packed the build parse's log
 * @param {string} original the text the build parsed, which the edits apply to
 * @param {SourceReplacement[]} replacements the edits, sorted
 * @param {InsertedTexts | undefined} inserted the names generators logged for their texts
 * @param {string} prefix the generated text before the edited original
 * @param {string} code the whole generated code
 * @param {PrefixDeclarations=} declarations the texts in the prefix init fragments logged
 * @returns {ScopeLog | undefined} the log, which the next call refills, or `undefined` where the edits leave something only a parse can tell
 */
const scopeLogOfEdited = (
	packed,
	original,
	replacements,
	inserted,
	prefix,
	code,
	declarations
) => {
	if (!code.startsWith(prefix)) return undefined;
	const log = getSharedLog();
	log.statementCount = 0;
	LOGGED_TEXT.openScopes.length = 0;
	if (!logPrefix(log, code, prefix.length, declarations)) return undefined;
	const end = logEdited(
		log,
		packed,
		original,
		replacements,
		inserted,
		prefix.length,
		code
	);
	// a body a logged text opened and none closed
	if (end === -1 || LOGGED_TEXT.openScopes.length !== 0) return undefined;
	if (!logInsertedNames(log, code, end, code.length, NO_NAMES, false)) {
		return undefined;
	}
	return log;
};

/**
 * Finds where the texts logged init fragments put sit in one level's part of
 * the text before the edited original; a text found nowhere is not logged.
 * @param {PrefixDeclarations | undefined} declarations the texts found so far
 * @param {string} prefix the text before the edited original, so far
 * @param {number} from where this level's part of it starts
 * @param {PrefixTexts} logged the texts this level's fragments logged
 * @returns {PrefixDeclarations | undefined} the texts found, sorted
 */
const locatePrefixTexts = (declarations, prefix, from, logged) => {
	/** @type {[number, number, InsertedName[]][]} */
	const found = [];
	if (declarations !== undefined) {
		for (let i = 0; i < declarations.starts.length; i++) {
			found.push([
				declarations.starts[i],
				declarations.ends[i],
				declarations.names[i]
			]);
		}
	}
	for (let i = 0; i < logged.texts.length; i++) {
		const text = logged.texts[i];
		const start = prefix.indexOf(text, from);
		if (start !== -1) found.push([start, start + text.length, logged.names[i]]);
	}
	if (found.length === 0) return declarations;
	found.sort((a, b) => a[0] - b[0]);
	/** @type {PrefixDeclarations} */
	const sorted = { starts: [], ends: [], names: [] };
	for (const [start, end, names] of found) {
		const count = sorted.starts.length;
		// a text inside another's is no fragment of its own
		if (count > 0 && start < sorted.ends[count - 1]) continue;
		sorted.starts.push(start);
		sorted.ends.push(end);
		sorted.names.push(names);
	}
	return sorted;
};

/**
 * @param {Source} source a source
 * @param {Source} parsed the source the build parsed
 * @returns {boolean} whether the source only blanks parts of the parsed one, as the TypeScript support does, keeping every offset
 */
const blanks = (source, parsed) => {
	if (!(source instanceof ReplaceSource) || source.original() !== parsed) {
		return false;
	}
	for (const { start, end, content } of source.getReplacements()) {
		// a removed statement leaves a `;`, a return type its arrow's moved `)`
		const kept = content.trim();
		if (
			content.length !== Math.floor(end) + 1 - Math.floor(start) ||
			(kept !== "" && kept !== ";" && kept !== ")")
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
	/** @type {PrefixDeclarations | undefined} */
	let declarations;
	// render hooks wrap the edits in more text, level by level
	for (;;) {
		if (edited instanceof CachedSource) {
			edited = edited.original();
			continue;
		}
		if (!(edited instanceof ConcatSource)) break;
		const levelStart = prefix.length;
		const logged = prefixTextsOf(edited);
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
		if (logged !== undefined) {
			declarations = locatePrefixTexts(
				declarations,
				prefix,
				levelStart,
				logged
			);
		}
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
		insertedTextsOf(edited),
		prefix,
		code,
		declarations
	);
};

/**
 * The scope log of code a generator wrote whole and logged, for a module no
 * parse built, without parsing it.
 * @param {Source} source the module's generated source
 * @param {string} code its code
 * @returns {ScopeLog | undefined} the log, which the next call refills, or `undefined` where nothing logged the code
 */
const scopeLogOfGenerated = (source, code) => {
	while (source instanceof CachedSource) source = source.original();
	const names = generatedNamesOf(source);
	// any wrapper but a cache would hide the source the generator logged
	if (names === undefined) return undefined;
	const log = getSharedLog();
	log.statementCount = 0;
	return logInsertedNames(log, code, 0, code.length, names, false)
		? log
		: undefined;
};

/**
 * Logs a declaration an init function turns into an assignment, where it
 * reaches the module scope.
 * @param {SyntaxTree} tree the build parse's tree
 * @param {number} node the declaration
 * @param {boolean} topLevel whether it is a statement of the program
 * @param {number} head `STATEMENT_HEAD` for a loop head, else `0`
 * @param {number[]} statements the list to add to
 * @returns {void}
 */
const logDeclarationStatement = (tree, node, topLevel, head, statements) => {
	const { Field, NodeType, Part } = getSyntaxParser();
	const kind = /** @type {string} */ (tree.textOf(Part.kind, node));
	// only `var` reaches the module scope from a block or loop head
	if (kind !== "var" && (!topLevel || head !== 0)) return;
	const count = tree.fieldCount(Field.declarations, node);
	const last = tree.field(count - 1, Field.declarations, node);
	const end = tree.end(last);
	let info =
		STATEMENT_DECLARATION | head | (kind.length << STATEMENT_KEYWORD_SHIFT);
	if (head === 0) {
		const semicolon = tree.end(node) > end;
		const first = tree.field(0, Field.declarations, node);
		if (semicolon) info |= STATEMENT_SEMICOLON;
		if (
			tree.type(tree.field(0, Field.id, first)) === NodeType.Identifier &&
			(semicolon || tree.field(0, Field.init, last) !== 0)
		) {
			info |= STATEMENT_BARE;
		}
	}
	statements.push(tree.start(node), end, info);
};

/**
 * Logs the statements an init function moves in a statement and those it holds,
 * leaving functions and expressions, whose declarations stay in them.
 * @param {SyntaxTree} tree the build parse's tree
 * @param {number} node the statement, `0` for none
 * @param {boolean} topLevel whether it is a statement of the program
 * @param {number[]} statements the list to add to
 * @returns {void}
 */
const logStatement = (tree, node, topLevel, statements) => {
	if (node === 0) return;
	const { Field, NodeType } = getSyntaxParser();
	const type = tree.type(node);
	switch (type) {
		case NodeType.FunctionDeclaration:
			if (topLevel) {
				statements.push(tree.start(node), tree.end(node), STATEMENT_FUNCTION);
			}
			return;
		case NodeType.ClassDeclaration:
			// a default export's class without a name becomes an expression
			if (topLevel && tree.field(0, Field.id, node) !== 0) {
				statements.push(tree.start(node), tree.end(node), STATEMENT_CLASS);
			}
			return;
		case NodeType.VariableDeclaration:
			logDeclarationStatement(tree, node, topLevel, 0, statements);
			return;
		case NodeType.ExportNamedDeclaration:
		case NodeType.ExportDefaultDeclaration:
			logStatement(
				tree,
				tree.field(0, Field.declaration, node),
				topLevel,
				statements
			);
			return;
		case NodeType.BlockStatement:
			logStatementList(tree, node, Field.body, statements);
			return;
		case NodeType.IfStatement:
			logStatement(
				tree,
				tree.field(0, Field.consequent, node),
				false,
				statements
			);
			logStatement(
				tree,
				tree.field(0, Field.alternate, node),
				false,
				statements
			);
			return;
		case NodeType.ForStatement:
		case NodeType.ForInStatement:
		case NodeType.ForOfStatement: {
			const head = tree.field(
				0,
				type === NodeType.ForStatement ? Field.init : Field.left,
				node
			);
			if (head !== 0 && tree.type(head) === NodeType.VariableDeclaration) {
				logDeclarationStatement(tree, head, false, STATEMENT_HEAD, statements);
			}
			logStatement(tree, tree.field(0, Field.body, node), false, statements);
			return;
		}
		case NodeType.WhileStatement:
		case NodeType.DoWhileStatement:
		case NodeType.LabeledStatement:
			logStatement(tree, tree.field(0, Field.body, node), false, statements);
			return;
		case NodeType.TryStatement: {
			logStatement(tree, tree.field(0, Field.block, node), false, statements);
			const handler = tree.field(0, Field.handler, node);
			if (handler !== 0) {
				logStatement(
					tree,
					tree.field(0, Field.body, handler),
					false,
					statements
				);
			}
			logStatement(
				tree,
				tree.field(0, Field.finalizer, node),
				false,
				statements
			);
			return;
		}
		case NodeType.SwitchStatement: {
			const count = tree.fieldCount(Field.cases, node);
			for (let i = 0; i < count; i++) {
				logStatementList(
					tree,
					tree.field(i, Field.cases, node),
					Field.consequent,
					statements
				);
			}
		}
	}
};

/**
 * Logs the statements an init function moves in a block's statements.
 * @param {SyntaxTree} tree the build parse's tree
 * @param {number} owner the block or `case`
 * @param {number} field the field holding its statements
 * @param {number[]} statements the list to add to
 * @returns {void}
 */
const logStatementList = (tree, owner, field, statements) => {
	const count = tree.fieldCount(field, owner);
	for (let i = 0; i < count; i++) {
		logStatement(tree, tree.field(i, field, owner), false, statements);
	}
};

/**
 * Where a module run in an init function moves its code, from its build: its
 * top-level functions and classes and each declaration reaching the module scope.
 * @param {SyntaxTree} tree the build parse's tree
 * @param {number} program its program
 * @returns {number[]} each one's start, end and `STATEMENT_*` kind, in source order
 */
const statementsOf = (tree, program) => {
	const { Field } = getSyntaxParser();
	/** @type {number[]} */
	const statements = [];
	const count = tree.fieldCount(Field.body, program);
	for (let i = 0; i < count; i++) {
		logStatement(tree, tree.field(i, Field.body, program), true, statements);
	}
	return statements;
};

/**
 * @param {ScopeLog} log the log of the generated code
 * @param {number} position a position in it
 * @returns {boolean} whether a logged scope holds the position
 */
const inScope = (log, position) => {
	for (let i = 0; i < log.scopeCount; i++) {
		if (log.blockStarts[i] < position && position < log.scopeEnds[i]) {
			return true;
		}
	}
	return false;
};

/**
 * Where a module run in an init function moves its code, from where its
 * statements sit; its functions and classes are named from the module scope.
 * @param {number[]} statements each statement's start, end and `STATEMENT_*` kind
 * @param {number} statementCount how many statements it holds
 * @param {ScopeLog | undefined} log the log the statements came with, which places those an edit put in
 * @param {Scope} moduleScope the module scope the generated code's analysis made
 * @param {number} length the length of the generated code
 * @returns {InitLayout | undefined} the layout, `undefined` where the statements cannot tell it
 */
const layoutOf = (statements, statementCount, log, moduleScope, length) => {
	/** @type {InitLayout} */
	const layout = {
		length,
		functions: [],
		functionNames: new Set(),
		edits: [],
		classes: []
	};
	/** @type {[number, string][]} */
	const declared = [];
	for (const variable of moduleScope.variables) {
		for (const identifier of variable.identifiers) {
			declared.push([identifier.start, variable.name]);
		}
	}
	declared.sort((a, b) => a[0] - b[0]);
	/**
	 * @param {number} start where a function or class starts
	 * @param {number} end where it ends
	 * @returns {string | undefined} the module scope's one name declared in it
	 */
	const nameIn = (start, end) => {
		let low = 0;
		let high = declared.length;
		while (low < high) {
			const middle = (low + high) >> 1;
			if (declared[middle][0] < start) low = middle + 1;
			else high = middle;
		}
		return low < declared.length && declared[low][0] < end
			? declared[low][1]
			: undefined;
	};
	for (let i = 0; i < statementCount * 3; i += 3) {
		const start = statements[i];
		const end = statements[i + 1];
		const info = statements[i + 2];
		const type = info & 3;
		if (type !== STATEMENT_DECLARATION) {
			const name = nameIn(start, end);
			if (name === undefined) return undefined;
			if (type === STATEMENT_FUNCTION) {
				layout.functions.push([start, end]);
				layout.functionNames.add(name);
			} else {
				layout.classes.push([start, end, name]);
			}
			continue;
		}
		// only a build walk tells which declarations in a block reach the module
		if (
			(info & STATEMENT_GENERATED) !== 0 &&
			log !== undefined &&
			inScope(log, start)
		) {
			return undefined;
		}
		const keywordEnd = start + (info >> STATEMENT_KEYWORD_SHIFT) - 1;
		if ((info & (STATEMENT_HEAD | STATEMENT_BARE)) !== 0) {
			layout.edits.push([start, keywordEnd, ""]);
			continue;
		}
		if (end === -1) return undefined;
		layout.edits.push([start, keywordEnd, "void ("]);
		// a declaration ended by ASI gets a `;`, so a following `[` or `(`
		// doesn't continue the expression; one with its own `;` keeps it
		layout.edits.push([
			end,
			end - 1,
			(info & STATEMENT_SEMICOLON) !== 0 ? ")" : ");"
		]);
	}
	layout.functions.sort((a, b) => a[0] - b[0]);
	return layout;
};

/**
 * Where a module run in an init function moves its code, read from the scope
 * log of its generated code.
 * @param {ScopeLog} log the log of the generated code
 * @param {Scope} moduleScope the module scope its analysis made
 * @param {number} length the length of the generated code
 * @returns {InitLayout | undefined} the layout, `undefined` where the log cannot tell it
 */
const initLayoutOfLog = (log, moduleScope, length) =>
	log.statementCount < 0
		? undefined
		: layoutOf(log.statements, log.statementCount, log, moduleScope, length);

/**
 * Where a module run in an init function moves its code, read from the last
 * parse, of its generated code.
 * @param {number} program the parse's program
 * @param {Scope} moduleScope the module scope its analysis made
 * @param {number} length the length of the generated code
 * @returns {InitLayout | undefined} the layout, `undefined` where a function or class declares no name
 */
const initLayoutOfTree = (program, moduleScope, length) => {
	const statements = statementsOf(
		/** @type {SyntaxTree} */ (getSyntaxParser().parsedTree()),
		program
	);
	return layoutOf(
		statements,
		statements.length / 3,
		undefined,
		moduleScope,
		length
	);
};

module.exports.PackedScopeLog = PackedScopeLog;
module.exports.initLayoutOfLog = initLayoutOfLog;
module.exports.initLayoutOfTree = initLayoutOfTree;
module.exports.packScopeLog = packScopeLog;
module.exports.scopeLogOfEdited = scopeLogOfEdited;
module.exports.scopeLogOfGenerated = scopeLogOfGenerated;
module.exports.scopeLogOfSource = scopeLogOfSource;
module.exports.statementsOf = statementsOf;
