"use strict";

/** @import { CollectedComment, EstreeSource, JavascriptParseOptions, SyntaxTree, Token, TreeValue, ParserSourceLocation as Location } from "../../lib/javascript/syntax-parser.js" */
/** @import { Program } from "estree" */
/** @typedef {{ type: "Block" | "Line", value: string, start: number, end: number, loc?: Location, range?: [number, number] }} AcornComment */
/** @typedef {(end: number, loc?: InstanceType<typeof Position>) => void} AcornOnPunctuation */
/** @typedef {(block: boolean, text: string, start: number, end: number, startLoc?: InstanceType<typeof Position>, endLoc?: InstanceType<typeof Position>) => void} AcornOnComment */
/**
 * The options acorn's `parse` takes: `parseProgram`'s, what the objects hold
 * beside ESTree's fields, and comments and tokens reported as acorn reports them.
 * @typedef {Omit<JavascriptParseOptions, "onComment" | "onToken" | "comments" | "onInsertedSemicolon" | "onTrailingComma"> & { ranges?: boolean, locations?: boolean, sourceFile?: string, comments?: boolean, onComment?: AcornComment[] | AcornOnComment, onToken?: Token[] | ((token: Token) => void), onInsertedSemicolon?: AcornOnPunctuation, onTrailingComma?: AcornOnPunctuation }} EstreeParseOptions
 */
/** @typedef {{ ast: Program, comments: CollectedComment[] }} ParseResult */
/** @typedef {string | number | boolean | null | PlainArray | { [key: string]: PlainData }} PlainData */
/** @typedef {PlainData[]} PlainArray */
/** @typedef {EstreeSource[string]} EstreeField what a field of an ESTree object holds */

const {
	ParserSourceLocation,
	Position,
	lineBreak,
	parseProgram,
	toEstreeObject
} = require("../../lib/javascript/syntax").parser;

/**
 * Locates offsets of one source by a table of its line starts, made on the
 * first call, so many comments and tokens cost one scan of the source.
 * @param {string} code the source
 * @returns {(offset: number) => InstanceType<typeof Position>} the line and column an offset falls on
 */
const lineLocator = (code) => {
	/** @type {number[] | undefined} */
	let lineStarts;
	return (offset) => {
		if (lineStarts === undefined) {
			lineStarts = [0];
			const breaks = new RegExp(lineBreak.source, "g");
			/** @type {RegExpExecArray | null} */
			let match;
			while ((match = breaks.exec(code)) !== null) {
				lineStarts.push(match.index + match[0].length);
			}
		}
		let low = 0;
		let high = lineStarts.length - 1;
		while (low < high) {
			const middle = (low + high + 1) >> 1;
			if (lineStarts[middle] <= offset) low = middle;
			else high = middle - 1;
		}
		return new Position(low + 1, offset - lineStarts[low]);
	};
};

/**
 * @param {(offset: number) => InstanceType<typeof Position>} positionOf locates an offset of the source
 * @param {number} start where it starts
 * @param {number} end where it ends
 * @param {string | undefined} sourceFile what the location names as its source
 * @returns {Location} the lines and columns it spans, as acorn's `loc`
 */
const locationOf = (positionOf, start, end, sourceFile) =>
	new ParserSourceLocation(
		{ sourceFile: sourceFile === undefined ? null : sourceFile },
		positionOf(start),
		positionOf(end)
	);

/**
 * Parse into a syntax tree and build its ESTree objects, as acorn's `parse`
 * builds them with the same options: the program, its comments and tokens.
 * @param {string} code the source
 * @param {EstreeParseOptions=} options what to read it as, and what the objects hold
 * @returns {{ ast: Program, comments: CollectedComment[] }} the program and the comments `comments: true` collected
 */
const parseEstree = (code, options = {}) => {
	const {
		ranges,
		locations,
		sourceFile,
		comments: collectComments,
		onComment,
		onToken,
		onInsertedSemicolon,
		onTrailingComma,
		ecmaVersion = "latest",
		sourceType = "script",
		...rest
	} = options;
	/** @type {CollectedComment[]} */
	const comments = [];
	const positionOf = lineLocator(code);
	const edition =
		ecmaVersion === "latest"
			? 1e8
			: ecmaVersion >= 2015
				? ecmaVersion - 2009
				: ecmaVersion;
	/** @type {JavascriptParseOptions} */
	const parseOptions = {
		importPhases: false,
		allowHashBang: edition >= 14,
		...rest,
		sourceType,
		ecmaVersion,
		comments: collectComments === true ? comments : undefined
	};
	if (onComment !== undefined) {
		parseOptions.onComment = (block, text, start, end) => {
			if (typeof onComment === "function") {
				onComment(
					block,
					text,
					start,
					end,
					locations ? positionOf(start) : undefined,
					locations ? positionOf(end) : undefined
				);
				return;
			}
			/** @type {AcornComment} */
			const reported = {
				type: block ? "Block" : "Line",
				value: text,
				start,
				end
			};
			if (locations) {
				reported.loc = locationOf(positionOf, start, end, sourceFile);
			}
			if (ranges) reported.range = [start, end];
			onComment.push(reported);
		};
	}
	if (onToken !== undefined) {
		parseOptions.onToken = (token) => {
			const reported =
				/** @type {Token & { loc?: Location, range?: [number, number] }} */ (
					token
				);
			if (locations) {
				reported.loc = locationOf(
					positionOf,
					token.start,
					token.end,
					sourceFile
				);
			}
			if (ranges) reported.range = [token.start, token.end];
			if (typeof onToken === "function") onToken(reported);
			else onToken.push(reported);
		};
	}
	if (onInsertedSemicolon !== undefined) {
		parseOptions.onInsertedSemicolon = (end) =>
			onInsertedSemicolon(end, locations ? positionOf(end) : undefined);
	}
	if (onTrailingComma !== undefined) {
		parseOptions.onTrailingComma = (end) =>
			onTrailingComma(end, locations ? positionOf(end) : undefined);
	}
	/** @type {number} */
	let program;
	try {
		program = /** @type {number} */ (parseProgram(code, 0, parseOptions));
	} catch (err) {
		// acorn names the file in a syntax error's message
		if (sourceFile !== undefined && err instanceof SyntaxError) {
			err.message += ` in ${sourceFile}`;
		}
		throw err;
	}
	const ast = /** @type {Program} */ (
		toEstreeObject(program, { ecmaVersion, ranges, locations, sourceFile })
	);
	return { ast, comments };
};

