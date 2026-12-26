"use strict";

const path = require("path");
const { fixture } = require("../helpers/fixture");
const {
	blockCounter,
	scalingRelation
} = require("../helpers/syntaxInvariants/relations");
const {
	source: deepMarkup
} = require("../fixtures/html/source-processor-plugins-skip-deep/fixture");
const VisitorIsolation = require("../../lib/util/VisitorIsolation");
const webpack = require("../..");

/** @typedef {import("../helpers/fixture").NodeReader} NodeReader */
/** @typedef {(path: NodeReader) => void} Visitor */
/** @typedef {{ [type: number]: Visitor | { enter?: Visitor, exit?: Visitor } }} Visitors */

/**
 * What no plugin is, which `use` refuses.
 * @typedef {{ [type: number]: null | undefined | number | { start: () => void } | { exit: number } } | (() => void) | null | undefined} Misuse
 */

/**
 * The members these tests call, alike in every language.
 * @typedef {object} Processor
 * @property {(plugins: Visitors | Visitors[] | number[] | Misuse, visitor?: Visitor | Visitors) => Processor} use applies plugins
 * @property {(source: string, options?: { mode?: string }) => { code: string } | undefined} process walks or prints a source
 */

/**
 * @typedef {object} Language
 * @property {"css" | "html" | "javascript" | "markdown"} name the language
 * @property {string} outer the node type that holds the first leaves
 * @property {string} outerSource what the outer node's source starts with
 * @property {string} leaf the leaves' node type
 * @property {string[]} within the leaves the outer node holds
 * @property {string[]} after the leaves after it
 * @property {string} removable a node type an edit can take out
 * @property {string} replacement a node's text to put in its place
 */

/** @type {Language[]} */
const LANGUAGES = [
	{
		name: "css",
		outer: "QualifiedRule",
		outerSource: "a {",
		leaf: "Declaration",
		within: ["color: red", "top: 1px"],
		after: ["left: 0"],
		removable: "Declaration",
		replacement: "color: blue"
	},
	{
		name: "html",
		outer: "Element",
		outerSource: "<ul>",
		leaf: "Text",
		within: ["One", "Two"],
		after: ["Three", "Four", "\n"],
		removable: "Text",
		replacement: "New"
	},
	{
		name: "javascript",
		outer: "FunctionDeclaration",
		outerSource: "function",
		leaf: "Identifier",
		within: ["first", "one"],
		after: ["two"],
		removable: "ExpressionStatement",
		replacement: "three;"
	},
	{
		name: "markdown",
		outer: "Blockquote",
		outerSource: ">",
		leaf: "Text",
		within: ["one"],
		after: ["two"],
		removable: "Paragraph",
		replacement: "three"
	}
];

/**
 * @param {Language["name"]} name a language
 * @returns {{ create: () => Processor, NodeType: Record<string, number> }} its processor and node types
 */
const syntaxOf = (name) => {
	const { SourceProcessor, parser } = webpack[name].syntax;
	return {
		create: () => /** @type {Processor} */ (new SourceProcessor()),
		NodeType: /** @type {Record<string, number>} */ (parser.NodeType)
	};
};

