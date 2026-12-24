"use strict";

const { fixture } = require("../helpers/fixture");
const webpack = require("../..");

/** @typedef {import("../helpers/fixture").NodeReader & { state?: { count: number } }} NodeReader */
/** @typedef {(path: NodeReader) => void | Promise<void>} Visitor */
/** @typedef {{ [type: number]: Visitor | { enter?: Visitor, exit?: Visitor } }} Visitors */
/** @typedef {{ mode?: string, as?: string, state?: { count: number }, source?: string, content?: string, renderEmbeddedSource?: (source: string) => Promise<string> }} Options */
/** @typedef {import("../../lib/util/SourceProcessor").KeptTree} KeptTree */

/**
 * The members these tests call, alike in every language.
 * @typedef {object} Processor
 * @property {(plugins: Visitors | Visitors[] | number[], visitor?: Visitor | Visitors) => Processor} use applies plugins
 * @property {((source: string, options: Options & { tree: true }) => { tree: KeptTree }) & ((source: string | KeptTree, options?: Options) => { code: string, map?: { mappings: string } })} process walks, prints or keeps a source
 * @property {(source: string | KeptTree, options?: Options) => Promise<{ code: string, map?: { mappings: string } }>} processAsync prints a source, waiting for what is async
 */

/**
 * @typedef {object} Language
 * @property {"css" | "html" | "javascript" | "markdown"} name the language
 * @property {string} outer the node type that holds the first leaves
 * @property {string} leaf the leaves' node type
 * @property {string} removable a node type an edit can take out
 * @property {string} replacement a node's text to put in its place
 */

