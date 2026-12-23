"use strict";

/** @import { JavascriptPath as NodePath } from "../../../../lib/javascript/syntax-parser.js" */

/**
 * @param {string[]} log the visit log
 * @param {import("../../../helpers/fixture").SyntaxEnums} enums the JavaScript parser's enums
 * @returns {Record<number, (at: NodePath) => void>} a visitor setting texts written and read apart, refused where they disagree
 */
const setTexts = (log, { NodeType }) => ({
	[NodeType.TemplateElement]: (at) => {
		for (const value of [
			{ raw: "\\n", cooked: "x" },
			{ raw: "\\u", cooked: null },
			{ raw: "\\n", cooked: "\n" }
		]) {
			try {
				at.setValue(value);
				log.push(JSON.stringify(at.value()));
			} catch (err) {
				log.push(err.message);
			}
		}
	}
});

module.exports = { setTexts };
