"use strict";

/**
 * @param {string[]} log the visit log
 * @param {import("../../../helpers/fixture").SyntaxEnums} enums the CSS parser's enums
 * @returns {Record<number, { enter: (path: { name(): string, insert(field: number, text: string): void }) => void }>} visitors whose inserts outgrow the store a small stylesheet leaves
 */
const insertManyTimes = (log, enums) => ({
	[enums.NodeType.Declaration]: {
		enter: (path) => {
			if (path.name() !== "b") return;
			for (let i = 0; i < 400; i++) path.insert(enums.Field.value, "x");
		}
	},
	[enums.NodeType.QualifiedRule]: {
		enter: (path) => {
			for (let i = 0; i < 400; i++) {
				path.insert(enums.Field.declarations, `y${i}:1`);
			}
		}
	}
});

module.exports = { insertManyTimes };