/**
 * Parse with the options a build hands the parser: ranges, and comments
 * collected as the parse reads them.
 * @param {string} code source
 * @param {EstreeParseOptions=} options extra parse options, plus `comments` to collect them
 * @returns {ParseResult} result
 */
const parse = (code, options) => {
	const { sourceType = "script", ...rest } = options || {};
	return parseEstree(code, {
		comments: true,
		ranges: true,
		allowHashBang: true,
		allowReturnOutsideFunction: sourceType === "script",
		sourceType,
		...rest
	});
};

/**
 * @param {string} code source
 * @param {EstreeParseOptions=} options what acorn's `parse` would be given
 * @returns {Program} the program, as acorn builds it
 */
const estree = (code, options) => parseEstree(code, options).ast;

/**
 * A tree, token, comment or error as JSON, so acorn's and ours compare by value.
 * @template T
 * @param {T} value what to convert
 * @returns {string} the JSON
 */
const plainText = (value) =>
	JSON.stringify(value, (key, v) => {
		if (typeof v === "bigint") return `${v}n`;
		if (v instanceof RegExp) return { regexp: v.source, flags: v.flags };
		if (key === "type" && v && typeof v === "object" && "label" in v) {
			return { label: v.label };
		}
		return v;
	});

/**
 * Whether {@link plainText} writes two values alike, told without writing them:
 * false also where only the text can tell.
 * @template T
 * @param {T} a a value
 * @param {T} b another
 * @param {string=} key the property they are read from
 * @returns {boolean} true only where their texts are the same
 */
const samePlainText = (a, b, key) => {
	if (Object.is(a, b)) return true;
	if (
		typeof a !== "object" ||
		typeof b !== "object" ||
		a === null ||
		b === null
	) {
		return false;
	}
	if (a instanceof RegExp || b instanceof RegExp) {
		return (
			a instanceof RegExp &&
			b instanceof RegExp &&
			a.source === b.source &&
			a.flags === b.flags
		);
	}
	if (Array.isArray(a) || Array.isArray(b)) {
		if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) {
			return false;
		}
		for (let i = 0; i < a.length; i++) {
			if (!samePlainText(a[i], b[i])) return false;
		}
		return true;
	}
	if (key === "type" && "label" in a && "label" in b) {
		return Object.is(a.label, b.label);
	}
	if ("toJSON" in a || "toJSON" in b) return false;
	const names = /** @type {(keyof T)[]} */ (Object.keys(a));
	const others = Object.keys(b);
	if (names.length !== others.length) return false;
	for (let i = 0; i < names.length; i++) {
		const name = names[i];
		if (name !== others[i] || !samePlainText(a[name], b[name], name)) {
			return false;
		}
	}
	return true;
};

/**
 * What {@link plainText} writes, as plain data.
 * @template T
 * @param {T} value what to convert
 * @returns {PlainData} the plain data
 */
const plain = (value) => JSON.parse(plainText(value));

/**
 * Every column of a tree up to what it holds, so two trees compare by value.
 * @param {SyntaxTree} tree the tree
 * @returns {(TreeValue | undefined)[][]} them as arrays
 */
const treeColumns = (tree) => [
	...[tree._types, tree._starts, tree._ends, tree._flags, tree._bases].map(
		(column) => [...column.subarray(0, tree._nodeCount + 1)]
	),
	[...tree._slots.subarray(0, tree._slotTop)],
	[...tree._listStarts.subarray(1, tree._listCount + 1)],
	[...tree._listLengths.subarray(1, tree._listCount + 1)],
	[...tree._listItems.subarray(0, tree._listItemTop)],
	tree._values.slice(0, tree._valueCount)
];

/**
 * @param {EstreeField} value an ESTree object or one of its fields
 * @returns {EstreeField} a copy in plain objects and arrays, every field read
 */
const copyOf = (value) => {
	if (value === null || typeof value !== "object") return value;
	if (value instanceof RegExp) return value;
	if (Array.isArray(value)) {
		return /** @type {EstreeSource[]} */ (value.map(copyOf));
	}
	const node = /** @type {EstreeSource} */ (value);
	const copy = /** @type {EstreeSource} */ ({});
	for (const key in node) copy[key] = copyOf(node[key]);
	return copy;
};

module.exports = {
	copyOf,
	estree,
	parse,
	parseEstree,
	plain,
	plainText,
	samePlainText,
	treeColumns
};
