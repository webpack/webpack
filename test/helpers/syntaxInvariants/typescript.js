/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { SourceProcessor, parser } = require("../../../lib/javascript/syntax");
const { blankTypeScript } = require("../../../lib/typescript/blankTypeScript");
const { plain } = require("../javascriptParse");
const {
	JS_CUTS,
	JS_SLICE_CONTEXTS,
	jsPurityDigest,
	jsSlices,
	jsSpans
} = require("./javascript");
const { cutsAt } = require("./relations");
const { mapReports } = require("./sourceMaps");

/** @import { JsonObject, JsonValue } from "../../../lib/fs/fs.js" */
/** @import { Report } from "./relations.js" */

/** What a build reads TypeScript as, its ranges kept for the relations. */
const GOAL = Object.freeze({
	sourceType: /** @type {"module"} */ ("module"),
	ecmaVersion: /** @type {"latest"} */ ("latest"),
	ranges: true,
	allowHashBang: true,
	typescript: /** @type {"strip"} */ ("strip")
});

/** What reads TypeScript's own nodes into the tree. */
const FULL_GOAL = Object.freeze({
	...GOAL,
	typescript: /** @type {true} */ (true)
});

// Where a type, a type's member or a parameter stands alone.
/** @type {[string, string][]} */
const TS_SLICE_CONTEXTS = [
	...JS_SLICE_CONTEXTS,
	["type A = ", ";"],
	["type A = { ", " }"],
	["type A<", "> = B;"],
	["type A", " = B;"],
	["type A = typeof ", ";"],
	["type A = [", "];"],
	["let a", ";"],
	["a", "();"],
	["function a(", ") {}"],
	["abstract class A { ", " }"],
	["enum A { ", " }"],
	["enum A ", ""],
	["interface A ", ""],
	["class A implements ", " {}"],
	["interface A extends ", " {}"],
	["import a = ", ";"],
	["declare module 'a' ", ""],
	["declare module 'a' { ", " }"]
];

