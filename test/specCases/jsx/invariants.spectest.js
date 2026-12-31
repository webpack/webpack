"use strict";

const acorn = require("acorn");
const jsx = require("acorn-jsx");
const {
	SourceProcessor,
	compressionPlugin,
	parser,
	scopes
} = require("../../../lib/javascript/syntax");
const { blankTypeScript } = require("../../../lib/typescript/blankTypeScript");
const {
	fixture,
	fixtures,
	saveFixtureSnapshots,
	snapshotEntries,
	snapshotText,
	syntaxTreeText,
	unexplained
} = require("../../helpers/fixture");
const {
	errorText,
	treeFindings
} = require("../../helpers/javascriptInvariants");
const { plain } = require("../../helpers/javascriptParse");
const { invariantFindings } = require("../../helpers/syntaxInvariants");
const {
	JSX_GOAL,
	TSX_GOAL,
	TSX_STRIP_GOAL,
	jsx: jsxInvariants,
	tsx: tsxInvariants
} = require("../../helpers/syntaxInvariants/jsx");
const { purityRelation } = require("../../helpers/syntaxInvariants/relations");
const { printTree } = require("../../helpers/syntaxInvariants/treePrints");
const {
	normalizeTree,
	supportsTypescriptEstree,
	typescriptEstree
} = require("../../helpers/typescriptEstree");

/** @import { JsonObject, JsonValue } from "../../../lib/fs/fs.js" */
/** @import { CollectedComment, JavascriptParseOptions } from "../../../lib/javascript/syntax-parser.js" */

const JSX_ENTRIES = fixtures("jsx");
const TSX_ENTRIES = fixtures("tsx");

// What acorn-jsx reads otherwise: it knows no spread child nor a code point
// past `\uFFFF`, and reads no line break before a statement's `<`.
const READ_OTHERWISE = [
	"after-line-breaks: refused by acorn-jsx",
	"code-points: refused by acorn-jsx",
	"edited-by-a-visitor: refused by acorn-jsx",
	"spread-children: refused by acorn-jsx"
];

const acornJsx = acorn.Parser.extend(jsx());

/**
 * @typedef {object} Read
 * @property {JsonObject | undefined} tree the program as plain ESTree data
 * @property {string} text the tree as text, empty where the parse refuses
 * @property {string} errors each error's code and range
 */

/**
 * @param {string} source what to parse
 * @param {JavascriptParseOptions} options what to read it as
 * @returns {Read} what it reads as
 */
const read = (source, options) => {
	/** @type {string[]} */
	const errors = [];
	const program = parser.parseProgram(source, 0, {
		...options,
		parseError: (input, code, start, end, severity) => {
			errors.push(errorText(severity, start, end, code));
		}
	});
	return {
		tree:
			program === undefined
				? undefined
				: /** @type {JsonObject} */ (plain(parser.toEstreeObject(program))),
		text: program === undefined ? "" : syntaxTreeText(parser, [program]),
		errors: errors.join(" ")
	};
};

// What acorn-jsx writes that ESTree's JSX extension has none of.
const ACORN_ONLY = new Set(["raw", "attributes", "selfClosing"]);

/**
 * @param {JsonValue} value a plain tree of acorn-jsx's
 * @returns {JsonValue} it, less a name's `raw` and a fragment tag's fields
 */
const withoutAcornOnly = (value) => {
	if (Array.isArray(value)) return value.map(withoutAcornOnly);
	if (value === null || typeof value !== "object") return value;
	const { type } = value;
	const bare =
		typeof type === "string" &&
		type.startsWith("JSX") &&
		type !== "JSXText" &&
		type !== "JSXOpeningElement";
	/** @type {JsonObject} */
	const copy = {};
	for (const key of Object.keys(value)) {
		if (bare && ACORN_ONLY.has(key)) continue;
		copy[key] = withoutAcornOnly(/** @type {JsonValue} */ (value[key]));
	}
	return copy;
};

