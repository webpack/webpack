"use strict";

const assert = require("node:assert/strict");
const vm = require("node:vm");
const { fixture } = require("../../helpers/fixture");
const { SourceProcessor } = require("../../../lib/javascript/syntax");

it("should read the free callee after an initializer that replaces it", () => {
	const source = fixture(
		"javascript",
		"minify-free-callee-accessor-read-order"
	);
	const { code } = new SourceProcessor().process(source, {
		sourceType: "script",
		mode: "minify",
		compress: { toplevel: false },
		mangle: { toplevel: false }
	});
	/** @type {string[]} */
	const calls = [];
	const scope = {
		/** @type {(value: { y: number }) => void} */
		h: () => {
			calls.push("original");
		},
		g() {
			scope.h = (value) => {
				calls.push(`replacement ${value.y}`);
			};
			return 1;
		}
	};

	assert(typeof code === "string");
	vm.runInNewContext(code, scope);
	assert.deepEqual(calls, ["replacement 1"]);
});
