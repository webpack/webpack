"use strict";

// Past the streaming threshold (49152 nodes), so the walk enters open
// elements, flushes under them and recycles node ids.
// Its print, without end tags, has to outgrow the columns after ids were reused.
const BIG = 40000;

/**
 * @returns {string} a `<div>` the input leaves open over 40000 paragraphs and a comment that takes the node count guessed from its length past what streaming keeps
 */
const source = () =>
	`<div><section>${"<p><b>x</b></p>".repeat(BIG)}<!--${"x".repeat(100000)}-->`;

/**
 * @param {string[]} log the visit log
 * @param {import("../../../helpers/fixture").SyntaxEnums} enums the HTML parser's enums
 * @returns {Record<number, EXPECTED_ANY>} visitors logging `+tag` and `-tag`, skipping a `<div>`'s children
 */
const walk = (log, enums) => ({
	[enums.NodeType.Element]: {
		enter: (path) => {
			log.push(`+${path.name()}`);
			if (path.name() === "div") path.skipChildren();
		},
		exit: (path) => log.push(`-${path.name()}`)
	}
});


module.exports = {
	source,
	walk
};
