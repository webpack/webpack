"use strict";

const vm = require("vm");
const { css, javascript } = require("../../../");
const { fixture } = require("../../helpers/fixture");

/** @import { JavascriptProcessOptions } from "../../../lib/javascript/syntax-parser.js" */
/** @import { JavascriptPlugin } from "../../../lib/javascript/JavascriptSourceProcessor.js" */

const { SourceProcessor, compressionPlugin, manglePlugin, parser } =
	javascript.syntax;
const SOURCE = fixture("javascript", "minify-plugins-applied-with-use");
const PRINTED =
	"export function sum(first,second){const total=first+second;return total}";
const COMPRESSED = "export function sum(first,second){return first+second}";
const MINIFIED = "export function sum(t,o){return t+o}";

/**
 * @param {JavascriptPlugin[]} plugins the plugins applied, in order
 * @param {JavascriptProcessOptions=} options the process options
 * @returns {string} the source minified
 */
const print = (plugins, options) => {
	const processor = new SourceProcessor();
	for (const plugin of plugins) processor.use(plugin);
	return processor.process(SOURCE, { ...options, mode: "minify" }).code;
};

describe("JavaScript plugins applied with use", () => {
	it("compresses and mangles nothing by options alone", () => {
		expect(print([], { compress: {}, mangle: true })).toBe(PRINTED);
		expect(print([], { compress: true, toplevel: true })).toBe(PRINTED);
	});

	it("runs each plugin applied, options or not", () => {
		expect(print([compressionPlugin])).toBe(COMPRESSED);
		expect(print([compressionPlugin], { mangle: true })).toBe(COMPRESSED);
		expect(print([compressionPlugin, manglePlugin])).toBe(MINIFIED);
	});

	it("compresses before it mangles, whatever the order, once each", () => {
		expect(print([manglePlugin, compressionPlugin])).toBe(MINIFIED);
		expect(
			print([manglePlugin, compressionPlugin, manglePlugin, compressionPlugin])
		).toBe(MINIFIED);
	});

	it("turns a plugin off where its option is false", () => {
		const both = [compressionPlugin, manglePlugin];
		expect(print(both, { mangle: false })).toBe(COMPRESSED);
		expect(print(both, { compress: false, mangle: false })).toBe(PRINTED);
	});

	it("fills a name cache only once the print is done", () => {
		/** @type {NonNullable<JavascriptProcessOptions["nameCache"]>} */
		const nameCache = {};
		const processor = new SourceProcessor().use(manglePlugin).use({
			[parser.NodeType.Program]: {
				exit() {
					throw new Error("visitor failed");
				}
			}
		});
		expect(() =>
			processor.process(SOURCE, { mode: "minify", nameCache })
		).toThrow("visitor failed");
		expect(nameCache).toEqual({});
		print([manglePlugin], { nameCache });
		expect(Object.keys(nameCache)).toEqual(["vars"]);
	});

	it("prints as before after a print that threw anywhere", () => {
		const source = fixture("javascript", "minify-a-print-that-throws");
		const next = fixture("javascript", "minify-after-a-print-that-threw");
		/**
		 * @param {string} text the source
		 * @param {() => boolean=} retains asked of each top-level name
		 * @returns {string} it compressed
		 */
		const compress = (text, retains) =>
			new SourceProcessor().use(compressionPlugin).process(text, {
				mode: "minify",
				compress: { toplevel: true, top_retain: retains }
			}).code;
		const expected = compress(next);
		let threw = 0;
		for (let at = 0; at < 100; at++) {
			let asked = 0;
			try {
				compress(source, () => {
					if (asked++ === at) throw new Error("retains");
					return false;
				});
				break;
			} catch (error) {
				expect(/** @type {Error} */ (error).message).toBe("retains");
				threw++;
			}
			expect(compress(next)).toBe(expected);
		}
		expect(threw).toBeGreaterThan(5);
	});

	it("keeps the global names a script reads off the global object", () => {
		/**
		 * @param {string} code a script
		 * @returns {string[][]} the arguments of each call that logs
		 */
		const run = (code) => {
			/** @type {string[][]} */
			const logged = [];
			const context = vm.createContext(
				{
					console: {
						/**
						 * @param {(string | number | boolean)[]} values what is logged
						 * @returns {void}
						 */
						log: (...values) => {
							logged.push(values.map(String));
						}
					}
				},
				// So what follows an `await` logs before this returns.
				{ microtaskMode: "afterEvaluate" }
			);
			// Node.js 10 has no `globalThis`.
			vm.runInContext("this.globalThis = this", context);
			vm.runInContext(code, context);
			return logged;
		};
		/**
		 * @param {string} code a script
		 * @returns {boolean} whether this Node.js knows its syntax
		 */
		const parses = (code) => {
			try {
				return new vm.Script(code) !== null;
			} catch (err) {
				if (/** @type {Error} */ (err).name !== "SyntaxError") throw err;
				return false;
			}
		};
		const parts = fixture("javascript", "minify-script-names-read-every-way")
			.split("// part\n")
			.slice(1);
		let ran = 0;
		for (const part of parts) {
			if (!parses(part)) continue;
			const expected = run(part);
			ran++;
			for (const compress of [false, {}]) {
				const { code } = new SourceProcessor()
					.use(compressionPlugin)
					.use(manglePlugin)
					.process(part, {
						mode: "minify",
						sourceType: "script",
						compress,
						mangle: { toplevel: true }
					});
				expect({ part, code, logged: run(code) }).toEqual({
					part,
					code,
					logged: expected
				});
			}
		}
		expect(ran).toBeGreaterThan(110);
	});

	it("leaves a walk and a copy to the source as written", () => {
		const processor = new SourceProcessor()
			.use(compressionPlugin)
			.use(manglePlugin);
		expect(processor.process(SOURCE)).toBeUndefined();
		expect(processor.process(SOURCE, { mode: "copy" }).code).toBe(SOURCE);
	});

	it("is refused by a language applying no tree plugins", () => {
		const processor = new css.syntax.SourceProcessor();
		expect(() => {
			// @ts-expect-error CSS takes visitors only
			processor.use(compressionPlugin);
		}).toThrow("this language applies no tree plugins");
	});
});
