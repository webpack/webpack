"use strict";

const nodeModule = require("module");
const { parser, scopes } = require("../../../lib/javascript/syntax");
const { blankTypeScript } = require("../../../lib/typescript/blankTypeScript");
const { PrintContext } = require("../../../lib/util/SourceProcessor");
const {
	fixture,
	fixtures,
	snapshotEntries,
	snapshotText,
	syntaxTreeText,
	unexplained
} = require("../../helpers/fixture");
const {
	describeFixtures,
	errorText,
	treeFindings
} = require("../../helpers/javascriptInvariants");
const { plain } = require("../../helpers/javascriptParse");
const { invariantFindings } = require("../../helpers/syntaxInvariants");
const { purityRelation } = require("../../helpers/syntaxInvariants/relations");
const typescript = require("../../helpers/syntaxInvariants/typescript");
const {
	normalizeTree,
	supportsTypescriptEstree,
	typescriptEstree
} = require("../../helpers/typescriptEstree");

/** @import { JsonObject, JsonValue } from "../../../lib/fs/fs.js" */

// The relation Node.js's type stripping holds, which only this file asks.
const NODE_RELATION = "node";
const NODE_MAJOR = Number.parseInt(process.versions.node, 10);

const ENTRIES = fixtures("typescript");

// The fixtures either parser refuses: typescript-eslint checks more of
// TypeScript's grammar than its syntax, and TypeScript reads past a line break
// before an arrow and `interface` as a module's name.
const REFUSED = [
	"as-and-satisfies: refused by typescript-eslint",
	"conditional-contexts-and-closing-angles: refused by typescript-eslint",
	"declare-class-extends-operands: refused by typescript-eslint",
	"declare-initializers-and-patterns: refused by typescript-eslint",
	"esbuild-type-parameters: refused by both",
	"import-type-forms: refused by typescript-eslint",
	"invalid-abstract-property-initializer: refused by both",
	"invalid-as-before-regexp: refused by both",
	"invalid-async-line-break-before-arrow: refused by webpack",
	"invalid-call-of-generic-async-arrow: refused by both",
	"invalid-declare-class-without-body: refused by both",
	"invalid-declare-class-without-body-or-heritage: refused by both",
	"invalid-declare-enum-without-body: refused by both",
	"invalid-line-break-before-arrow: refused by webpack",
	"invalid-member-of-generic-async-arrow: refused by both",
	"invalid-object-method-optional: refused by both",
	"invalid-pattern-without-initializer: refused by webpack",
	"invalid-return-type-closes-angle: refused by both",
	"invalid-return-type-closes-early: refused by both",
	"invalid-type: refused by both",
	"namespace-declarations-parted-from-names: refused by both",
	"unsupported-namespace-with-parted-interface: refused by webpack"
];

/**
 * Node.js's type stripping, which webpack's `typescript` option skips what
 * it removes; absent before Node.js 22.13.
 * @type {((code: string) => string) | undefined}
 */
const stripTypeScriptTypes =
	/** @type {{ stripTypeScriptTypes?: (code: string) => string }} */ (
		nodeModule
	).stripTypeScriptTypes;

/**
 * @typedef {object} Read
 * @property {JsonObject=} tree the program as plain ESTree data
 * @property {string=} code the first parse error's code, where the parse refuses
 */

/**
 * @param {string} source what to parse, as a module
 * @param {boolean | "strip"} typescript whether TypeScript's syntax is read, `"strip"` to skip its types
 * @param {number[]=} typeRanges where the skipped syntax is collected
 * @returns {Read} the tree, or the code of the first error
 */
const read = (source, typescript, typeRanges) => {
	/** @type {string | undefined} */
	let code;
	const program = parser.parseProgram(source, 0, {
		typescript,
		typeRanges,
		parseError: (input, errorCode) => {
			if (code === undefined) code = errorCode;
		}
	});
	if (program === undefined || code !== undefined) return { code };
	return {
		tree: /** @type {JsonObject} */ (plain(parser.toEstreeObject(program)))
	};
};

/**
 * A tree as one line: each node's type and start, then its scalar fields
 * and its children by key.
 * @param {JsonValue | undefined} value a plain node, a list of them or a scalar
 * @returns {string} its text
 */
