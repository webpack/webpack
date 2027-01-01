"use strict";

// webpack's HTML parser, compiled by its types and called by plain code.

/** @import { i32 } from "../../../../tooling/ironclad/ironclad" */
/** @import { Borrowed } from "../../../../tooling/ironclad/markers" */
/** @import { SyntaxTree } from "../../../../lib/html/syntax-core" */

const { parse, tree } = require("../../../../tooling/ironclad/html-parser-entry");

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

exports.page = () =>
	shown(() =>
		parse(
			"<!DOCTYPE html><html lang=en><title>T</title><p class='a b'>b &amp; c<table><td>1<td>2</table><svg><path d='M0 0'/></svg><!-- d --><script>let e</script>",
			0,
			{}
		)
	);
exports.misnested = () => shown(() => parse("<b><i>a</b>c</i><p>d<p>e", 0, {}));
