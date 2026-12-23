"use strict";

/** @import { JavascriptPath as NodePath } from "../../../../lib/javascript/syntax-parser.js" */

/**
 * @param {string[]} log the visit log
 * @param {import("../../../helpers/fixture").SyntaxEnums} enums the JavaScript parser's enums
 * @returns {Record<number, (at: NodePath) => void>} a visitor setting the value JSON cannot hold
 */
const setNotANumber = (log, { NodeType }) => ({
	[NodeType.Literal]: (at) => {
		try {
			at.setValue(Number.NaN);
		} catch (err) {
			log.push(err.message);
		}
	}
});

module.exports = { setNotANumber };