describe("SourceProcessor plugins", () => {
	for (const language of LANGUAGES) {
		const { name, outer, outerSource, leaf, within, after } = language;
		const all = [...within, ...after];

		describe(name, () => {
			const { create, NodeType } = syntaxOf(name);
			const source = fixture(name, "source-processor-plugins");

			/**
			 * @param {string[]} log what it adds each leaf's source to
			 * @returns {Visitors} a plugin logging the leaves
			 */
			const leaves = (log) => ({
				[NodeType[leaf]]: (path) => {
					log.push(path.source());
				}
			});

			/**
			 * @param {Visitor} visitor called at the outer node alone
			 * @param {string[]=} log what the leaves are added to
			 * @returns {Visitors} the plugin
			 */
			const atOuter = (visitor, log = []) => ({
				...leaves(log),
				[NodeType[outer]]: (path) => {
					if (path.source().startsWith(outerSource)) visitor(path);
				}
			});

			it("applies an array of plugins as a `use` call for each", () => {
				/** @type {string[]} */
				const first = [];
				/** @type {string[]} */
				const second = [];
				create()
					.use([leaves(first), {}, leaves(second)])
					.process(source);
				expect(first).toEqual(all);
				expect(second).toEqual(all);
			});

			for (const mode of [undefined, "minify", "beautify"]) {
				const run = mode === undefined ? "a walk" : `a ${mode} print`;

				it(`stops one plugin's visitors alone in ${run}`, () => {
					/** @type {string[]} */
					const stopped = [];
					/** @type {string[]} */
					const other = [];
					const processor = create().use([
						atOuter((path) => path.stop(), stopped),
						leaves(other)
					]);
					const result = processor.process(source, { mode });
					expect(stopped).toEqual([]);
					expect(other).toEqual(all);
					expect(result).toEqual(create().process(source, { mode }));
					// A stop lasts for one run.
					other.length = 0;
					processor.process(source, { mode });
					expect(other).toEqual(all);
				});

				it(`skips children for one plugin alone in ${run}`, () => {
					/** @type {string[]} */
					const skipping = [];
					/** @type {string[]} */
					const other = [];
					const result = create()
						.use([
							atOuter((path) => path.skipChildren(), skipping),
							leaves(other)
						])
						.process(source, { mode });
					expect(skipping).toEqual(after);
					expect(other).toEqual(all);
					expect(result).toEqual(create().process(source, { mode }));
				});
			}

			it("ends the walk once every plugin stopped", () => {
				/** @type {string[]} */
				const log = [];
				let ends = 0;
				/** @type {Visitors} */
				const third = { [NodeType[leaf]]: (path) => path.stop() };
				create()
					.use([
						atOuter((path) => path.stop(), log),
						atOuter((path) => path.stop(), log),
						third,
						{
							[NodeType[outer]]: {
								exit: () => ends++,
								enter: (path) => path.stop()
							}
						}
					])
					.process(source);
				expect(log).toEqual([]);
				expect(ends).toBe(0);
			});

			it("skips a node every plugin skips, and fires its exit", () => {
				/** @type {string[]} */
				const log = [];
				/**
				 * @param {string} plugin its name in the log
				 * @returns {Visitors} a plugin skipping the outer node
				 */
				const skip = (plugin) => ({
					...leaves(log),
					[NodeType[outer]]: {
						enter: (path) => {
							if (path.source().startsWith(outerSource)) path.skipChildren();
						},
						exit: (path) => {
							if (!path.source().startsWith(outerSource)) return;
							log.push(plugin);
							// Too late to skip anything.
							path.skipChildren();
						}
					}
				});
				create()
					.use([skip("a"), skip("b")])
					.process(source);
				expect(log).toEqual([
					"a",
					"b",
					...after.reduce(
						(both, text) => [...both, text, text],
						/** @type {string[]} */ ([])
					)
				]);
			});

			it("fires no later plugin at a node an earlier one took out", () => {
				const type = NodeType[language.removable];
				/** @type {Set<number>} */
				const added = new Set();
				/** @type {boolean[]} */
				const seen = [];
				create()
					.use([
						{
							[type]: (path) => {
								if (added.has(path.node)) return;
								for (const node of path.replaceWith(language.replacement)) {
									added.add(node);
								}
							}
						},
						{
							[type]: (path) => {
								seen.push(added.has(path.node));
							}
						}
					])
					.process(source, { mode: "minify" });
				expect(seen.length).toBeGreaterThan(0);
				expect(seen).not.toContain(false);
				seen.length = 0;
				create()
					.use([
						{ [type]: { exit: (path) => path.remove() } },
						{
							[type]: {
								exit: (path) => {
									seen.push(true);
								}
							}
						}
					])
					.process(source, { mode: "minify" });
				expect(seen).toEqual([]);
			});

			it("names the node a visitor threw at", () => {
				for (const plugins of [1, 2]) {
					const processor = create();
					for (let i = 0; i < plugins; i++) {
						processor.use(
							atOuter(() => {
								throw new RangeError("no");
							})
						);
					}
					/** @type {Error | undefined} */
					let error;
					try {
						processor.process(source);
					} catch (err) {
						error = /** @type {Error} */ (err);
					}
					const { message, stack } = /** @type {Error} */ (error);
					expect(error).toBeInstanceOf(RangeError);
					expect(message).toBe(`no (in the visitor of ${outer} at 1:0)`);
					expect(stack).toContain(`RangeError: ${message}\n`);
				}
			});

			it("names the node an exit visitor threw at, edited or not", () => {
				for (const edited of [false, true]) {
					const processor = create();
					if (edited) {
						let done = false;
						processor.use({
							[NodeType[language.removable]]: (path) => {
								if (done) return;
								done = true;
								path.replaceWith(language.replacement);
							}
						});
					}
					processor.use({
						[NodeType[outer]]: {
							exit: (path) => {
								if (path.source().startsWith(outerSource)) {
									throw new RangeError("no");
								}
							}
						}
					});
					expect(() => processor.process(source, { mode: "minify" })).toThrow(
						`no (in the visitor of ${outer} at 1:0)`
					);
				}
			});

			it("lets a plugin edit what another one skips", () => {
				/** @type {string[]} */
				const skipping = [];
				/** @type {string[]} */
				const other = [];
				let done = false;
				/** @type {Visitors} */
				const editing = {
					[NodeType[language.removable]]: (path) => {
						if (done) return;
						done = true;
						path.replaceWith(language.replacement);
					}
				};
				const result = create()
					.use([
						atOuter((path) => path.skipChildren(), skipping),
						editing,
						leaves(other)
					])
					.process(source, { mode: "minify" });
				done = false;
				expect(skipping).toEqual(after);
				expect(other).toHaveLength(all.length);
				expect(result).toEqual(
					create().use(editing).process(source, { mode: "minify" })
				);
				expect(result).not.toEqual(
					create().process(source, { mode: "minify" })
				);
			});

			it("throws what is no error, or a frozen one, as it is", () => {
				for (const thrown of [
					"text",
					undefined,
					Object.freeze(new Error("no"))
				]) {
					/** @type {(string | Error | undefined)[]} */
					const caught = [];
					try {
						create()
							.use(
								atOuter(() => {
									throw thrown;
								})
							)
							.process(source);
					} catch (err) {
						caught.push(/** @type {string | Error | undefined} */ (err));
					}
					expect(caught).toEqual([thrown]);
					expect(caught[0]).toBe(thrown);
				}
			});

			it("refuses a visitor the walk would never fire", () => {
				const visitor = () => {};
				expect(() =>
					create().use(/** @type {Visitors} */ ({ [leaf]: visitor }))
				).toThrow(
					`SourceProcessor.use(): "${leaf}" is no node type; key the visitor by [NodeType.${leaf}]`
				);
				for (const key of ["999", "undefined", "0"]) {
					expect(() =>
						create().use(/** @type {Visitors} */ ({ [key]: visitor }))
					).toThrow(
						`SourceProcessor.use(): "${key}" is no node type; key a visitor by a member of NodeType`
					);
				}
				expect(() => create().use([999], visitor)).toThrow(
					'"999" is no node type'
				);
				for (const bucket of [
					undefined,
					null,
					1,
					{ start: visitor },
					{ exit: 1 }
				]) {
					expect(() =>
						create().use(/** @type {Misuse} */ ({ [NodeType[leaf]]: bucket }))
					).toThrow(
						`SourceProcessor.use(): the visitor of ${leaf} must be a function or an object of "enter" and "exit" functions`
					);
				}
				// A visitor left out on purpose.
				create()
					.use({ [NodeType[leaf]]: { enter: undefined, exit: visitor } })
					.process(source);
			});

			it("refuses arguments `use` would leave unread", () => {
				const plugin = leaves([]);
				expect(() => create().use(plugin, plugin)).toThrow(
					"apply several plugins as use([a, b])"
				);
				expect(() => create().use([NodeType[leaf]])).toThrow(
					"SourceProcessor.use(types, bucket): a visitor is required"
				);
				for (const value of [undefined, null, () => {}]) {
					expect(() => create().use(value)).toThrow(
						"a visitor map, a plugin or an array of them is required"
					);
				}
			});

			it("refuses an unknown mode", () => {
				expect(() => create().process(source, { mode: "minified" })).toThrow(
					'SourceProcessor.process(): unknown mode "minified"; expected "minify", "beautify", "copy"'
				);
			});

			it("takes a plugin a visitor applies from the next run on", () => {
				/** @type {string[]} */
				const first = [];
				/** @type {string[]} */
				const late = [];
				const processor = create();
				let applied = false;
				processor.use([
					atOuter(() => {
						if (!applied) processor.use(leaves(late));
						applied = true;
					}),
					leaves(first)
				]);
				processor.process(source);
				expect(first).toEqual(all);
				expect(late).toEqual([]);
				processor.process(source);
				expect(late).toEqual(all);
			});
		});
	}

	it("keeps each run's stops and skips apart where a visitor runs its processor", () => {
		const { create, NodeType } = syntaxOf("html");
		const source = fixture("html", "source-processor-plugins");
		/** @type {string[]} */
		const log = [];
		const processor = create();
		let depth = 0;
		processor.use([
			{
				[NodeType.Element]: (path) => {
					if (path.name() !== "ul") return;
					path.skipChildren();
					if (depth++ === 0) processor.process(source);
				},
				[NodeType.Text]: (path) => {
					log.push(path.source());
				}
			},
			{ [NodeType.Comment]: () => {} }
		]);
		processor.process(source);
		expect(log).toEqual(["Three", "Four", "\n", "Three", "Four", "\n"]);
	});

	it("names the innermost node where a nested run throws", () => {
		const css = syntaxOf("css");
		const html = syntaxOf("html");
		expect(() =>
			html
				.create()
				.use({
					[html.NodeType.Text]: () => {
						css
							.create()
							.use({
								[css.NodeType.Declaration]: () => {
									throw new Error("no");
								}
							})
							.process(fixture("css", "source-processor-plugins"));
					}
				})
				.process(fixture("html", "source-processor-plugins"))
		).toThrow(/^no \(in the visitor of Declaration at 2:1\)$/);
	});

	it("keeps a skip apart in a template's content", () => {
		const { create, NodeType } = syntaxOf("html");
		/** @type {string[]} */
		const skipping = [];
		/** @type {string[]} */
		const other = [];
		create()
			.use([
				{
					[NodeType.Element]: (path) => {
						if (path.name() === "template") path.skipChildren();
					},
					[NodeType.Text]: (path) => {
						skipping.push(path.source());
					}
				},
				{
					[NodeType.Text]: (path) => {
						other.push(path.source());
					}
				}
			])
			.process(fixture("html", "source-processor-plugins"));
		expect(skipping).toEqual(["One", "Two", "Three", "\n"]);
		expect(other).toEqual(["One", "Two", "Three", "Four", "\n"]);
	});

	it("keeps a skip while an edit's nodes are visited, and one after a stop", () => {
		const { create, NodeType } = syntaxOf("html");
		/** @type {string[]} */
		const log = [];
		/** @type {Visitors} */
		const skipping = {
			[NodeType.Element]: (path) => {
				if (path.name() === "li") path.skipChildren();
			},
			[NodeType.Text]: (path) => {
				log.push(path.source());
			}
		};
		/** @type {Visitors} */
		const editing = {
			[NodeType.Element]: (path) => {
				if (path.name() === "p") path.replaceWith("<b>New</b>");
			}
		};
		const source = fixture("html", "source-processor-plugins");
		create().use([skipping, editing]).process(source, { mode: "minify" });
		expect(log).toEqual(["New", "Four", "\n"]);
		log.length = 0;
		create()
			.use([
				{ [NodeType.Element]: (path) => path.stop() },
				{ [NodeType.Element]: (path) => path.skipChildren() },
				skipping
			])
			.process(source);
		expect(log).toEqual(["Three", "Four", "\n"]);
	});

	it("ignores a path's stop and skip outside a visitor", () => {
		const { SourceProcessor, parser } = webpack.html.syntax;
		/** @type {NodeReader | undefined} */
		let kept;
		let paragraphs = 0;
		new SourceProcessor()
			.use([
				{
					[parser.NodeType.Element]: (path) => {
						kept = path;
					}
				},
				{
					[parser.NodeType.Element]: (path) => {
						if (path.name() === "p") paragraphs++;
					}
				}
			])
			.process(fixture("html", "source-processor-plugins-style"), {
				mode: "minify",
				renderEmbeddedSource: (source) => {
					const path = /** @type {NodeReader} */ (kept);
					path.stop();
					path.skipChildren();
					return source;
				}
			});
		expect(kept).toBeDefined();
		expect(paragraphs).toBe(1);
	});

	it("names the comment a visitor threw at", () => {
		const { create, NodeType } = syntaxOf("css");
		for (const phase of ["enter", "exit"]) {
			expect(() =>
				create()
					.use({
						[NodeType.Comment]: {
							[phase]: () => {
								throw new Error("no");
							}
						}
					})
					.process(fixture("css", "source-processor-plugins"))
			).toThrow(/^no \(in the visitor of Comment at 5:0\)$/);
		}
	});

	it("leaves alone a stack that does not hold the message", () => {
		const { create, NodeType } = syntaxOf("html");
		for (const stack of [undefined, "elsewhere"]) {
			const error = new Error("no");
			error.stack = stack;
			expect(() =>
				create()
					.use({
						[NodeType.Text]: () => {
							throw error;
						}
					})
					.process(fixture("html", "source-processor-plugins"))
			).toThrow("no (in the visitor of Text at 1:8)");
			expect(error.stack).toBe(stack);
		}
	});

	it("keeps a skip apart in a walk that streams and reuses node ids", () => {
		const html = syntaxOf("html");
		let skipping = 0;
		let other = 0;
		html
			.create()
			.use([
				{
					[html.NodeType.Element]: (path) => {
						if (path.name() === "div") path.skipChildren();
						else if (path.name() === "p") skipping++;
					}
				},
				{
					[html.NodeType.Element]: (path) => {
						if (path.name() === "p") other++;
					}
				}
			])
			.process(
				fixture(
					"html",
					"source-processor-streamed-walk-recycling-honours-skip-children-on-a-streamed"
				)
			);
		expect(skipping).toBe(0);
		expect(other).toBe(40000);
		const css = syntaxOf("css");
		/** @type {string[]} */
		const names = [];
		let declarations = 0;
		css
			.create()
			.use([
				{
					[css.NodeType.AtRule]: (path) => path.skipChildren(),
					[css.NodeType.Declaration]: (path) => {
						names.push(path.name());
					}
				},
				{ [css.NodeType.Declaration]: () => declarations++ }
			])
			.process(fixture("css", "source-processor-plugins-streamed"));
		expect(names).toEqual(["top"]);
		expect(declarations).toBe(20001);
	});

	it("skips deep markup in time proportional to its depth", () => {
		const counter = blockCounter(path.join(__dirname, "../../lib"));
		// Only Node.js counts a run.
		if (counter === null) return;
		let entered = 0;
		try {
			jest.isolateModules(() => {
				const {
					SourceProcessor,
					parser: { NodeType }
				} = require("../../lib/html/syntax");

				const reports = scalingRelation((size) => {
					const source = deepMarkup(size);
					return counter.count(() => {
						new SourceProcessor()
							.use([
								{ [NodeType.Element]: (path) => path.skipChildren() },
								{
									[NodeType.Element]: { enter: () => entered++, exit: () => {} }
								}
							])
							.process(source);
					});
				}, 500);
				expect(reports).toEqual([]);
			});
		} finally {
			counter.stop();
		}
		expect(entered).toBe(1508);
	});

	it("takes no skip of an earlier rule for one of the rule reusing its node id", () => {
		const { create, NodeType } = syntaxOf("css");
		/** @type {string[]} */
		const log = [];
		/** @type {number[]} */
		const rules = [];
		create()
			.use([
				{
					[NodeType.QualifiedRule]: (path) => {
						rules.push(path.node);
						if (path.source().startsWith("b")) path.skipChildren();
					}
				},
				{
					[NodeType.QualifiedRule]: (path) => {
						if (path.source().startsWith("a")) path.skipChildren();
					},
					[NodeType.Declaration]: (path) => {
						log.push(path.source());
					}
				}
			])
			.process(fixture("css", "source-processor-plugins-reused-ids"));
		expect(rules[0]).toBe(rules[1]);
		expect(log).toEqual(["color:red"]);
	});

	it("throws the visitor's error where its stack is read-only", () => {
		const { create, NodeType } = syntaxOf("html");
		const error = new Error("no");
		Object.defineProperty(error, "stack", { value: "Error: no" });
		/** @type {Error[]} */
		const caught = [];
		try {
			create()
				.use({
					[NodeType.Text]: () => {
						throw error;
					}
				})
				.process(fixture("html", "source-processor-plugins"));
		} catch (err) {
			caught.push(/** @type {Error} */ (err));
		}
		expect(caught[0]).toBe(error);
		expect(error.message).toBe("no (in the visitor of Text at 1:8)");
	});

	it("keeps a skip where another plugin inserts a sibling before the node", () => {
		for (const [
			name,
			outer,
			leaf,
			inserted,
			expected
		] of /** @type {const} */ ([
			[
				"javascript",
				"FunctionDeclaration",
				"Identifier",
				"function third() {}",
				["two"]
			],
			["markdown", "Blockquote", "Text", "> three", ["two"]]
		])) {
			const { create, NodeType } = syntaxOf(name);
			/** @type {string[]} */
			const log = [];
			let done = false;
			create()
				.use([
					{
						[NodeType[outer]]: (path) => path.skipChildren(),
						[NodeType[leaf]]: (path) => {
							log.push(path.source());
						}
					},
					{
						[NodeType[outer]]: (path) => {
							if (done) return;
							done = true;
							path.insert("before", inserted);
						},
						[NodeType[leaf]]: () => {}
					}
				])
				.process(fixture(name, "source-processor-plugins"), { mode: "minify" });
			expect(log).toEqual(expected);
		}
	});

	describe("skips and stops while another plugin edits", () => {
		const { create, NodeType } = syntaxOf("javascript");
		const { FunctionDeclaration, Identifier, BlockStatement } = NodeType;
		const source = fixture("javascript", "source-processor-plugins");
		const { Field } = webpack.javascript.syntax.parser;

		for (const mode of [undefined, "minify"]) {
			const run = mode === undefined ? "a walk" : "a print";

			it(`decides afresh where a skipped node was moved in ${run}`, () => {
				/** @type {string[]} */
				const log = [];
				let entered = 0;
				let moved = false;
				create()
					.use([
						{
							[FunctionDeclaration]: (path) => {
								if (entered++ === 0) path.skipChildren();
							},
							[Identifier]: (path) => {
								log.push(path.source());
							}
						},
						{
							[FunctionDeclaration]: (path) => {
								if (moved) return;
								moved = true;
								const node = /** @type {string | number} */ (path.node);
								path.insert(
									Field.body,
									/** @type {string} */ (node),
									/** @type {number} */ (path.parent)
								);
							}
						}
					])
					.process(source, { mode });
				expect(entered).toBe(2);
				expect(log.sort()).toEqual(["first", "one", "two"]);
			});

			it(`skips the children an exit visitor adds in ${run}`, () => {
				/** @type {string[]} */
				const skipping = [];
				/** @type {string[]} */
				const other = [];
				create()
					.use([
						{
							[BlockStatement]: (path) => path.skipChildren(),
							[Identifier]: (path) => {
								skipping.push(path.name());
							}
						},
						{
							[BlockStatement]: {
								exit: (path) => {
									if (!other.includes("added")) {
										path.insert(Field.body, "added;");
									}
								}
							},
							[Identifier]: (path) => {
								other.push(path.name());
							}
						}
					])
					.process(source, { mode });
				expect(skipping).toEqual(["first", "two"]);
				expect(other).toEqual(["first", "one", "added", "two"]);
			});
		}

		it("stops and skips after an edit that visits what it adds at once", () => {
			for (const control of /** @type {const} */ (["stop", "skipChildren"])) {
				/** @type {string[]} */
				const log = [];
				/** @type {string[]} */
				const other = [];
				let container = 0;
				create()
					.use([
						{
							[BlockStatement]: {
								exit: (path) => {
									if (container === 0) container = path.node;
								}
							},
							[FunctionDeclaration]: (path) => {
								if (container === 0) return;
								path.insert(Field.body, "added;", container);
								path[control]();
							},
							[Identifier]: (path) => {
								log.push(path.name());
							}
						},
						{
							[Identifier]: (path) => {
								other.push(path.name());
							}
						}
					])
					.process(fixture("javascript", "source-processor-plugins-blocks"));
				expect(log).toEqual(
					control === "stop" ? ["one", "added"] : ["one", "added", "added"]
				);
				expect(other).toContain("three");
			}
		});

		it("stops the plugin whose edit another plugin threw in", () => {
			/** @type {string[]} */
			const log = [];
			/** @type {string[]} */
			const other = [];
			let container = 0;
			create()
				.use([
					{
						[BlockStatement]: {
							exit: (path) => {
								if (container === 0) container = path.node;
							}
						},
						[FunctionDeclaration]: (path) => {
							if (container === 0) return;
							expect(() =>
								path.insert(Field.body, "added;", container)
							).toThrow("refused");
							path.stop();
						},
						[Identifier]: (path) => {
							log.push(path.name());
						}
					},
					{
						[Identifier]: (path) => {
							if (path.name() === "added") throw new Error("refused");
							other.push(path.name());
						}
					}
				])
				.process(fixture("javascript", "source-processor-plugins-blocks"));
			expect(log).toEqual(["one", "added"]);
			expect(other).toContain("three");
		});

		it("holds no skip of a node an edit took out", () => {
			let most = 0;
			const fire = VisitorIsolation.prototype._fire;
			const spy = jest
				.spyOn(VisitorIsolation.prototype, "_fire")
				.mockImplementation(
					/**
					 * @this {VisitorIsolation<NodeReader>}
					 * @param {Parameters<typeof fire>} args what a dispatch takes
					 */
					function counted(...args) {
						fire.apply(this, args);
						for (const state of this._states) {
							most = Math.max(most, state.skipped.length);
						}
					}
				);
			try {
				create()
					.use([
						{ [FunctionDeclaration]: (path) => path.skipChildren() },
						{ [FunctionDeclaration]: (path) => path.remove() }
					])
					.process(fixture("javascript", "source-processor-plugins-blocks"));
			} finally {
				spy.mockRestore();
			}
			expect(most).toBe(1);
		});
	});

	it("takes JavaScript's tree plugins and a visitor map in one array", () => {
		const { SourceProcessor, compressionPlugin, manglePlugin, parser } =
			webpack.javascript.syntax;
		const source = fixture("javascript", "source-processor-plugins");
		/** @type {string[]} */
		const names = [];
		const { code } = new SourceProcessor()
			.use([
				compressionPlugin,
				manglePlugin,
				{
					[parser.NodeType.Identifier]: (path) => {
						names.push(path.name());
					}
				}
			])
			.process(source, { mode: "minify" });
		expect(names.length).toBeGreaterThan(0);
		expect(code).toBe(
			new SourceProcessor()
				.use(compressionPlugin)
				.use(manglePlugin)
				.process(source, { mode: "minify" }).code
		);
	});
});
