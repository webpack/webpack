"use strict";

const vm = require("vm");
const jsMinify = require("../../lib/javascript/js-minify");
const { fixture } = require("../helpers/fixture");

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
	it.each(["map", "set", "weakmap", "weakset"])(
		"keeps the adder lookup and call for %s",
		async (name) => {
			for (const kind of ["call", "alias", "get"]) {
				const source = fixture(
					"javascript",
					`constructor-effects-${name}-${kind}`
				);
				const { code } = await jsMinify({ "input.js": source }, undefined, {
					ecma: 2020
				});
				expect(run(code)).toBe(run(source));
			}
		}
	);

	it.each(["short", "negative", "value", "get"])(
		"keeps the ArrayBuffer options conversion (%s)",
		async (kind) => {
			const source = fixture(
				"javascript",
				`constructor-effects-arraybuffer-${kind}`
			);
			const { code } = await jsMinify({ "input.js": source }, undefined, {
				ecma: 2020
			});
			expect(run(code)).toBe(run(source));
		}
	);

	it.each([
		"map",
		"set",
		"weakmap",
		"weakset",
		"arraybuffer",
		"arraybuffer-undefined"
	])("still drops an unused constructor (%s)", async (name) => {
		const source = fixture("javascript", `constructor-effects-unused-${name}`);
		const { code } = await jsMinify({ "input.js": source }, undefined, {
			ecma: 2020
		});
		expect(code).not.toContain("new ");
	});
});
