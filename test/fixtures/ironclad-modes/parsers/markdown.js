"use strict";

// webpack's Markdown parser, compiled by its types and called by plain code.

/** @import { i32 } from "../../../../tooling/ironclad/ironclad" */
/** @import { Borrowed } from "../../../../tooling/ironclad/markers" */
/** @import { SyntaxTree } from "../../../../lib/markdown/syntax-core" */

const { parse, tree } = require("../../../../tooling/ironclad/markdown-parser-entry");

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
			"---\na: 1\n---\n# A *b* `c`\n\n- [d](e.md)\n  1. f\n\n> g\n\n```js\nh\n```\n",
			0,
			{ frontmatter: ["yaml"] }
		)
	);
