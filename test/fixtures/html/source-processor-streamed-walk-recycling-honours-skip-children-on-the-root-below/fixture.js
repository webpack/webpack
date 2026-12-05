"use strict";

/**
 * @param {string[]} log the visit log
 * @param {import("../../../helpers/fixture").SyntaxEnums} enums the HTML parser's enums
 * @returns {Record<number, EXPECTED_ANY>} visitors logging `+tag` and `-tag`, skipping the root's children
 */
const skipRoot = (log, enums) => ({
	[enums.NodeType.Document]: {
		enter: (path) => {
			log.push("+doc");
			path.skipChildren();
		},
		exit: () => log.push("-doc")
	},
	[enums.NodeType.Element]: {
		enter: (path) => log.push(`+${path.name()}`),
		exit: (path) => log.push(`-${path.name()}`)
	}
});


module.exports = {
	skipRoot
};