const treeText = (value) => {
	if (Array.isArray(value)) return `[${value.map(treeText).join(",")}]`;
	if (value === null || typeof value !== "object") return JSON.stringify(value);
	const node = value;
	if (typeof node.type !== "string") return JSON.stringify(node);
	/** @type {string[]} */
	const fields = [];
	for (const key of Object.keys(node)) {
		if (["type", "start", "end"].includes(key)) continue;
		fields.push(`${key}=${treeText(node[key])}`);
	}
	return `${node.type}[${node.start},${node.end}](${fields.join(" ")})`;
};

/**
 * @param {JsonValue | undefined} value a plain tree
 * @param {(node: JsonObject) => void} visit called on each node
 * @returns {void}
 */
const eachNode = (value, visit) => {
	if (Array.isArray(value)) {
		for (const item of value) eachNode(item, visit);
	} else if (value !== null && typeof value === "object") {
		const node = value;
		if (typeof node.type === "string") visit(node);
		for (const key of Object.keys(node)) eachNode(node[key], visit);
	}
};

/**
 * The tree parsed from Node.js's output, where it wrote a `;` the source
 * does not have there (at an ASI hazard after a skipped statement, or after
 * an assertion): those empty statements, absent from ours, are dropped, and
 * a statement ending at such a `;` ends where ours does, so ends are not
 * compared.
 * @param {string} source the TypeScript source
 * @param {string} stripped Node.js's output
 * @param {JsonObject} expected the tree of Node.js's output
 * @param {JsonObject} actual our tree
 * @returns {[JsonValue, JsonValue]} the two trees to compare
 */
const comparable = (source, stripped, expected, actual) => {
	/** @type {Set<JsonValue | undefined>} */
	const ours = new Set();
	eachNode(actual, (node) => {
		if (node.type === "EmptyStatement") ours.add(node.start);
	});
	let written = false;
	for (let i = 0; i < source.length; i++) {
		if (stripped[i] !== source[i] && /\S/.test(stripped[i])) written = true;
	}
	/**
	 * @param {string} key a field
	 * @param {JsonValue} value its value
	 * @returns {JsonValue | undefined} the value compared
	 */
	const replacer = (key, value) => {
		if (written && key === "end") return undefined;
		if (!Array.isArray(value)) return value;
		return value.filter(
			(item) =>
				!(
					item !== null &&
					typeof item === "object" &&
					!Array.isArray(item) &&
					item.type === "EmptyStatement"
				) || ours.has(item.start)
		);
	};
	// a dropped empty statement moves the end of the one before it
	if (JSON.stringify(expected) !== JSON.stringify(expected, replacer)) {
		written = true;
	}
	return [
		JSON.parse(JSON.stringify(expected, replacer)),
		JSON.parse(JSON.stringify(actual, replacer))
	];
};

