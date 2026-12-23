"use strict";

/**
 * @param {string[]} log where visits are logged
 * @param {typeof import("../../../../lib/javascript/syntax-parser")} enums the parser's enums
 * @returns {Record<number, (path: import("../../../../lib/javascript/syntax-parser").JavascriptPath) => void>} a visitor moving a branch it detached first
 */
module.exports.moveConsequent = (log, { Field, NodeType }) => ({
	[NodeType.IfStatement]: (path) => {
		const consequent = path.field(0, Field.consequent);
		path.replaceWith(";", consequent);
		path.insert(Field.alternate, consequent);
	}
});