// Where a cut lands inside a type, beside the constructs JavaScript has.
/** @type {[string, RegExp][]} */
const TS_CUTS = [
	["after an annotation's colon", /\w\??:\s/g],
	["in type arguments", /\w</g],
	["in an object type", /:\s*\{/g],
	["in an interface body", /\binterface\b[^{]*\{/g],
	["in a type alias", /\btype\s+\w[^=\n]*=/g],
	["in a union or intersection", /\s[|&]\s/g],
	["after an assertion", /\b(?:as|satisfies)\s/g],
	["in an enum", /\benum\b[^{]*\{/g],
	["in a namespace", /\b(?:namespace|module|global)\b[^{\n]*\{/g]
];

/**
 * @typedef {object} Blanked
 * @property {string} code the JavaScript the source blanks into
 * @property {number[]} ranges what was skipped, three numbers a range
 */

/**
 * @param {string} source a TypeScript module
 * @returns {Blanked | null} what a build prints it from, null where the parser refuses it
 */
const blank = (source) => {
	/** @type {number[]} */
	const ranges = [];
	try {
		parser.parseProgram(source, 0, { ...GOAL, typeRanges: ranges });
	} catch (err) {
		if (!(err instanceof SyntaxError)) throw err;
		return null;
	}
	return { code: blankTypeScript(source, ranges), ranges };
};

/**
 * A source with the `;` and `)` blanking writes in place of the types they
 * stand for, whose nodes' own bytes hold them; every other type stays.
 * @param {string} source a TypeScript module
 * @returns {string | null} that source, null where the parser refuses it
 */
const punctuated = (source) => {
	const blanked = blank(source);
	if (blanked === null) return null;
	/** @type {number[]} */
	const written = [];
	for (let i = 0; i < blanked.ranges.length; i += 3) {
		if (blanked.ranges[i + 2] === 0) continue;
		written.push(...blanked.ranges.slice(i, i + 3));
	}
	return blankTypeScript(source, written);
};

/**
 * Whether what the parse skipped lies in the source, and blanking it changes
 * nothing outside it and keeps every offset and line.
 * @param {string} source a TypeScript module
 * @returns {Report[]} what breaks either
 */
const typeRangeReports = (source) => {
	const blanked = blank(source);
	if (blanked === null) return [];
	const { code, ranges } = blanked;
	/** @type {Report[]} */
	const reports = [];
	/**
	 * @param {string} what what broke
	 * @param {number} start where it starts
	 * @param {number} end where it ends
	 * @returns {void}
	 */
	const report = (what, start, end) => {
		reports.push({
			relation: "type ranges",
			what,
			repro: `    [${start},${end}] ${JSON.stringify(source.slice(start, end))}`
		});
	};
	const skipped = new Uint8Array(source.length);
	for (let i = 0; i < ranges.length; i += 3) {
		const start = ranges[i];
		const end = ranges[i + 1];
		if (start < 0 || start >= end || end > source.length) {
			report("a skipped range is empty or outside the source", start, end);
			continue;
		}
		skipped.fill(1, start, end);
	}
	if (code.length !== source.length) {
		report("blanking moves offsets", 0, source.length);
		return reports;
	}
	for (let at = 0; at < source.length; at++) {
		if (source[at] === code[at]) continue;
		if (skipped[at] === 0) {
			report("blanking changes what was not skipped", at, at + 1);
		} else if (/[\n\r\u2028\u2029]/.test(source[at])) {
			report("blanking drops a line terminator", at, at + 1);
		}
	}
	return reports;
};

/**
 * What the TypeScript reading answers. Its prints, runs and other readings are
 * those of the JavaScript it blanks into, which JavaScript's own answers hold.
 * @type {import("./index").SyntaxInvariants}
 */
const invariants = {
	printers: () => [],
	lifecycle: () => [],
	respellings: () => [],
	spans: (source) => (blank(source) === null ? null : jsSpans(source, GOAL)),
	slices: (source) => {
		const written = punctuated(source);
		const answered = written === null ? null : jsSlices(written, GOAL);
		return answered === null ? null : answered.reports;
	},
	readings: typeRangeReports,
	digest: (source) =>
		jsPurityDigest(source, GOAL, (code) => {
			const blanked = blank(code);
			return blanked === null
				? ""
				: `${blanked.ranges.join(" ")}\n${blanked.code}`;
		}),
	cuts: (source) => cutsAt(source, [...JS_CUTS, ...TS_CUTS])
};

// What a print may spell another way: where a node stands, a literal's and a
// template's source text, and what the parse derives from others.
const RESPELLED = new Set(["start", "end", "raw", "shorthand", "directive"]);

/**
 * @param {JsonValue | undefined} value a field
 * @returns {value is JsonObject} whether it is a node or another object
 */
const isObject = (value) =>
	value !== null && typeof value === "object" && !Array.isArray(value);

/**
 * @param {JsonObject} node a node with a block for a body
 * @returns {JsonObject | undefined} the block's one statement
 */
const onlyStatement = ({ body }) => {
	if (!isObject(body) || body.type !== "BlockStatement") return undefined;
	const statements = body.body;
	return Array.isArray(statements) &&
		statements.length === 1 &&
		isObject(statements[0])
		? statements[0]
		: undefined;
};

/**
 * @param {JsonValue} value an item of a sequence
 * @returns {JsonValue[]} it, or what it holds where it is a sequence too
 */
const sequenceItems = (value) =>
	isObject(value) &&
	value.type === "SequenceExpression" &&
	Array.isArray(value.expressions)
		? value.expressions.flatMap(sequenceItems)
		: [value];

/**
 * @param {JsonObject} node a node
 * @returns {boolean} whether it is a number too big for a double, or `1 / 0`
 */
const isInfinity = ({ type, raw, operator, left, right }) =>
	(type === "Literal" && Number(raw) === Infinity) ||
	(type === "BinaryExpression" &&
		operator === "/" &&
		isObject(left) &&
		left.value === 1 &&
		isObject(right) &&
		right.value === 0);

// The nodes whose names a map may hold no place of.
/** @type {Set<number>} */
const UNMAPPED = new Set([
	parser.NodeType.ExportAllDeclaration,
	parser.NodeType.ExportSpecifier,
	parser.NodeType.ImportSpecifier,
	parser.NodeType.MetaProperty,
	parser.NodeType.TSModuleDeclaration
]);

// The nodes that hold a key.
/** @type {Set<number>} */
const KEYED = new Set([
	parser.NodeType.Property,
	parser.NodeType.PropertyDefinition,
	parser.NodeType.MethodDefinition,
	parser.NodeType.TSAbstractPropertyDefinition,
	parser.NodeType.TSAbstractMethodDefinition,
	parser.NodeType.TSPropertySignature,
	parser.NodeType.TSMethodSignature
]);

/**
 * @param {string} text a TypeScript module
 * @returns {Map<number, string>} the names a map holds a place of, by where they start
 */
const mappedNames = (text) => {
	const { Field, NodeType } = parser;
	/** @type {Map<number, string>} */
	const names = new Map();
	new SourceProcessor()
		.use({
			[NodeType.Identifier]: (path) => {
				const parent = /** @type {number} */ (path.parent);
				const type = path.type(parent);
				// No map holds a place of `b` in `a.b`, a member's key or a module's name.
				if (
					!UNMAPPED.has(type) &&
					(type !== NodeType.MemberExpression ||
						path.field(0, Field.property, parent) !== path.node) &&
					(!KEYED.has(type) || path.field(0, Field.key, parent) !== path.node)
				) {
					names.set(path.start(), path.name());
				}
			}
		})
		.process(text, { typescript: true });
	return names;
};

/**
 * @param {string} code a print
 * @param {string} source its source
 * @returns {string[]} the names a map holds a place of, which each of the two spells once
 */
const mapAnchors = (code, source) => {
	const read = [code, source].map((text) => ({
		text,
		names: mappedNames(text)
	}));
	return [...new Set(read[0].names.values())].filter((name) =>
		read.every(
			({ text, names }) =>
				text.split(name).length === 2 && names.get(text.indexOf(name)) === name
		)
	);
};

/**
 * A tree with what every print of it keeps: `() => { return a }` is `() => a`,
 * `(a, b), c` is `a, b, c`, a quoted name is that name, `1e999` is `1/0`, an empty statement nothing.
 * @param {JsonValue} value a plain tree
 * @returns {JsonValue} it, as each print says it
 */
const printedTree = (value) => {
	if (Array.isArray(value)) {
		return value
			.filter((item) => !isObject(item) || item.type !== "EmptyStatement")
			.map(printedTree);
	}
	if (!isObject(value)) return value;
	const { type } = value;
	let { body } = value;
	const only = onlyStatement(value);
	if (only !== undefined) {
		if (type === "DoWhileStatement") {
			body = only;
		} else if (
			type === "ArrowFunctionExpression" &&
			only.type === "ReturnStatement" &&
			only.argument !== null
		) {
			body = only.argument;
		}
	}
	if (type === "SequenceExpression") {
		return { type, expressions: sequenceItems(value).map(printedTree) };
	}
	if (isInfinity(value)) return { type: "Infinity" };
	/** @type {JsonObject} */
	const printed = {};
	for (const key of Object.keys(value)) {
		if (RESPELLED.has(key)) continue;
		const field = key === "body" ? body : value[key];
		// Whether an arrow's body is an expression, which `body` says.
		if (key === "expression" && typeof field === "boolean") continue;
		if (
			(key === "key" || (key === "id" && type === "TSEnumMember")) &&
			value.computed !== true &&
			isObject(field) &&
			field.type !== "PrivateIdentifier"
		) {
			printed[key] = String(
				field.type === "Identifier"
					? field.name
					: // a bigint names what its digits do
						field.bigint || field.value
			);
		} else {
			printed[key] = printedTree(/** @type {JsonValue} */ (field));
		}
	}
	if (type === "TaggedTemplateExpression") {
		// A tag reads the text as written.
		const { quasis } = /** @type {{ quasis: { value: { raw: string } }[] }} */ (
			/** @type {JsonValue} */ (value.quasi)
		);
		printed.raw = quasis.map((quasi) => quasi.value.raw);
	}
	return printed;
};

/**
 * @param {string} source a TypeScript module
 * @returns {string} what its full tree says, as one line
 */
const fullTreeText = (source) =>
	JSON.stringify(
		printedTree(
			/** @type {JsonObject} */ (
				plain(
					parser.toEstreeObject(
						parser.parseProgram(source, 0, { typescript: true })
					)
				)
			)
		)
	);

/**
 * @param {string} source a TypeScript module
 * @param {"beautify" | "minify"} mode the print mode
 * @returns {string} its full tree's print
 */
const printFullTree = (source, mode) =>
	new SourceProcessor().process(source, { mode, typescript: true }).code;

/**
 * @param {string} source a TypeScript module
 * @returns {string | null} the JavaScript a build prints of it, null where it runs more than its JavaScript
 */
const printStripped = (source) => {
	try {
		return /** @type {{ code: string }} */ (
			new SourceProcessor().process(source, {
				mode: "minify",
				typescript: "strip"
			})
		).code;
	} catch (err) {
		if (!(err instanceof SyntaxError)) throw err;
		return null;
	}
};

/** What a full tree's print is held to, beside the relations of every print. */
const FULL_PRINT_RELATION = "full print";

/**
 * @param {string} what what differs
 * @param {string} expected what the source says
 * @param {string} actual what its print says
 * @returns {Report[]} where the two part, none where they are the same
 */
const difference = (what, expected, actual) => {
	if (expected === actual) return [];
	let at = 0;
	while (expected[at] === actual[at]) at++;
	const from = Math.max(0, at - 60);
	return [
		{
			relation: FULL_PRINT_RELATION,
			what,
			repro: `    ${expected.slice(from, at + 60)}\n    ${actual.slice(from, at + 60)}`
		}
	];
};

/**
 * What a full TypeScript tree answers: its types are nodes, held to all a
 * JavaScript node is, and its prints say what it says, types and all.
 * @type {import("./index").SyntaxInvariants}
 */
const fullTree = {
	printers: (source) => {
		try {
			parser.parseProgram(source, 0, FULL_GOAL);
		} catch (err) {
			if (!(err instanceof SyntaxError)) throw err;
			return [];
		}
		return /** @type {("beautify" | "minify")[]} */ ([
			"minify",
			"beautify"
		]).map((mode) => ({
			name: mode,
			minify: (text) => printFullTree(text, mode),
			says: fullTreeText,
			keeps: (text, printed) => {
				const stripped = printStripped(text);
				const { code, map } = new SourceProcessor().process(text, {
					mode,
					typescript: true,
					source: "index.ts"
				});
				return [
					...difference("the print with a map differs", printed, code),
					...mapReports(code, map, text, {
						names: true,
						anchors: mapAnchors(code, text)
					}).map((report) => ({
						...report,
						relation: FULL_PRINT_RELATION
					})),
					...difference(
						"the print reads as another tree",
						fullTreeText(text),
						fullTreeText(printed)
					),
					...(stripped === null
						? []
						: difference(
								"the print strips to other JavaScript",
								stripped,
								String(printStripped(printed))
							))
				];
			}
		}));
	},
	lifecycle: () => [],
	respellings: () => [],
	spans: (source) => {
		try {
			return jsSpans(source, FULL_GOAL);
		} catch (err) {
			if (!(err instanceof SyntaxError)) throw err;
			return null;
		}
	},
	slices: (source) => {
		const answered = jsSlices(source, FULL_GOAL, TS_SLICE_CONTEXTS);
		return answered === null ? null : answered.reports;
	},
	digest: (source) => jsPurityDigest(source, FULL_GOAL, () => ""),
	cuts: (source) => cutsAt(source, [...JS_CUTS, ...TS_CUTS])
};

module.exports = {
	...invariants,
	FULL_GOAL,
	FULL_PRINT_RELATION,
	GOAL,
	TS_CUTS,
	blank,
	fullTree,
	printFullTree
};