/** @type {Language[]} */
const LANGUAGES = [
	{
		name: "css",
		outer: "QualifiedRule",
		leaf: "Declaration",
		removable: "Declaration",
		replacement: "color: blue"
	},
	{
		name: "html",
		outer: "Element",
		leaf: "Text",
		removable: "Text",
		replacement: "New"
	},
	{
		name: "javascript",
		outer: "FunctionDeclaration",
		leaf: "Identifier",
		removable: "ExpressionStatement",
		replacement: "three;"
	},
	{
		name: "markdown",
		outer: "Blockquote",
		leaf: "Text",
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

/**
 * @returns {Promise<void>} settled in a later turn of the event loop
 */
const later = () =>
	new Promise((resolve) => {
		setImmediate(resolve);
	});

/**
 * @param {() => Promise<{ code: string }> | { code: string }} run a print
 * @returns {Promise<string>} the code, or what the print refused
 */
const outcomeOf = async (run) => {
	try {
		return (await run()).code;
	} catch (error) {
		return /** @type {Error} */ (error).message;
	}
};

/**
 * Runs a plugin as sync visitors and as `async` ones, comparing the prints and
 * the nodes visited.
 * @param {Language["name"]} name the language
 * @param {string} source the source
 * @param {(visit: (visitor: Visitor) => Visitor) => Visitors | Visitors[]} plugins builds the plugins, `visit` wrapping each visitor
 * @param {Options=} options process options
 * @returns {Promise<string>} what both printed
 */
const expectAlike = async (
	name,
	source,
	plugins,
	options = { mode: "minify" }
) => {
	const { create } = syntaxOf(name);
	/** @type {string[]} */
	const syncLog = [];
	/** @type {string[]} */
	const asyncLog = [];
	const expected = await outcomeOf(() =>
		create()
			.use(
				plugins((visitor) => (path) => {
					syncLog.push(`${path.type()} ${path.source()}`);
					visitor(path);
				})
			)
			.process(source, options)
	);
	const actual = await outcomeOf(() =>
		create()
			.use(
				plugins((visitor) => async (path) => {
					await null;
					asyncLog.push(`${path.type()} ${path.source()}`);
					await visitor(path);
				})
			)
			.processAsync(source, options)
	);
	expect(actual).toBe(expected);
	expect(asyncLog).toEqual(syncLog);
	return actual;
};

/** @returns {void} nothing, and edits nothing */
const look = () => {};

describe("SourceProcessor async visitors", () => {
	for (const { name, outer, leaf, removable, replacement } of LANGUAGES) {
		describe(name, () => {
			const { create, NodeType } = syntaxOf(name);
			const source = fixture(name, "source-processor-plugins");

			/**
			 * @param {(visitor: Visitor) => Visitor} visit wraps each visitor
			 * @returns {Visitors} visitors for every node, on both phases
			 */
			const everywhere = (visit) => {
				/** @type {Visitors} */
				const visitors = {};
				for (const type of Object.values(NodeType)) {
					visitors[type] = { enter: visit(look), exit: visit(look) };
				}
				return visitors;
			};

			for (const mode of ["minify", "beautify"]) {
				it(`visits and prints as sync visitors do in a ${mode} print`, async () => {
					await expectAlike(name, source, everywhere, { mode });
				});

				it(`edits as sync visitors do in a ${mode} print`, async () => {
					let visited = 0;
					/** @type {Visitor} */
					const removeFirst = (path) => {
						if (visited++ % 2 === 0) path.remove();
					};
					const removed = await expectAlike(
						name,
						source,
						(visit) => {
							visited = 0;
							return [
								{ [NodeType[removable]]: visit(removeFirst) },
								{ [NodeType[leaf]]: { enter: visit(look), exit: visit(look) } }
							];
						},
						{ mode }
					);
					expect(removed).not.toBe(create().process(source, { mode }).code);
					await expectAlike(
						name,
						source,
						(visit) => {
							visited = 0;
							return {
								[NodeType[removable]]: visit((path) => {
									// What it puts in is visited too.
									if (visited++ === 0) path.replaceWith(replacement);
								})
							};
						},
						{ mode }
					);
					await expectAlike(
						name,
						source,
						(visit) => {
							visited = 0;
							return { [NodeType[removable]]: { exit: visit(removeFirst) } };
						},
						{ mode }
					);
				});
			}

			it("skips children and stops after an await", async () => {
				for (const control of ["skipChildren", "stop"]) {
					await expectAlike(name, source, (visit) => [
						{
							...everywhere(visit),
							[NodeType[outer]]: visit((path) => {
								path[/** @type {"stop" | "skipChildren"} */ (control)]();
							})
						},
						everywhere(visit)
					]);
					await expectAlike(name, source, (visit) => ({
						...everywhere(visit),
						[NodeType[outer]]: visit((path) => {
							path[/** @type {"stop" | "skipChildren"} */ (control)]();
						})
					}));
				}
			});

			it("waits for one visitor before it fires the next", async () => {
				/** @type {string[]} */
				const log = [];
				await create()
					.use([
						{
							[NodeType[leaf]]: async () => {
								log.push("start");
								await later();
								log.push("end");
							}
						},
						{
							// Not `async`, yet waited for beside one that is.
							[NodeType[leaf]]: () =>
								later().then(() => {
									log.push("next");
								})
						}
					])
					.processAsync(source, { mode: "minify" });
				expect(log.length).toBeGreaterThan(3);
				expect(log).toEqual(
					Array.from(log, (_, i) => ["start", "end", "next"][i % 3])
				);
			});

			it("lets other runs go on while a visitor is waited for", async () => {
				const options = { mode: "minify" };
				const plain = create().process(source, options).code;
				/** @type {string[]} */
				const nested = [];
				/** @type {boolean[]} */
				const kept = [];
				const processor = create().use({
					[NodeType[leaf]]: async (path) => {
						const before = path.source();
						await later();
						nested.push(create().process(source, options).code);
						nested.push(
							(
								await create()
									.use({ [NodeType[leaf]]: async () => later() })
									.processAsync(source, options)
							).code
						);
						kept.push(path.source() === before);
					}
				});
				const runs = await Promise.all([
					processor.processAsync(source, options),
					processor.processAsync(source, options),
					processor.processAsync(source, options)
				]);
				expect(runs.map(({ code }) => code)).toEqual([plain, plain, plain]);
				expect(new Set(nested)).toEqual(new Set([plain]));
				expect(new Set(kept)).toEqual(new Set([true]));
			});

			it("names the node an async visitor rejected at and leaves nothing behind", async () => {
				const processor = create().use({
					[NodeType[leaf]]: async () => {
						await later();
						throw new Error("rejected");
					}
				});
				await expect(
					processor.processAsync(source, { mode: "minify" })
				).rejects.toThrow(
					new RegExp(`^rejected \\(in the visitor of ${leaf} at \\d+:\\d+\\)$`)
				);
				await expectAlike(name, source, everywhere);
			});

			it("prints a kept tree and hands visitors the state", async () => {
				const options = { mode: "minify" };
				const { tree } = create().process(source, { ...options, tree: true });
				const state = { count: 0 };
				const { code } = await create()
					.use({
						[NodeType[leaf]]: async (path) => {
							await later();
							/** @type {{ count: number }} */ (path.state).count++;
						}
					})
					.processAsync(tree, { ...options, state });
				expect(code).toBe(create().process(source, options).code);
				expect(state.count).toBeGreaterThan(1);
			});

			it("refuses what cannot wait", async () => {
				const processor = create().use({ [NodeType[leaf]]: async () => {} });
				expect(() => processor.process(source, { mode: "minify" })).toThrow(
					"SourceProcessor.process(): a visitor is async, which only processAsync() waits for"
				);
				await expect(processor.processAsync(source, {})).rejects.toThrow(
					'async visitors need a print\'s mode, "minify" or "beautify", not undefined'
				);
			});

			it("refuses a path used once its run ended", async () => {
				/** @type {NodeReader[]} */
				const paths = [];
				await create()
					.use({
						[NodeType[leaf]]: {
							exit: async (path) => {
								paths.push(path);
							}
						}
					})
					.processAsync(source, { mode: "minify" });
				expect(() => paths[0].source()).toThrow(
					"SourceProcessor: a visitor's path was used after its processAsync() run ended; await what uses it"
				);
			});
		});
	}

	it("edits a node it visited already and visits what goes in it", async () => {
		const { create, NodeType } = syntaxOf("css");
		const { Field } = webpack.css.syntax.parser;
		/** @type {string[]} */
		const visited = [];
		let kept = 0;
		const result = await create()
			.use({
				[NodeType.Function]: async (path) => {
					await later();
					if (path.name() !== "invert") {
						if (kept === 0) kept = path.node;
						return;
					}
					const [added] = path.insert(Field.value, "h(c)", kept);
					path.insert(Field.value, "d", added);
				},
				[NodeType.Ident]: {
					enter: async (path) => {
						await later();
						visited.push(path.source());
					}
				}
			})
			.processAsync(
				fixture(
					"css",
					"css-syntax-minify-the-value-transforms-rejection-paths-the-whitespace-between-4"
				),
				{ mode: "minify" }
			);
		expect(result.code).toBe("a{filter:brightness(0 h(c d))invert()}");
		expect(visited).toEqual(["a", "c", "d"]);
	});

	it("sets the value of a node it visited already", async () => {
		const { create, NodeType } = syntaxOf("markdown");
		let first = 0;
		const result = await create()
			.use({
				[NodeType.Text]: async (path) => {
					await later();
					if (first === 0) first = path.node;
					else path.setValue("x", first);
				}
			})
			.processAsync(fixture("markdown", "source-processor-plugins"), {
				mode: "minify"
			});
		expect(result.code).toBe("> x\n\ntwo");
	});

	it("visits markup nested deeper than calls can", async () => {
		const { create, NodeType } = syntaxOf("html");
		const {
			source: nested
		} = require("../fixtures/html/parse-html-block-start-tags-check-for-an-open-p-in-linear-time-at-any-depth/fixture");

		const source = nested(20000);
		const visitors = {
			[NodeType.Text]: async () => {
				await later();
			}
		};
		const { code } = await create()
			.use(visitors)
			.processAsync(source, { mode: "minify" });
		expect(code === create().process(source, { mode: "minify" }).code).toBe(
			true
		);
	});

	it("keeps a tree to the run that waits over it", async () => {
		const { create, NodeType } = syntaxOf("javascript");
		const { tree } = create().process(
			fixture("javascript", "source-processor-plugins"),
			{ tree: true }
		);
		const waiting = create()
			.use({
				[NodeType.Identifier]: async () => {
					await later();
				}
			})
			.processAsync(tree, { mode: "minify" });
		await Promise.resolve();
		expect(() => create().process(tree, { mode: "minify" })).toThrow(
			"javascript syntax: process was given a tree a run of it is still reading"
		);
		expect(() => tree.release()).toThrow(
			"javascript syntax: release() was called on a tree a run is still reading"
		);
		expect((await waiting).code).toBe("function first(){one}two;");
		tree.release();
	});

	it("mangles and compresses alike while other runs wait beside it", async () => {
		const { SourceProcessor, compressionPlugin, manglePlugin, parser } =
			webpack.javascript.syntax;
		const { NodeType } = parser;
		const sources = [
			"source-processor-plugins",
			"javascript-minifier-inlines-folds-and-drops-past-an-unread-write-in-one-pass",
			"minify-statements-running-nothing",
			"minify-drop-console-branches"
		].map((name) => fixture("javascript", name));
		for (const compress of [true, false]) {
			/** @type {import("../../lib/javascript/syntax-printer").MinifyOptions & { mode: "minify" }} */
			const options = { mode: "minify", compress, mangle: { toplevel: true } };
			const create = () =>
				new SourceProcessor().use(compressionPlugin).use(manglePlugin);
			const expected = sources.map(
				(source) => create().process(source, options).code
			);
			const actual = await Promise.all(
				sources.map((source) =>
					create()
						.use({
							[NodeType.Identifier]: async () => {
								await later();
							}
						})
						.processAsync(source, options)
				)
			);
			expect(actual.map(({ code }) => code)).toEqual(expected);
		}
	});

	it("applies visitors added while it waits to the next run", async () => {
		const { create, NodeType } = syntaxOf("css");
		const processor = create();
		let added = false;
		let calls = 0;
		processor.use({
			[NodeType.Declaration]: async () => {
				await later();
				if (added) return;
				added = true;
				processor.use({
					[NodeType.Declaration]: () => {
						calls++;
					}
				});
			}
		});
		const source = fixture("css", "source-processor-plugins");
		await processor.processAsync(source, { mode: "minify" });
		expect(calls).toBe(0);
		await processor.processAsync(source, { mode: "minify" });
		expect(calls).toBe(3);
	});

	it("forgets the async visitors of a map it refused", () => {
		const { create, NodeType } = syntaxOf("css");
		const processor = create();
		expect(() =>
			processor.use({
				[NodeType.Declaration]: async () => {},
				[/** @type {number} */ (/** @type {string | number} */ ("invalid"))]:
					() => {}
			})
		).toThrow("is no node type");
		expect(() =>
			processor.process(fixture("css", "source-processor-plugins"), {
				mode: "minify"
			})
		).not.toThrow();
	});

	it("refuses another JavaScript walk before the first await alone", async () => {
		const { create, NodeType } = syntaxOf("javascript");
		const source = fixture("javascript", "source-processor-plugins");
		/** @type {string[]} */
		const log = [];
		await create()
			.use({
				[NodeType.Program]: async () => {
					for (let i = 0; i < 2; i++) {
						log.push(
							await outcomeOf(() =>
								create()
									.use({ [NodeType.Program]: async () => {} })
									.processAsync(source, { mode: "minify" })
							)
						);
					}
				}
			})
			.processAsync(source, { mode: "minify" });
		expect(log).toEqual([
			"javascript syntax: process() is already running; a visitor cannot start another JavaScript walk",
			create().process(source, { mode: "minify" }).code
		]);
	});

	it("waits for a renderer as well as for visitors", async () => {
		const { create, NodeType } = syntaxOf("html");
		const source = fixture("html", "minimize-css-options");
		/** @type {Options} */
		const options = {
			mode: "minify",
			renderEmbeddedSource: async (css) => {
				await later();
				return css.trim();
			}
		};
		const { code } = await create()
			.use({ [NodeType.Element]: async () => later() })
			.processAsync(source, options);
		expect(code).toBe((await create().processAsync(source, options)).code);
	});

	it("runs JavaScript's tree plugins before async visitors", async () => {
		const { SourceProcessor, compressionPlugin, manglePlugin, parser } =
			webpack.javascript.syntax;
		const source = fixture("javascript", "source-processor-plugins");
		/** @type {string[]} */
		const names = [];
		const { code } = await new SourceProcessor()
			.use([
				compressionPlugin,
				manglePlugin,
				{
					[parser.NodeType.Identifier]: async (path) => {
						await later();
						names.push(path.name());
					}
				}
			])
			.processAsync(source, { mode: "minify" });
		expect(names.length).toBeGreaterThan(0);
		expect(code).toBe(
			new SourceProcessor()
				.use([compressionPlugin, manglePlugin])
				.process(source, { mode: "minify" }).code
		);
	});

	describe("JavaScript edits before a compressing print", () => {
		const { SourceProcessor, compressionPlugin, manglePlugin, parser } =
			webpack.javascript.syntax;
		const { NodeType } = parser;
		/** @typedef {{ [source: string]: string | null }} Edits by a statement's source, the text put in its place, null to take it out */
		/** @type {{ name: string, edits: Edits, printed: string }[]} */
		const RUNS = [
			{
				name: "java-script-node-path-edits-names-edits-add-while-compressing",
				edits: {
					"DEAD;": "var dead = mark(0);",
					"READS;": "mark(unread, first);",
					"WRITES;": "counted = 4; mark(counted);",
					"DECLARES;": "let e = mark(1); mark(e);",
					"LOOPS;": null
				},
				printed:
					"if(0){var dead;mark(1)}function r(first){var counted=1,unread=2;mark(unread,first),counted=4,mark(counted);let e=mark(1);return mark(e),3+first}mark(r(5)),mark(r(6));"
			},
			{
				name: "java-script-node-path-edits-names-edits-take-out-while-compressing",
				edits: { "TAKEN;": "mark(alias);", "var other = 3;": null },
				printed:
					"function a(){var a=1,alias=a;mark(alias),mark(alias),a=next(),mark(a),mark(a),mark(other)}a();a();"
			}
		];
		/** @type {import("../../lib/javascript/syntax-printer").MinifyOptions & { mode: "minify", sourceType: "script" }} */
		const options = {
			mode: "minify",
			sourceType: "script",
			compress: { toplevel: true },
			mangle: { toplevel: true }
		};
		const create = () =>
			new SourceProcessor().use([compressionPlugin, manglePlugin]);
		/**
		 * @param {{ source: () => string, remove: () => void, replaceWith: (text: string) => number[] }} path a statement's
		 * @param {Edits} edits what is put in the statements' place
		 * @returns {void}
		 */
		const edit = (path, edits) => {
			const text = edits[path.source()];
			if (text === null) path.remove();
			else if (text !== undefined) path.replaceWith(text);
		};
		/**
		 * @param {{ name: string, edits: Edits }} run a fixture and its edits
		 * @param {() => void=} meanwhile what runs while each visitor waits
		 * @returns {Promise<string>} what an async visitor making them prints
		 */
		const printAsync = async ({ name, edits }, meanwhile) => {
			const { code } = await create()
				.use([NodeType.ExpressionStatement, NodeType.VariableDeclaration], {
					enter: async (path) => {
						await later();
						if (meanwhile !== undefined) meanwhile();
						edit(path, edits);
						await later();
					}
				})
				.processAsync(fixture("javascript", name), options);
			return code;
		};

		it("keeps the variables an async visitor's edits reach", async () => {
			for (const run of RUNS) {
				expect(await printAsync(run)).toBe(run.printed);
			}
		});

		it("keeps each run's own while two overlap and others print between", async () => {
			const source = fixture("javascript", RUNS[1].name);
			/**
			 * @returns {void}
			 */
			const printBetween = () => {
				const { code } = create()
					.use([NodeType.ExpressionStatement, NodeType.VariableDeclaration], {
						enter: (path) => edit(path, RUNS[1].edits)
					})
					.process(source, options);
				expect(code).toBe(RUNS[1].printed);
			};
			const printed = await Promise.all([
				...RUNS.map((run) => printAsync(run)),
				printAsync(RUNS[0], printBetween)
			]);
			expect(printed).toEqual([
				RUNS[0].printed,
				RUNS[1].printed,
				RUNS[0].printed
			]);
		});
	});

	it("visits a CSS block's contents, its comments and what the input left open", async () => {
		const { NodeType } = syntaxOf("css");
		const all = Object.values(NodeType);
		/**
		 * @param {(path: NodeReader) => boolean} removes whether a node goes
		 * @returns {(visit: (visitor: Visitor) => Visitor) => Visitors} the plugin
		 */
		const removing = (removes) => (visit) => {
			/** @type {Visitors} */
			const visitors = {};
			for (const type of all) {
				visitors[type] = {
					exit: visit((path) => {
						if (removes(path)) path.remove();
					})
				};
			}
			return visitors;
		};
		const open = fixture(
			"css",
			"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-41"
		);
		const printed = await expectAlike(
			"css",
			open,
			removing(
				(path) =>
					path.type() === NodeType.Whitespace &&
					path.start() > open.indexOf("f(")
			)
		);
		expect(printed.endsWith("f(g")).toBe(true);
		const commented = fixture(
			"css",
			"css-syntax-minify-the-value-transforms-rejection-paths-a-comment-parting-two"
		);
		for (const mode of ["minify", "beautify"]) {
			expect(
				await expectAlike(
					"css",
					commented,
					removing((path) => path.type() === NodeType.QualifiedRule),
					{ mode }
				)
			).toBe("");
		}
		for (const removes of [true, false]) {
			await expectAlike(
				"css",
				fixture(
					"css",
					"stylelint-no-invalid-position-declaration-27367332188f"
				),
				removing((path) => removes && path.type() === NodeType.Declaration),
				{ mode: "minify", as: "block-contents" }
			);
		}
	});

	it("visits comments behind the last CSS rule and drops what an edit added and took out", async () => {
		const { NodeType } = syntaxOf("css");
		/** @type {(visit: (visitor: Visitor) => Visitor) => Visitors} */
		const comments = (visit) => ({ [NodeType.Comment]: visit(look) });
		const source = fixture(
			"css",
			"css-syntax-the-per-transform-switches-comments-matches-a-global-pattern-from-the"
		);
		await expectAlike("css", source, comments, { mode: "beautify" });
		let count = 0;
		expect(
			await expectAlike(
				"css",
				fixture("css", "source-processor-plugins"),
				(visit) => {
					count = 0;
					return {
						[NodeType.Declaration]: visit((path) => {
							if (count++ === 0) path.replaceWith("--added: 1");
							else if (path.source().startsWith("--added")) path.remove();
						})
					};
				},
				{ mode: "beautify" }
			)
		).not.toContain("--added");
	});

	describe("CSS edits in one pass", () => {
		const { create, NodeType } = syntaxOf("css");
		const source = fixture("css", "source-processor-edits");

		/**
		 * @param {string} type the node type to visit
		 * @param {string} text what the source of the nodes to take out starts with
		 * @param {string} mode the print mode
		 * @returns {Promise<string>} what a sync and an `async` removal both print
		 */
		const without = (type, text, mode) =>
			expectAlike(
				"css",
				source,
				(visit) => ({
					[NodeType[type]]: visit((path) => {
						if (path.source().startsWith(text)) path.remove();
					})
				}),
				{ mode }
			);

		it("prints anew what it printed before a later sibling went", async () => {
			expect(await without("Delim", "=", "minify")).toContain(
				'[title"b"i]{color:red}'
			);
			expect(await without("Whitespace", " ", "minify")).toContain(
				"[title=b i]{"
			);
			expect(await without("Comma", ",", "minify")).toContain(
				'font:1px"Sample Gothic"serif'
			);
		});

		it("drops the comments of what went and keeps the others once", async () => {
			const code = await without("Declaration", "font-weight", "beautify");
			expect(code).not.toContain("gone");
			expect(code.split("/* suffix */")).toHaveLength(2);
			expect(code.split("/* kept */")).toHaveLength(2);
			const other = await without("Declaration", "margin", "beautify");
			expect(other.split("/* gone */")).toHaveLength(2);
			expect(other.split("/* kept */")).toHaveLength(2);
		});

		it("finds an escaped call in what an edit wrote anew", async () => {
			expect(
				await expectAlike(
					"css",
					fixture("css", "source-processor-edits-escaped-call"),
					(visit) => ({
						[NodeType.Ident]: visit((path) => {
							if (path.source() === "a") path.replaceWith("b");
						})
					})
				)
			).toBe("b{color:var(--x,WHITE)}");
		});

		it("visits nothing inside a node an enter visitor took out", () => {
			const { parser } = webpack.css.syntax;
			for (const type of [
				NodeType.QualifiedRule,
				NodeType.AtRule,
				NodeType.Declaration,
				NodeType.SimpleBlock
			]) {
				for (const mode of ["minify", "beautify", undefined]) {
					/** @type {number[]} */
					const inside = [];
					let from = 0;
					let end = -1;
					/** @type {Visitors} */
					const visitors = {};
					for (const each of Object.values(parser.NodeType)) {
						visitors[each] = {
							enter: (path) => {
								const [start, to] = path.range();
								if (start >= from && start < end) {
									inside.push(path.type());
								} else if (each === type) {
									from = start;
									end = to;
									path.remove();
								}
							}
						};
					}
					create()
						.use(visitors)
						.process(source, mode ? { mode } : {});
					expect(end).toBeGreaterThan(0);
					expect(inside).toEqual([]);
				}
			}
		});
	});

	it("refuses an async run from a direct parse's callback", async () => {
		/** @type {Promise<string>[]} */
		const runs = [];
		/**
		 * @param {Language["name"]} name the language
		 * @param {string} source the source
		 * @returns {{ parseError: () => void }} parse options starting a run at each error
		 */
		const starting = (name, source) => {
			const { create, NodeType } = syntaxOf(name);
			return {
				parseError: () => {
					runs.push(
						outcomeOf(() =>
							create()
								.use({ [Object.values(NodeType)[0]]: async () => {} })
								.processAsync(source, { mode: "minify" })
						)
					);
				}
			};
		};
		const css = fixture(
			"css",
			"css-syntax-parse-error-callback-reports-a-b-open"
		);
		webpack.css.syntax.parser.parseAStylesheet(css, 0, starting("css", css));
		const html = fixture(
			"html",
			"parse-html-parse-error-forwards-the-option-to-the-tokenizer"
		);
		webpack.html.syntax.parser.parseHtml(html, 0, starting("html", html));
		const started = runs.length;
		const markdown = fixture(
			"markdown",
			"marked-suite-backtick-fence-eof-interrupts-paragraph"
		);
		webpack.markdown.syntax.parser.parseMarkdown(
			markdown,
			0,
			starting("markdown", markdown)
		);
		expect(runs.length).toBeGreaterThan(started);
		for (const message of await Promise.all(runs)) {
			expect(message).toMatch(/callback; call it once the parse returns$/);
		}
	});

	it("maps an async print to its source", async () => {
		const { create, NodeType } = syntaxOf("css");
		const source = fixture("css", "source-processor-plugins");
		const options = { mode: "minify", source: "a.css", content: source };
		const { map } = await create()
			.use({ [NodeType.Declaration]: async () => {} })
			.processAsync(source, options);
		expect(map).toEqual(create().process(source, options).map);
	});

	it("fires only exit visitors at HTML printed as its source has it", async () => {
		const { NodeType } = syntaxOf("html");
		await expectAlike(
			"html",
			fixture("html", "as-written-document-rewrites-whole-start-tags"),
			(visit) => {
				/** @type {Visitors} */
				const visitors = {};
				for (const type of Object.values(NodeType)) {
					visitors[type] = { enter: visit(look), exit: visit(look) };
				}
				return visitors;
			}
		);
	});
});
