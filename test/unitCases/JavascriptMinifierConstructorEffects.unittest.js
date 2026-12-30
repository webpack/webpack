"use strict";

const vm = require("vm");
const jsMinify = require("../../lib/javascript/js-minify");

/**
 * @param {string} code a program
 * @returns {string} the program's result
 */
const run = (code) => {
	/** @type {{ result?: string }} */
	const context = {};
	vm.runInNewContext(code, context);
	return String(context.result);
};

describe("built-in constructor effects", () => {
	it.each([
		["Map", "set", "[[{}, 1]]"],
		["Set", "add", "[{}]"],
		["WeakMap", "set", "[[{}, 1]]"],
		["WeakSet", "add", "[{}]"]
	])(
		"keeps the adder lookup and call for %s",
		async (name, adder, iterable) => {
			for (const [write, argument] of [
				[
					`${name}.prototype.${adder} = function () { throw new Error("call"); }`,
					iterable
				],
				[`const p = ${name}.prototype; p.${adder} = 0`, iterable],
				[
					`Object.defineProperty(${name}.prototype, "${adder}", { get() { throw new Error("get"); } })`,
					"[]"
				]
			]) {
				const source = `globalThis.result = (function () {
				${write};
				try { new ${name}(${argument}); return "ok"; }
				catch (error) { return error.name + ":" + error.message; }
			})();`;
				const { code } = await jsMinify({ "input.js": source }, undefined, {
					ecma: 2020
				});
				expect(run(code)).toBe(run(source));
			}
		}
	);

	it.each([
		"4, { maxByteLength: 1 }",
		"4, { maxByteLength: -1 }",
		"4, { maxByteLength: { valueOf() { throw new Error('value'); } } }",
		"4, { get maxByteLength() { throw new Error('get'); } }"
	])(
		"keeps the ArrayBuffer options conversion in new ArrayBuffer(%s)",
		async (args) => {
			const source = `globalThis.result = (function () {
			try { new ArrayBuffer(${args}); return "ok"; }
			catch (error) { return error.name; }
		})();`;
			const { code } = await jsMinify({ "input.js": source }, undefined, {
				ecma: 2020
			});
			expect(run(code)).toBe(run(source));
		}
	);

	it.each([
		"new Map([[1, 2]])",
		"new Set([1])",
		"new WeakMap([[{}, 1]])",
		"new WeakSet([{}])",
		"new ArrayBuffer(4)",
		"new ArrayBuffer(4, undefined)"
	])("still drops an unused %s", async (source) => {
		const { code } = await jsMinify(
			{ "input.js": `${source}; globalThis.result = 1;` },
			undefined,
			{ ecma: 2020 }
		);
		expect(code).not.toContain("new ");
	});
});
