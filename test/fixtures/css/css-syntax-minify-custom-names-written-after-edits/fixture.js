"use strict";

/** @typedef {{ source(): string, replaceWith(text: string): void }} EditedPath */

/**
 * @param {string[]} log the visit log
 * @param {import("../../../helpers/fixture").SyntaxEnums} enums the CSS parser's enums
 * @returns {Record<number, { enter: (path: EditedPath) => void }>} a visitor having each rule name the other definition
 */
const renameNames = (log, enums) => {
	// Each name stands first in the rule stating it, which keeps it.
	const stated = new Set();
	return {
		[enums.NodeType.Ident]: {
			enter: (path) => {
				const source = path.source();
				log.push(source);
				if (!stated.has(source)) stated.add(source);
				else if (source === "--a") path.replaceWith("--b");
				else if (source === "--x") path.replaceWith("--y");
			}
		}
	};
};

module.exports = { renameNames };
