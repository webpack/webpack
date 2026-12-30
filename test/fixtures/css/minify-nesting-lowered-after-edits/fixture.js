"use strict";

/** @typedef {{ source(): string, replaceWith(text: string): void, remove(): void }} EditedPath */

/**
 * @param {string[]} log the visit log
 * @param {import("../../../helpers/fixture").SyntaxEnums} enums the CSS parser's enums
 * @returns {Record<number, { enter: (path: EditedPath) => void }>} a visitor renaming, removing and nesting rules
 */
const editRules = (log, enums) => ({
	[enums.NodeType.QualifiedRule]: {
		enter: (path) => {
			const source = path.source();
			log.push(source);
			if (source.startsWith(".q")) path.replaceWith(".n &{top:1px}");
			else if (source.startsWith(".r")) path.remove();
			else if (source.startsWith(".flat")) path.replaceWith(".k{.l{top:0}}");
		}
	}
});

module.exports = { editRules };
