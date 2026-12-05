"use strict";

/**
 * @param {string[]} log the visit log
 * @param {import("../../../helpers/fixture").SyntaxEnums} enums the HTML parser's enums
 * @returns {Record<number, EXPECTED_ANY>} visitors skipping the root's children, logging its exit and each element
 */
const skipRoot = (log, enums) => {
	return {
		[enums.NodeType.Document]: {
			enter: (path) => path.skipChildren(),
			exit: () => log.push("-doc")
		},
		[enums.NodeType.Element]: {
			enter: (path) => log.push(`+${path.name()}`),
			exit: (path) => log.push(`-${path.name()}`)
		}
	};
};

module.exports = {
	skipRoot
};
