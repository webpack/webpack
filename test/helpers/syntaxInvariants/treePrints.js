/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { SourceProcessor, parser } = require("../../../lib/javascript/syntax");
const { plain } = require("../javascriptParse");
const { mapReports } = require("./sourceMaps");

/** @import { JsonObject, JsonValue } from "../../../lib/fs/fs.js" */
/** @import { Report } from "./relations.js" */

/** @typedef {{ typescript?: boolean | "strip", jsx?: boolean }} TreeGoal what a source holds beside JavaScript */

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
 * @param {string} text a module
 * @param {TreeGoal} goal what it is read as
 * @returns {Map<number, string>} the names a map holds a place of, by where they start
 */
const mappedNames = (text, { typescript, jsx }) => {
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
		.process(text, { typescript, jsx });
	return names;
};

/**
 * @param {string} code a print
 * @param {string} source its source
 * @param {TreeGoal} goal what both are read as
 * @returns {string[]} the names a map holds a place of, which each of the two spells once
 */
const mapAnchors = (code, source, goal) => {
	const read = [code, source].map((text) => ({
		text,
		names: mappedNames(text, goal)
	}));
	return [...new Set(read[0].names.values())].filter((name) =>
		read.every(
			({ text, names }) =>
				text.split(name).length === 2 && names.get(text.indexOf(name)) === name
		)
	);
};

/**
 * What an element's text shows, as JSX compilers read it: a line's edges are
 * trimmed but where the text starts and ends, and the lines left joined by a space.
 * @param {string} raw the text as written
 * @returns {string} what shows of it
 */
const shownText = (raw) => {
	const lines = raw.split(/\r\n|[\n\r]/);
	return lines
		.map((line, i) => {
			if (i !== 0) line = line.replace(/^[ \t]+/, "");
			return i === lines.length - 1 ? line : line.replace(/[ \t]+$/, "");
		})
		.filter((line) => line !== "")
		.join(" ");
};

/**
 * @param {JsonValue[]} children an element's children
 * @param {boolean} joins whether text parted by `{" "}` is one text, as a print that lays lines out has it
 * @param {"raw" | "value"} spelling whether lines are trimmed as written, or once entities are read: compilers do either
 * @returns {JsonValue[]} what shows of them, each text as a string
 */
const shownChildren = (children, joins, spelling) => {
	/** @type {JsonValue[]} */
	const shown = [];
	for (const child of children) {
		const node = /** @type {JsonObject} */ (child);
		const { type, expression } = node;
		const text =
			type === "JSXText"
				? shownText(String(node[spelling]))
				: joins &&
					  type === "JSXExpressionContainer" &&
					  isObject(expression) &&
					  expression.value === " "
					? " "
					: undefined;
		if (text === undefined) {
			shown.push(child);
		} else if (joins && typeof shown[shown.length - 1] === "string") {
			shown[shown.length - 1] += text;
		} else if (text !== "") {
			shown.push(text);
		}
	}
	return shown;
};

/**
 * @param {JsonObject} property an object's property
 * @returns {JsonObject} it, `{ __proto__ }` as the `["__proto__"]: __proto__` a print without shorthands says it by
 */
const ownPrototype = (property) =>
	property.shorthand === true &&
	/** @type {JsonObject} */ (property.key).name === "__proto__"
		? {
				...property,
				computed: true,
				key: { type: "Literal", value: "__proto__" }
			}
		: property;

/**
 * A tree with what every print of it keeps: `() => { return a }` is `() => a`,
 * `(a, b), c` is `a, b, c`, a quoted name is that name, `1e999` is `1/0`, an empty statement nothing.
 * @param {JsonValue} value a plain tree
 * @param {boolean} joins whether text parted by `{" "}` is one text
 * @returns {JsonValue} it, as each print says it
 */