for (const { lang, entries, goal, invariants } of [
	{
		lang: "JSX",
		entries: JSX_ENTRIES,
		goal: JSX_GOAL,
		invariants: jsxInvariants
	},
	{
		lang: "TSX",
		entries: TSX_ENTRIES,
		goal: TSX_GOAL,
		invariants: tsxInvariants
	}
]) {
	describe(`${lang} fixtures`, () => {
		afterAll(saveFixtureSnapshots);

		for (const { name, dir, source } of entries) {
			describe(name, () => {
				it("parses", () => {
					const { text, errors } = read(source, goal);
					expect(text === "").toBe(errors !== "");
					expect(name.startsWith("invalid-")).toBe(errors !== "");
					snapshotEntries(dir, [
						["tree", text],
						["errors", errors]
					]);
				});

				for (const mode of /** @type {("beautify" | "minify")[]} */ ([
					"beautify",
					"minify"
				])) {
					it(`prints ${JSON.stringify({ mode })}`, () => {
						if (invariants.spans(source) === null) return;
						snapshotEntries(dir, [
							["code", snapshotText(printTree(source, mode, goal))]
						]);
					});
				}

				it("writes its tree alike from ESTree objects", () => {
					if (invariants.spans(source) === null) return;
					expect(treeFindings(source, goal)).toEqual([]);
				});

				it("holds the invariants of its tree and prints", () => {
					expect(
						unexplained(
							invariantFindings(invariants, [[name, source]]),
							[],
							source
						)
					).toEqual([]);
				});

				it("reports each token and comment once, in order", () => {
					if (invariants.spans(source) === null) return;
					/** @type {[number, number][]} */
					const ranges = [];
					/** @type {[number, number][]} */
					const reported = [];
					/** @type {CollectedComment[]} */
					const comments = [];
					parser.parseProgram(source, 0, {
						...goal,
						comments,
						onToken: ({ start, end }) => {
							ranges.push([start, end]);
						}
					});
					parser.parseProgram(source, 0, {
						...goal,
						onComment: (block, value, start, end) => {
							reported.push([start, end]);
						}
					});
					const collected = comments.map(
						({ start, end }) => /** @type {[number, number]} */ ([start, end])
					);
					expect(reported).toEqual(collected);
					ranges.push(...collected);
					ranges.sort((a, b) => a[0] - b[0]);
					let at = 0;
					for (const [start, end] of ranges) {
						expect(start).toBeGreaterThanOrEqual(at);
						expect(source.slice(at, start).trim()).toBe("");
						at = end;
					}
					expect(source.slice(at).trim()).toBe("");
				});
			});
		}
	});
}