describe("TypeScript fixtures", () => {
	for (const { name, dir, source, expected: allowed } of ENTRIES) {
		describe(name, () => {
			it("blanks into the JavaScript its tree reads", () => {
				/** @type {number[]} */
				const typeRanges = [];
				const actual = read(source, "strip", typeRanges);
				if (actual.tree === undefined) return;
				const blanked = blankTypeScript(source, typeRanges);
				expect(blanked).toHaveLength(source.length);
				const expected = read(blanked, false);
				expect(expected.code).toBeUndefined();
				const [left, right] = comparable(
					source,
					blanked,
					/** @type {JsonObject} */ (expected.tree),
					actual.tree
				);
				expect(treeText(right)).toBe(treeText(left));
			});

			it("blanks", () => {
				const blanked = typescript.blank(source);
				if (blanked !== null) {
					snapshotEntries(dir, [["code", snapshotText(blanked.code)]]);
					return;
				}
				/** @type {string[]} */
				const errors = [];
				parser.parseProgram(source, 0, {
					typescript: "strip",
					parseError: (input, code, start, end, severity) => {
						errors.push(errorText(severity, start, end, code));
					}
				});
				expect(errors).not.toEqual([]);
				snapshotEntries(dir, [["errors", errors.join(" ")]]);
			});

			it("writes its tree children first, alike from ESTree objects", () => {
				if (typescript.blank(source) === null) return;
				expect(treeFindings(source, typescript.GOAL)).toEqual([]);
			});

			it("writes a full tree alike from ESTree objects", () => {
				if (typescript.fullTree.spans(source) === null) return;
				expect(treeFindings(source, typescript.FULL_GOAL)).toEqual([]);
			});

			it("reads a full tree back from its ESTree objects", () => {
				if (typescript.fullTree.spans(source) === null) return;
				const { tree } = read(source, true);
				const estree = /** @type {import("estree").Program} */ (
					parser.toEstreeObject(
						parser.parseProgram(source, 0, { typescript: true })
					)
				);
				// a list a plugin sets makes a long program written again too
				estree.body = [...estree.body];
				const program = parser.fromEstreeObject(estree, source, {
					typescript: true
				});
				expect(plain(parser.toEstreeObject(program))).toEqual(tree);
			});

			it("holds the parser's invariants", () => {
				expect(
					unexplained(
						invariantFindings(typescript, [[name, source]]),
						[],
						source
					)
				).toEqual([]);
			});

			it("writes TypeScript's nodes", () => {
				/** @type {string[]} */
				const errors = [];
				const program = parser.parseProgram(source, 0, {
					typescript: true,
					parseError: (input, code, start, end, severity) => {
						errors.push(errorText(severity, start, end, code));
					}
				});
				snapshotEntries(dir, [
					[
						"tree",
						program === undefined ? "" : syntaxTreeText(parser, [program])
					],
					["errors", errors.join(" ")]
				]);
			});

			it("holds the invariants of a full tree", () => {
				expect(
					unexplained(
						invariantFindings(typescript.fullTree, [[name, source]]),
						[],
						source
					)
				).toEqual([]);
			});

			(stripTypeScriptTypes === undefined ? it.skip : it)(
				"is read as Node.js strips it",
				() => {
					const strip = /** @type {(code: string) => string} */ (
						stripTypeScriptTypes
					);
					const actual = read(source, "strip");
					/** @type {string | undefined} */
					let stripped;
					/** @type {string | undefined} */
					let refusal;
					try {
						stripped = strip(source);
					} catch (error) {
						const { code, message } = /** @type {Error & { code: string }} */ (
							error
						);
						// Node.js 26 calls an assertion it cannot strip invalid
						refusal = message.includes("after type erasure")
							? "ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX"
							: code;
					}
					/** @type {string | undefined} */
					let difference;
					// both trees as text, where they differ
					let expectedText = "";
					let actualText = "";
					if (refusal !== undefined) {
						// syntax Node.js reads but does not strip is refused as such
						if (actual.code === undefined) {
							difference = `Node.js refuses it (${refusal})`;
						} else if (
							(refusal === "ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX") !==
							(actual.code === "unsupported-typescript-syntax")
						) {
							difference = `refused as ${actual.code}, Node.js as ${refusal}`;
						}
					} else {
						const expected = read(/** @type {string} */ (stripped), false);
						if (expected.tree === undefined) {
							difference = `Node.js writes no JavaScript (${expected.code})`;
						} else if (actual.tree === undefined) {
							difference = `refused (${actual.code})`;
						} else {
							const [left, right] = comparable(
								source,
								/** @type {string} */ (stripped),
								expected.tree,
								actual.tree
							);
							expectedText = treeText(left);
							actualText = treeText(right);
							if (expectedText !== actualText) {
								difference = "the trees differ";
							}
						}
					}
					const known = allowed.find(
						({ relation, nodeBefore }) =>
							relation === NODE_RELATION &&
							(nodeBefore === undefined || NODE_MAJOR < nodeBefore)
					);
					if (known === undefined) {
						expect(actualText).toBe(expectedText);
						expect(difference).toBeUndefined();
					} else {
						// a difference that went away leaves its entry stale
						// the difference it names, which a stale entry no longer shows
						expect(difference).toContain(
							/** @type {string} */ (known.contains)
						);
					}
				}
			);
		});
	}

	(supportsTypescriptEstree() ? it : it.skip)(
		"writes the trees typescript-eslint does",
		() => {
			const trees = typescriptEstree(ENTRIES.map(({ source }) => source));
			/** @type {string[]} */
			const refused = [];
			for (const [index, { name, source }] of ENTRIES.entries()) {
				const { tree } = read(source, true);
				const expected = trees[index];
				if (tree === undefined || expected === null) {
					refused.push(
						`${name}: refused by ${tree !== undefined ? "typescript-eslint" : expected !== null ? "webpack" : "both"}`
					);
					continue;
				}
				expect({ name, body: normalizeTree(tree.body) }).toEqual({
					name,
					body: normalizeTree(expected.body)
				});
			}
			expect(refused).toEqual(REFUSED);
		},
		60000
	);

	it("walks a full tree as any other, and refuses to print it", () => {
		const { Field, NodeType } = parser;
		const source = fixture("typescript", "enums-and-namespaces");
		const program = parser.parseProgram(source, 0, { typescript: true });
		const tree =
			/** @type {import("../../../lib/javascript/syntax-parser").SyntaxTree} */ (
				parser.takeParsedTree()
			);
		/** @type {string[]} */
		const names = [];
		/** @type {import("../../../lib/javascript/syntax-parser").JavascriptVisitors} */
		const visitors = [];
		visitors[NodeType.TSEnumMember] = {
			enter: [
				(path) => {
					names.push(path.source(path.field(0, Field.id)));
				}
			],
			exit: []
		};
		parser.walkSyntaxTree(tree, program, source, visitors);
		expect(() =>
			parser.walkSyntaxTree(
				tree,
				program,
				source,
				[],
				/** @type {import("../../../lib/javascript/syntax-parser").JavascriptPrintContext} */ (
					new PrintContext({ mode: "minify" }, () => "")
				)
			)
		).toThrow(/no print writes a full TypeScript tree/);
		tree.release();
		expect(names).toEqual([
			"Up",
			"Down",
			'"left-hand"',
			"Right",
			"None",
			"All",
			"A",
			"A"
		]);
	});

	it("reads no scopes of a full tree", () => {
		expect(() =>
			parser.parseProgram(fixture("typescript", "plain-javascript"), 0, {
				typescript: true,
				scopes: true
			})
		).toThrow(/reads no scopes of a full TypeScript tree/);
		const program = parser.parseProgram(
			fixture("typescript", "enums-and-namespaces"),
			0,
			{ typescript: true }
		);
		expect(() => scopes.analyzeScope(program)).toThrow(
			/reads no scopes of a full TypeScript tree/
		);
	});

	it("keeps a full tree whose ESTree objects nothing read", () => {
		const source = fixture("typescript", "class-members-in-full").repeat(20);
		const program = parser.parseProgram(source, 0, { typescript: true });
		const estree = parser.toEstreeObject(program);
		if (estree === null) throw new Error("Missing TypeScript program");
		expect(parser.fromEstreeObject(estree, source, { typescript: true })).toBe(
			program
		);
	});

	it("keeps the ESTree objects of a released tree", () => {
		const source = fixture("typescript", "class-members-in-full");
		const before = read(source, true);
		const program = parser.parseProgram(source, 0, { typescript: true });
		const estree = parser.toEstreeObject(program);
		parser.parseProgram(fixture("typescript", "plain-javascript"));
		expect(plain(estree)).toEqual(before.tree);
	});

	it("reads each fixture alike between all the others", () => {
		const { reports } = purityRelation(
			ENTRIES.map(({ name, source }) => ({
				what: name,
				digest: () => typescript.digest(source)
			}))
		);
		expect(reports.map((report) => report.repro)).toEqual([]);
	});

	it("reads JavaScript the same with the option as without it", () => {
		const source = fixture("typescript", "plain-javascript");
		expect(read(source, "strip")).toEqual(read(source, false));
	});

	it("refuses TypeScript without the option", () => {
		expect(read(fixture("typescript", "interfaces"), false).code).toBe(
			"unexpected-reserved-word"
		);
		expect(
			read(fixture("typescript", "variable-annotations"), false).code
		).toBe("unexpected-token");
	});
});

// The JavaScript each fixture blanks into is what a build goes on to print, so
// it is held to everything a JavaScript fixture is.
/** @type {import("../../helpers/javascriptInvariants").JavascriptEntry[]} */
const blanked = [];
for (const entry of ENTRIES) {
	const result = typescript.blank(entry.source);
	if (result === null) continue;
	blanked.push({
		...entry,
		source: result.code,
		written: entry.source,
		reading: { typescript: "strip" },
		expected: entry.expected.filter(
			({ relation }) => relation !== NODE_RELATION
		)
	});
}
describeFixtures(blanked, "TypeScript, blanked — invariants");
