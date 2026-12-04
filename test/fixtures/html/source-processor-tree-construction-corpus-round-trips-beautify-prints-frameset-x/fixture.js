"use strict";

/**
 * @param {string[]} values the run's answer
 * @returns {{ asserted: unknown[] }} the tree the fragment root holds, as the run's own tree with the document and its root left out
 */
const fragmentTree = (values) => {
	const lines = values[0] === "" ? [] : values[0].split("\n");
	if (!/^ {2}childNodes: Element\[\d+,\d+\] name="html"$/.test(lines[1])) {
		return { asserted: [values[0]] };
	}
	return {
		asserted: [
			lines
				.slice(2)
				.map((line) => line.slice(4))
				.join("\n")
		]
	};
};

module.exports = {
	fragmentTree
};
