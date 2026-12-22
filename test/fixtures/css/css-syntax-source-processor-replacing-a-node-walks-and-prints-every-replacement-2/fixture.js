"use strict";

/**
 * @param {string[]} log the visit log
 * @param {import("../../../helpers/fixture").SyntaxEnums} enums the CSS parser's enums
 * @returns {Record<number, { enter: (path: { source(): string, replaceWith(text: string): void }) => void }>} a visitor replacing the hash until its node ids outgrow the marks
 */
const replaceFortyTimes = (log, enums) => {
	let visits = 0;
	return {
		[enums.NodeType.Hash]: {
			enter: (path) => {
				log.push(`${++visits} ${path.source()}`);
				if (visits <= 40) path.replaceWith("#ff0000");
			}
		}
	};
};

module.exports = { replaceFortyTimes };