const printedTree = (value, joins) => {
	if (Array.isArray(value)) {
		return value
			.filter((item) => !isObject(item) || item.type !== "EmptyStatement")
			.map((item) => printedTree(item, joins));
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
		return {
			type,
			expressions: sequenceItems(value).map((item) => printedTree(item, joins))
		};
	}
	if (isInfinity(value)) return { type: "Infinity" };
	/** @type {JsonObject} */
	const printed = {};
	for (const key of Object.keys(value)) {
		if (RESPELLED.has(key)) continue;
		if (type === "ObjectExpression" && key === "properties") {
			printed[key] = printedTree(
				/** @type {JsonObject[]} */ (value.properties).map(ownPrototype),
				joins
			);
			continue;
		}
		const field = key === "body" ? body : value[key];
		if (key === "children" && Array.isArray(field)) {
			printed[key] = printedTree(shownChildren(field, joins, "raw"), joins);
			printed.text = shownChildren(field, joins, "value").filter(
				(child) => typeof child === "string"
			);
			continue;
		}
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
			printed[key] = printedTree(/** @type {JsonValue} */ (field), joins);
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
 * @param {string} source a module
 * @param {TreeGoal} goal what it is read as
 * @param {boolean} joins whether text parted by `{" "}` is one text
 * @returns {string} what its tree says, as one line
 */
const treeText = (source, { typescript, jsx }, joins) =>
	JSON.stringify(
		printedTree(
			/** @type {JsonObject} */ (
				plain(
					parser.toEstreeObject(
						parser.parseProgram(source, 0, { typescript, jsx })
					)
				)
			),
			joins
		)
	);

/**
 * @param {string} source a module
 * @param {"beautify" | "minify"} mode the print mode
 * @param {TreeGoal} goal what it is read as
 * @returns {string} its tree's print
 */
const printTree = (source, mode, { typescript, jsx }) =>
	new SourceProcessor().process(source, { mode, typescript, jsx }).code;

/**
 * @param {string} source a TypeScript module
 * @param {TreeGoal} goal what it is read as
 * @returns {string | null} the JavaScript a build prints of it, null where it runs more than its JavaScript
 */
const printStripped = (source, goal) => {
	try {
		return printTree(source, "minify", { ...goal, typescript: "strip" });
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
 * The prints of a tree that holds more than JavaScript: each says what the
 * tree says, types and elements and all, and maps back to its source.
 * @param {TreeGoal} goal what a source is read as
 * @returns {import("./index").SyntaxInvariants["printers"]} what prints a source, nothing where the parser refuses it
 */
const treePrinters = (goal) => (source) => {
	try {
		parser.parseProgram(source, 0, {
			typescript: goal.typescript,
			jsx: goal.jsx
		});
	} catch (err) {
		if (!(err instanceof SyntaxError)) throw err;
		return [];
	}
	return /** @type {("beautify" | "minify")[]} */ (["minify", "beautify"]).map(
		(mode) => {
			const joins = mode === "beautify";
			return {
				name: mode,
				minify: (text) => printTree(text, mode, goal),
				says: (text) => treeText(text, goal, joins),
				keeps: (text, printed) => {
					const stripped =
						goal.typescript === true ? printStripped(text, goal) : null;
					const { code, map } = new SourceProcessor().process(text, {
						mode,
						typescript: goal.typescript,
						jsx: goal.jsx,
						source: "index.ts"
					});
					return [
						...difference("the print with a map differs", printed, code),
						...mapReports(code, map, text, {
							names: true,
							anchors: mapAnchors(code, text, goal)
						}).map((report) => ({
							...report,
							relation: FULL_PRINT_RELATION
						})),
						...difference(
							"the print reads as another tree",
							treeText(text, goal, joins),
							treeText(printed, goal, joins)
						),
						// Laid out, its spaces part into other children.
						...(stripped === null || (joins && goal.jsx)
							? []
							: difference(
									"the print strips to other JavaScript",
									stripped,
									String(printStripped(printed, goal))
								))
					];
				}
			};
		}
	);
};

module.exports = { FULL_PRINT_RELATION, mapAnchors, printTree, treePrinters };
