"use strict";

// webpack's CSS parser, compiled by its types and called by plain code.

/** @import { i32 } from "../../../../tooling/ironclad/ironclad" */
/** @import { Borrowed } from "../../../../tooling/ironclad/markers" */
/** @import { SyntaxTree } from "../../../../lib/css/syntax-core" */

const { blocksContents, declaration, stylesheet, tree } = require("../../../../tooling/ironclad/css-parser-entry");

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
		hash = (Math.imul(hash, 31) + built._aux0[i]) | 0;
		hash = (Math.imul(hash, 31) + built._aux1[i]) | 0;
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

const SOURCE =
	"/* a */ @media (min-width: 1px) { a:hover, #b { color: red !important; width: calc(1px + 2%) } } .c { --d: { e: f } } g { h";

exports.sheet = () => shown(() => stylesheet(SOURCE, 0, {}));
exports.commented = () =>
	shown(() => stylesheet(SOURCE, 0, { comment: (input, start, end) => end }));
exports.contents = () =>
	shown(() => blocksContents("color: red; & a { b: c } d: e", 0, {}));
exports.declared = () => shown(() => declaration("margin: 0 auto", 0, {}));
