"use strict";

const acorn = require("acorn");
const jsx = require("acorn-jsx");
const {
	SourceProcessor,
	compressionPlugin,
	jsxPlugin,
	manglePlugin,
	parser,
	scopes
} = require("../../../lib/javascript/syntax");
const { blankTypeScript } = require("../../../lib/typescript/blankTypeScript");
const { babelJsx, supportsBabel } = require("../../helpers/babelJsx");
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
const { mapReports } = require("../../helpers/syntaxInvariants/sourceMaps");
const {
	mapAnchors,
	printTree
} = require("../../helpers/syntaxInvariants/treePrints");
const {
	normalizeTree,
	supportsTypescriptEstree,
	typescriptEstree
} = require("../../helpers/typescriptEstree");

/** @import { JsonObject, JsonValue } from "../../../lib/fs/fs.js" */
/** @import { JsxPluginOptions } from "../../../lib/javascript/syntax-jsx-plugin.js" */
/** @import { EstreeParseOptions } from "../../helpers/javascriptParse.js" */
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

// What the elements of each fixture turn into, its print and its options.
/** @type {{ mode: "beautify" | "minify", options: JsxPluginOptions }[]} */
const CALLS = [
	{ mode: "beautify", options: { throwIfNamespace: false } },
	{ mode: "minify", options: { runtime: "classic", throwIfNamespace: false } },
	{ mode: "minify", options: { development: true, throwIfNamespace: false } }
];

/**
 * @param {string} source a module
 * @param {"beautify" | "minify"} mode the print mode
 * @param {EstreeParseOptions} goal what it is read as
 * @param {JsxPluginOptions=} options what its elements turn into
 * @returns {string} its print, each element a call
 */
const printCalls = (source, mode, { typescript, jsx }, options) =>
	new SourceProcessor()
		.use(jsxPlugin(options))
		.process(source, { mode, typescript, jsx }).code;

/**
 * @param {() => string} print a print
 * @returns {string} it, or the error it throws
 */
