"use strict";

/**
 * @returns {string} a form whose `<div>` holds 25000 texts and comments
 */
const source = () =>
	`<form><div>${"a<!---->".repeat(25000)}b</form>c`;

/**
 * @param {string[]} log the visit log
 * @param {import("../../../helpers/fixture").SyntaxEnums} enums the HTML parser's enums
 * @returns {Record<number, EXPECTED_ANY>} visitors logging `+tag` and `-tag`
 */
const walk = (log, enums) => ({
	[enums.NodeType.Element]: {
		enter: (path) => {
			log.push(`+${path.name()}`);
		},
		exit: (path) => log.push(`-${path.name()}`)
	}
});


module.exports = {
	source,
	walk
};