describe("JSX", () => {
	it("is read as acorn-jsx reads it", () => {
		/** @type {string[]} */
		const otherwise = [];
		for (const { name, source } of JSX_ENTRIES) {
			const { tree } = read(source, JSX_GOAL);
			/** @type {JsonObject | undefined} */
			let expected;
			try {
				expected = /** @type {JsonObject} */ (
					withoutAcornOnly(
						plain(
							acornJsx.parse(source, {
								ecmaVersion: "latest",
								sourceType: "module"
							})
						)
					)
				);
			} catch (err) {
				if (!(err instanceof SyntaxError)) throw err;
			}
			if ((tree === undefined) !== (expected === undefined)) {
				otherwise.push(
					`${name}: refused by ${tree === undefined ? "webpack" : "acorn-jsx"}`
				);
				continue;
			}
			expect({ name, tree }).toEqual({ name, tree: expected });
		}
		expect(otherwise).toEqual(READ_OTHERWISE);
	});

	it("is no syntax of a parse without the option", () => {
		for (const typescript of [false, true]) {
			const { errors } = read(fixture("jsx", "elements"), { typescript });
			expect(errors).toContain("unexpected-token");
		}
	});

	it("changes no source without it", () => {
		for (const { name, source } of fixtures("typescript")) {
			// `<T>x` and `<T>(x) => x` are none of a `.tsx` file's syntax
			if (/(?:^|[^\w\s])\s*<\s*(?!const\b)\w|async\s*</m.test(source)) continue;
			for (const typescript of /** @type {(true | "strip")[]} */ ([
				true,
				"strip"
			])) {
				expect({
					name,
					read: read(source, { typescript, jsx: true })
				}).toEqual({ name, read: read(source, { typescript }) });
			}
		}
	});

	it("reads the components its elements name", () => {
		const log = new scopes.ScopeLog();
		const program = parser.parseProgram(fixture("jsx", "scopes"), 0, {
			jsx: true,
			scopes: log
		});
		const { unresolvedReferences } = scopes.analyzeScope(program);
		expect(
			unresolvedReferences.map(({ identifier }) => identifier.name).sort()
		).toEqual(["Unresolved", "unresolved"]);
	});

	it("is walked as any other node", () => {
		const { Field, NodeType } = parser;
		const source = fixture("jsx", "names");
		const program = parser.parseProgram(source, 0, { jsx: true });
		const tree =
			/** @type {import("../../../lib/javascript/syntax-parser").SyntaxTree} */ (
				parser.takeParsedTree()
			);
		/** @type {string[]} */
		const names = [];
		/** @type {import("../../../lib/javascript/syntax-parser").JavascriptVisitors} */
		const visitors = [];
		visitors[NodeType.JSXOpeningElement] = {
			enter: [
				(path) => {
					names.push(path.source(path.field(0, Field.name)));
				}
			],
			exit: []
		};
		parser.walkSyntaxTree(tree, program, source, visitors);
		tree.release();
		expect(names).toEqual([
			"a.b.c",
			"A . B",
			"this.b",
			"this",
			"a:b",
			"class",
			"new",
			"a-b-",
			"\u00E9a"
		]);
	});

	it("prints a kept tree", () => {
		const source = fixture("jsx", "elements");
		const { tree } = new SourceProcessor().process(source, {
			jsx: true,
			tree: true
		});
		expect(new SourceProcessor().process(tree, { mode: "beautify" }).code).toBe(
			printTree(source, "beautify", JSX_GOAL)
		);
	});

	it("prints elements a visitor edits", () => {
		const { NodeType } = parser;
		const source = fixture("jsx", "in-conditionals");
		const processor = new SourceProcessor().use({
			[NodeType.JSXElement]: (path) => {
				if (path.source() === "<e />") path.replaceWith("a < <b c='d' />");
			}
		});
		expect(processor.process(source, { mode: "minify", jsx: true }).code).toBe(
			printTree(source, "minify", JSX_GOAL).replace("<e/>", 'a< <b c="d"/>')
		);
	});

	it("prints edits of the expressions elements hold", () => {
		const { NodeType } = parser;
		/** @type {Record<string, string>} */
		const replacements = { e: "i < <j />", f: "(k, <></>)", g: "'l'" };
		const processor = new SourceProcessor().use({
			[NodeType.Identifier]: (path) => {
				const replacement = replacements[path.source()];
				if (replacement !== undefined) path.replaceWith(replacement);
			},
			[NodeType.JSXEmptyExpression]: (path) => {
				path.replaceWith("m");
			}
		});
		const source = fixture("jsx", "edited-by-a-visitor");
		expect(processor.process(source, { mode: "minify", jsx: true }).code).toBe(
			'const a=<b c="d"{...i< <j/>}>text {(k,<></>)}{m}{..."l"}<h/></b>;'
		);
	});

	it("refuses an edit of an element's name, attributes and children", () => {
		const { NodeType } = parser;
		const source = fixture("jsx", "edited-by-a-visitor");
		for (const [type, holder] of /** @type {const} */ ([
			[NodeType.JSXIdentifier, "JSXOpeningElement"],
			[NodeType.JSXAttribute, "JSXOpeningElement"],
			[NodeType.Literal, "JSXAttribute"],
			[NodeType.JSXText, "JSXElement"]
		])) {
			for (const edit of /** @type {("remove" | "replaceWith")[]} */ ([
				"remove",
				"replaceWith"
			])) {
				/** @type {import("../../../lib/javascript/JavascriptSourceProcessor").JavascriptVisitorMap} */
				const visitors = {
					[type]: (path) => {
						if (edit === "remove") path.remove();
						else path.replaceWith("n");
					}
				};
				const processor = new SourceProcessor().use(visitors);
				expect(() =>
					processor.process(source, { mode: "minify", jsx: true })
				).toThrow(`a ${holder} takes no edit yet`);
			}
		}
	});

	it("refuses an edit of an element's name or flag alone", () => {
		const { Flag, NodeType } = parser;
		const source = fixture("jsx", "edited-by-a-visitor");
		const renaming = new SourceProcessor().use({
			[NodeType.JSXIdentifier]: (path) => {
				path.setName("n");
			}
		});
		const opening = new SourceProcessor().use({
			[NodeType.JSXOpeningElement]: (path) => {
				path.setFlag(Flag.selfClosing, true);
			}
		});
		const options = /** @type {const} */ ({ mode: "minify", jsx: true });
		expect(() => renaming.process(source, options)).toThrow(
			"a JSXIdentifier takes no edit yet"
		);
		expect(() => opening.process(source, options)).toThrow(
			"a JSXOpeningElement takes no edit yet"
		);
	});

	it("tells a line break after a spelled-out space from a space", () => {
		const source = fixture("jsx", "printed-whitespace");
		const joined = source.replace(/(&#x20;)\s+/, "$1 ");
		for (const { says } of jsxInvariants.printers(source)) {
			expect(says(joined)).not.toBe(says(source));
		}
	});

	it("reads no element a visitor puts into JavaScript", () => {
		const processor = new SourceProcessor().use({
			[parser.NodeType.Literal]: (path) => {
				path.replaceWith("<a />");
			}
		});
		const source = fixture("typescript", "plain-javascript");
		expect(() => processor.process(source, { mode: "minify" })).toThrow(
			/Unexpected token/
		);
	});

	it("refuses a minify option or plugin", () => {
		const source = fixture("jsx", "elements");
		const message = /A JSX source prints with no minify option or plugin yet/;
		const options = /** @type {const} */ ({ mode: "minify", jsx: true });
		const { tree } = new SourceProcessor().process(source, {
			jsx: true,
			tree: true
		});
		for (const print of [
			() =>
				new SourceProcessor().use(compressionPlugin).process(source, options),
			() =>
				new SourceProcessor().process(source, { ...options, compress: false }),
			() =>
				new SourceProcessor()
					.use(compressionPlugin)
					.process(tree, { mode: "minify" })
		]) {
			expect(print).toThrow(message);
		}
	});

	it("reads each source alike among all the others", () => {
		for (const [invariants, entries] of /** @type {const} */ ([
			[jsxInvariants, JSX_ENTRIES],
			[tsxInvariants, TSX_ENTRIES]
		])) {
			const { reports } = purityRelation(
				entries.map(({ name, source }) => ({
					what: name,
					digest: () => invariants.digest(source)
				}))
			);
			expect(reports.map((report) => report.repro)).toEqual([]);
		}
	});
});

describe("TSX", () => {
	for (const { name, source } of TSX_ENTRIES) {
		it(`blanks ${name} into the JSX its tree reads`, () => {
			/** @type {number[]} */
			const typeRanges = [];
			const stripped = read(source, { ...TSX_STRIP_GOAL, typeRanges });
			if (name.startsWith("unsupported-")) {
				expect(stripped.errors).toContain("unsupported-typescript-syntax");
				return;
			}
			expect(stripped.errors !== "").toBe(name.startsWith("invalid-"));
			if (stripped.tree === undefined) return;
			const blanked = read(blankTypeScript(source, typeRanges), JSX_GOAL);
			expect(blanked.errors).toBe("");
			/**
			 * @param {JsonObject} tree a program
			 * @returns {JsonObject} it less the empty statements a type leaves
			 */
			const comparable = (tree) => ({
				...tree,
				body: /** @type {JsonObject[]} */ (tree.body).filter(
					({ type }) => type !== "EmptyStatement"
				)
			});
			expect(comparable(stripped.tree)).toEqual(
				comparable(/** @type {JsonObject} */ (blanked.tree))
			);
			expect(treeFindings(source, TSX_STRIP_GOAL)).toEqual([]);
		});
	}

	(supportsTypescriptEstree() ? it : it.skip)(
		"is read as typescript-eslint reads it",
		() => {
			const trees = typescriptEstree(
				TSX_ENTRIES.map(({ source }) => source),
				true
			);
			for (const [index, { name, source }] of TSX_ENTRIES.entries()) {
				const { tree } = read(source, TSX_GOAL);
				const expected = trees[index];
				expect({
					name,
					body: tree === undefined ? null : normalizeTree(tree.body)
				}).toEqual({
					name,
					body: expected === null ? null : normalizeTree(expected.body)
				});
			}
		},
		60000
	);
});