const printOrError = (print) => {
	try {
		return print();
	} catch (err) {
		if (!(err instanceof SyntaxError)) throw err;
		return `${err.name}: ${err.message}`;
	}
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

				for (const { mode, options } of CALLS) {
					it(`turns into calls ${JSON.stringify({ mode, ...options })}`, () => {
						if (invariants.spans(source) === null) return;
						snapshotEntries(dir, [
							[
								"code",
								snapshotText(
									printOrError(() => printCalls(source, mode, goal, options))
								)
							]
						]);
					});
				}

				it("turns into calls that read as JavaScript, mapped to its source", () => {
					if (invariants.spans(source) === null) return;
					const { typescript, jsx } = /** @type {EstreeParseOptions} */ (goal);
					for (const { options } of CALLS) {
						/** @type {string[]} */
						const trees = [];
						for (const mode of /** @type {("beautify" | "minify")[]} */ ([
							"beautify",
							"minify"
						])) {
							const printed = printOrError(() =>
								printCalls(source, mode, goal, options)
							);
							if (printed.startsWith("SyntaxError: ")) continue;
							const { code, map } = new SourceProcessor()
								.use(jsxPlugin(options))
								.process(source, {
									mode,
									typescript,
									jsx,
									source: "index.jsx"
								});
							expect(code).toBe(printed);
							const visited = new SourceProcessor()
								.use([
									jsxPlugin(options),
									{ [parser.NodeType.Program]: () => {} }
								])
								.process(source, { mode, typescript, jsx }).code;
							// A visited `<` may keep parentheses, for the edits to come.
							expect(printTree(visited, "minify", { typescript })).toBe(
								printTree(printed, "minify", { typescript })
							);
							expect(
								mapReports(code, map, source, {
									names: false,
									anchors: mapAnchors(code, source, goal)
								})
							).toEqual([]);
							// Read without `jsx`, an element would be refused.
							trees.push(printTree(printed, "minify", { typescript }));
						}
						expect(trees[1]).toBe(trees[0]);
					}
				});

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

	it("refuses a minify option or plugin beside its plugin", () => {
		const source = fixture("jsx", "elements");
		const options = /** @type {const} */ ({ mode: "minify", jsx: true });
		for (const print of [
			() =>
				new SourceProcessor()
					.use([jsxPlugin(), manglePlugin])
					.process(source, options),
			() =>
				new SourceProcessor()
					.use(jsxPlugin())
					.process(source, { ...options, compress: false })
		]) {
			expect(print).toThrow(
				"A print with `jsxPlugin` takes no minify option or other plugin yet"
			);
		}
	});

	it("refuses a runtime it does not know", () => {
		expect(() =>
			jsxPlugin(
				/** @type {JsxPluginOptions} */ (
					/** @type {{ runtime: string }} */ ({ runtime: "preserve" })
				)
			)
		).toThrow(
			'jsxPlugin: "runtime" is either "automatic" or "classic", not "preserve"'
		);
	});

	it("refuses what React has none of, at its place", () => {
		/** @type {[string, JsxPluginOptions, string, number][]} */
		const refused = [
			["calls-refused-namespace", {}, "React has no namespaced names", 15],
			[
				"calls-refused-namespace-of-attribute",
				{},
				"React has no namespaced names",
				17
			],
			["spread-children", {}, "React has no spread children", 18],
			["calls-refused-key", {}, 'A "key" attribute takes a value', 24],
			["calls-by-options", { pragma: "b" }, "takes no pragma or pragmaFrag", 0],
			[
				"calls-by-options",
				{ runtime: "classic", importSource: "b" },
				"takes no importSource",
				0
			],
			[
				"calls-by-options",
				{ runtime: "classic", pragma: "b()" },
				"The JSX pragma is a name or a path of them",
				0
			],
			[
				"calls-by-options",
				{ runtime: "classic", pragmaFrag: "b." },
				"The JSX pragmaFrag is a name or a path of them",
				0
			],
			[
				"calls-by-options",
				{ runtime: "classic", pragma: "class.b" },
				"The JSX pragma is a name or a path of them",
				28
			],
			[
				"calls-by-options",
				{ runtime: "classic", pragmaFrag: "await.b" },
				"The JSX pragmaFrag is a name or a path of them",
				28
			]
		];
		for (const [name, options, message, pos] of refused) {
			/** @type {(SyntaxError & { pos?: number }) | undefined} */
			let error;
			try {
				printCalls(fixture("jsx", name), "minify", JSX_GOAL, options);
			} catch (err) {
				error = /** @type {SyntaxError} */ (err);
			}
			expect(error).toBeInstanceOf(SyntaxError);
			expect(String(error)).toContain(message);
			expect(/** @type {{ pos?: number }} */ (error).pos).toBe(pos);
		}
		// Without an element, none of its options is read.
		const source = fixture("typescript", "plain-javascript");
		expect(printCalls(source, "minify", JSX_GOAL, { pragma: "b" })).toBe(
			printTree(source, "minify", JSX_GOAL)
		);
	});

	it("turns into the calls each option asks for", () => {
		const source = fixture("jsx", "calls-by-options");
		/** @type {[JsxPluginOptions, string][]} */
		const calls = [
			[
				{ pure: false },
				'import{Fragment as _Fragment,jsx as _jsx,jsxs as _jsxs}from"react/jsx-runtime";const calls=_jsxs(A,{children:[c,_jsx(_Fragment,{})]},"b");'
			],
			[
				{ importSource: "d", pure: true },
				'import{Fragment as _Fragment,jsx as _jsx,jsxs as _jsxs}from"d/jsx-runtime";const calls=/*#__PURE__*/_jsxs(A,{children:[c,/*#__PURE__*/_jsx(_Fragment,{})]},"b");'
			],
			[
				{ development: true, importSource: "d" },
				'import{Fragment as _Fragment,jsxDEV as _jsxDEV}from"d/jsx-dev-runtime";const calls=_jsxDEV(A,{children:[c,_jsxDEV(_Fragment,{},void 0,false)]},"b",true);'
			],
			[
				{ runtime: "classic", pragma: "this.class", pragmaFrag: "e.F" },
				'const calls=this.class(A,{key:"b"},c,this.class(e.F,null));'
			]
		];
		for (const [options, expected] of calls) {
			expect(printCalls(source, "minify", JSX_GOAL, options)).toBe(expected);
		}
	});

	it("reads a member of a word where no scope of a script reserves it", () => {
		/**
		 * @param {string} name a fixture's name
		 * @returns {string} its calls as a script, or the error
		 */
		const inScript = (name) =>
			printOrError(
				() =>
					new SourceProcessor()
						.use(jsxPlugin({ runtime: "classic", pragma: "h" }))
						.process(fixture("jsx", name), {
							mode: "minify",
							jsx: true,
							sourceType: "script"
						}).code
			);
		expect(inScript("calls-reserved-names-in-script")).toBe(
			"const names=[h(await.a,null),h(yield.a,null),h(let.a,null),h(package.a,null)];async function outer(){function inner(){return h(await.a,null)}}function*generate(){return()=>h(yield.a,null)}async function fields(){return[class{a=h(await.b,null)},()=>(a=h(await.b,null))=>a]}"
		);
		expect(inScript("calls-after-an-empty-directive")).toBe(
			'"";"use strict";const calls=h("a",null);'
		);
		for (const [name, word] of [
			["calls-refused-arguments-in-field", "arguments"],
			["calls-refused-arguments-in-nested-arrow", "arguments"],
			["calls-refused-arguments-in-static-block", "arguments"],
			["calls-refused-await-in-arrow-parameter", "await"],
			["calls-refused-await-in-async", "await"],
			["calls-refused-await-in-async-arrow", "await"],
			["calls-refused-await-in-class-key", "await"],
			["calls-refused-await-in-static-arrow-parameter", "await"],
			["calls-refused-await-in-static-block", "await"],
			["calls-refused-yield-in-arrow-parameter", "yield"],
			["calls-refused-yield-in-generator", "yield"],
			["calls-refused-strict-name-in-class", "static"],
			["calls-refused-strict-name-in-function", "package"]
		]) {
			expect(inScript(name)).toContain(`\`${word}\` is no name of a variable`);
		}
	});

	it("reads the pragma at each call", () => {
		expect(
			printOrError(
				() =>
					new SourceProcessor()
						.use(jsxPlugin({ runtime: "classic", pragma: "await.h" }))
						.process(fixture("jsx", "calls-in-an-async-function"), {
							mode: "minify",
							jsx: true,
							sourceType: "script"
						}).code
			)
		).toContain("The JSX pragma is a name or a path of them (3:8)");
	});

	it("requires its runtime after an empty directive", () => {
		expect(
			new SourceProcessor()
				.use(jsxPlugin({ pure: false }))
				.process(fixture("jsx", "calls-after-an-empty-directive"), {
					mode: "minify",
					jsx: true,
					sourceType: "script"
				}).code
		).toBe(
			'"";"use strict";var _jsxRuntime=require("react/jsx-runtime");const calls=_jsxRuntime.jsx("a",{});'
		);
	});

	it("lets a file's comments choose the other runtime than the options", () => {
		/** @type {[string, JsxPluginOptions, string][]} */
		const files = [
			// Another package's runtime is the automatic one.
			[
				"calls-import-source-by-comment",
				{ runtime: "classic", pragma: "h", pragmaFrag: "F" },
				'from"@scope/elements/jsx-runtime"'
			],
			["calls-comments-on-a-line", { importSource: "preact" }, "h.x(Fragment"]
		];
		for (const [name, options, expected] of files) {
			const source = fixture("jsx", name);
			const calls = printCalls(source, "minify", JSX_GOAL, options);
			expect(calls).toContain(expected);
			expect(calls).toBe(printCalls(source, "minify", JSX_GOAL, {}));
		}
	});

	it("requires its runtime where the source is no module", () => {
		for (const sourceType of /** @type {const} */ (["script", "commonjs"])) {
			expect(
				new SourceProcessor()
					.use(jsxPlugin())
					.process(fixture("jsx", "calls-required"), {
						mode: "minify",
						jsx: true,
						sourceType
					}).code
			).toBe(
				'"use strict";var _jsxRuntime2=require("react/jsx-runtime");var _jsxSource=require("react");const _jsxRuntime=/*#__PURE__*/_jsxRuntime2.jsx("a",{});const calls=[/*#__PURE__*/_jsxRuntime2.jsx("b",{}),/*#__PURE__*/_jsxSource.createElement("c",{..._jsxRuntime,key:"d"})];'
			);
		}
	});

	it("turns a kept tree's elements into calls, leaving the tree", () => {
		const source = fixture("jsx", "elements");
		const { tree } = new SourceProcessor().process(source, {
			jsx: true,
			tree: true
		});
		const processor = new SourceProcessor().use(jsxPlugin());
		for (let i = 0; i < 2; i++) {
			expect(processor.process(tree, { mode: "minify" }).code).toBe(
				printCalls(source, "minify", JSX_GOAL)
			);
		}
		expect(new SourceProcessor().process(tree, { mode: "minify" }).code).toBe(
			printTree(source, "minify", JSX_GOAL)
		);
		tree.release();
	});

	it("hands visitors the calls, which they may edit and wait for", async () => {
		const { Flag, NodeType } = parser;
		const source = fixture("jsx", "calls-edited-by-a-visitor");
		/** @type {string[]} */
		const read = [];
		/** @type {import("../../../lib/javascript/JavascriptSourceProcessor").JavascriptVisitorMap} */
		const visitors = {
			[NodeType.JSXElement]: () => {
				read.push("an element");
			},
			[NodeType.CallExpression]: (path) => {
				read.push(`${path.source()} ${path.flag(Flag.pure)}`);
			},
			[NodeType.Identifier]: (path) => {
				if (path.name() === "c") path.replaceWith("d(1)");
			}
		};
		const options = /** @type {const} */ ({ mode: "minify", jsx: true });
		const expected =
			'import{jsx as _jsx}from"react/jsx-runtime";const calls=/*#__PURE__*/_jsx("a",{b:d(1)});';
		const processor = new SourceProcessor().use([jsxPlugin(), visitors]);
		expect(processor.process(source, options).code).toBe(expected);
		expect(read).toEqual(["<a b={c} /> true", " false"]);
		const waiting = new SourceProcessor().use([jsxPlugin(), visitors]).use({
			[NodeType.CallExpression]: async () => {
				await Promise.resolve();
			}
		});
		expect((await waiting.processAsync(source, options)).code).toBe(expected);
	});

	it("copies its elements as written", () => {
		const source = fixture("jsx", "elements");
		expect(
			new SourceProcessor()
				.use(jsxPlugin())
				.process(source, { mode: "copy", jsx: true }).code
		).toBe(source);
	});

	// WHY: each on purpose. Babel trims a spelled-out space, sets the prototype
	// for a `__proto__` attribute and writes `class.a` and `"a-b".c`, which run
	// or read as nothing meant. It reads one comment a line, and refuses a file
	// choosing its runtime against the options; what else, is its parser's.
	const CALLED_OTHERWISE = [
		"attributes: refused by Babel",
		"calls-children:  \\n for ",
		'calls-comments-on-a-line: const calls=h.x(Fragment,null,h.x("a",null) for import{jsx as _jsx,Fragment as _Fragment}from"react/jsx-runtime";const calls=_jsx(_Fragment,{children:_jsx("a",{})}',
		"calls-comments-on-a-line: h.x(Fragment,null,h.x for React.createElement(React.Fragment,null,React.createElement",
		'calls-comments-on-a-line: const calls=h.x(Fragment,null,h.x("a",null) for import{jsxDEV as _jsxDEV,Fragment as _Fragment}from"react/jsx-dev-runtime";const calls=_jsxDEV(_Fragment,{children:_jsxDEV("a",{},void 0,false)},void 0,false',
		"calls-comments-on-a-line: h.x(Fragment,null,h.x for b.c(d,null,b.c",
		"calls-components: refused by Babel",
		"calls-import-source-by-comment: refused by Babel",
		'calls-keys-and-spreads: ["__proto__"] for __proto__',
		"calls-refused-arguments-in-field: refused by webpack",
		"calls-refused-arguments-in-nested-arrow: refused by webpack",
		"calls-refused-arguments-in-static-block: refused by webpack",
		"calls-refused-await-in-arrow-parameter: refused by webpack",
		"calls-refused-await-in-async: refused by webpack",
		"calls-refused-await-in-async-arrow: refused by webpack",
		"calls-refused-await-in-class-key: refused by webpack",
		"calls-refused-await-in-static-arrow-parameter: refused by webpack",
		"calls-refused-await-in-static-block: refused by webpack",
		"calls-refused-name: refused by webpack",
		"calls-refused-name-with-hyphen: refused by webpack",
		"calls-refused-reserved-name: refused by webpack",
		"calls-refused-strict-name-in-class: refused by webpack",
		"calls-refused-strict-name-in-function: refused by webpack",
		"calls-refused-yield-in-arrow-parameter: refused by webpack",
		"calls-refused-yield-in-generator: refused by webpack",
		"calls-reserved-names-in-script: refused by webpack",
		"code-points: refused by Babel",
		"expression-containers: refused by Babel",
		"printed-whitespace:  spelled out  for spelled out"
	];

	(supportsBabel() ? it : it.skip)(
		"turns into the calls Babel writes",
		() => {
			/** @type {{ name: string, source: string, options: JsxPluginOptions }[]} */
			const units = [];
			for (const { name, source } of JSX_ENTRIES) {
				if (jsxInvariants.spans(source) === null) continue;
				for (const options of /** @type {JsxPluginOptions[]} */ ([
					...CALLS.map(({ options }) => options),
					{},
					{
						runtime: "classic",
						pragma: "b.c",
						pragmaFrag: "d",
						throwIfNamespace: false
					}
				])) {
					units.push({ name, source, options });
				}
			}
			const codes = babelJsx(units);
			/** @type {Set<string>} */
			const otherwise = new Set();
			for (const [index, { name, source, options }] of units.entries()) {
				const code = codes[index];
				const printed = printOrError(() =>
					printCalls(source, "minify", JSX_GOAL, options)
				);
				const refuses = printed.startsWith("SyntaxError: ");
				if (code === null || refuses) {
					if (refuses !== (code === null)) {
						otherwise.add(
							`${name}: refused by ${refuses ? "webpack" : "Babel"}`
						);
					}
				} else {
					const ours = printTree(printed, "minify", {});
					const theirs = printTree(code, "minify", {});
					if (ours === theirs) continue;
					// All from the first difference to the last is held.
					let start = 0;
					while (ours[start] === theirs[start]) start++;
					let end = 0;
					while (
						end < Math.min(ours.length, theirs.length) - start &&
						ours[ours.length - 1 - end] === theirs[theirs.length - 1 - end]
					) {
						end++;
					}
					otherwise.add(
						`${name}: ${ours.slice(start, ours.length - end)} for ${theirs.slice(start, theirs.length - end)}`
					);
				}
			}
			expect([...otherwise]).toEqual(CALLED_OTHERWISE);
		},
		60000
	);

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
