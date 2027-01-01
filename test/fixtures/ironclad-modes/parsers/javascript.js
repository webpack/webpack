"use strict";

// webpack's JavaScript parser, compiled by its types and called by plain code.

/** @import { i32 } from "../../../../tooling/ironclad/ironclad" */
/** @import { Borrowed } from "../../../../tooling/ironclad/markers" */
/** @import { SyntaxTree } from "../../../../lib/javascript/syntax-core" */

const { parse, tree } = require("../../../../tooling/ironclad/js-parser-entry");

/**
 * @param {Borrowed<SyntaxTree>} built a tree
 * @returns {i32} what its columns hold, as one number
 */
const digest = (built) => {
	/** @type {i32} */
	let hash = 0;
	for (let i = 1; i <= built._nodeCount; i++) {
		hash = (Math.imul(hash, 31) + built._types[i]) | 0;
		hash = (Math.imul(hash, 31) + built._starts[i]) | 0;
		hash = (Math.imul(hash, 31) + built._ends[i]) | 0;
		hash = (Math.imul(hash, 31) + built._flags[i]) | 0;
	}
	return hash;
};

const shown = (call) => {
	try {
		return [call(), tree()._nodeCount, digest(tree())];
	} catch (err) {
		return [err.name, err.message, err instanceof SyntaxError];
	}
};

const read = (source, sourceType, typescript) =>
	shown(() => parse(source, 0, { ecmaVersion: "latest", sourceType, typescript }));

exports.script = () =>
	read("for (const a of b) { c(a, /d/g, `e${1n}`); }", "script");
exports.module = () =>
	read("import a, { b as c } from 'd'; export default class extends a { #e = c?.(1); }", "module");
exports.refused = () => read("let a; let a;", "script");
for (const typescript of [true, "strip", false]) {
	exports[`typed ${typescript}`] = () =>
		read("type A<B> = B[]; const a: A<number> = [1] as const;", "module", typescript);
	exports[`enumerated ${typescript}`] = () =>
		read("enum A { B = 1 }", "module", typescript);
}
