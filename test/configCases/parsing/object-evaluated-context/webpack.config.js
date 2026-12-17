"use strict";

const BasicEvaluatedExpression = require("../../../../lib/javascript/BasicEvaluatedExpression");

/** @import { TemplateLiteral } from "estree" */
/** @import Compiler from "../../../../lib/Compiler.js" */
/** @import JavascriptParser, { Range } from "../../../../lib/javascript/JavascriptParser.js" */
/** @import { Configuration } from "../../../../" */

const PLUGIN_NAME = "object-evaluated-context";

/**
 * Evaluates a `./dir/` template through a tap without `path`, so its parts
 * hold the template's ESTree objects rather than ids in the tree.
 * @param {TemplateLiteral} template the template
 * @returns {BasicEvaluatedExpression | undefined} the evaluation
 */
const evaluateTemplate = (template) => {
	const { quasis, expressions } = template;
	if (quasis[0].value.cooked !== "./dir/") return;
	/** @type {BasicEvaluatedExpression[]} */
	const quasiResults = [];
	/** @type {BasicEvaluatedExpression[]} */
	const parts = [];
	for (const [i, quasi] of quasis.entries()) {
		const quasiResult = new BasicEvaluatedExpression()
			.setString(/** @type {string} */ (quasi.value.cooked))
			.setRange(/** @type {Range} */ (quasi.range))
			.setExpression(quasi);
		quasiResults.push(quasiResult);
		parts.push(quasiResult);
		if (i < expressions.length) {
			const expression = expressions[i];
			parts.push(
				new BasicEvaluatedExpression()
					.setRange(/** @type {Range} */ (expression.range))
					.setExpression(expression)
			);
		}
	}
	return new BasicEvaluatedExpression()
		.setTemplateString(quasiResults, parts, "cooked")
		.setRange(/** @type {Range} */ (template.range));
};

/**
 * Taps every JavaScript parser the compilation makes.
 * @param {Compiler} compiler the compiler
 * @returns {void}
 */
const plugin = (compiler) => {
	compiler.hooks.compilation.tap(
		PLUGIN_NAME,
		(compilation, { normalModuleFactory }) => {
			normalModuleFactory.hooks.parser
				.for("javascript/auto")
				.tap(PLUGIN_NAME, (parser) => {
					/** @type {JavascriptParser} */ (parser).hooks.evaluate
						.for("TemplateLiteral")
						// ahead of the parser's own evaluation, which returns first
						.tap({ name: PLUGIN_NAME, stage: -10 }, (expression) =>
							evaluateTemplate(/** @type {TemplateLiteral} */ (expression))
						);
				});
		}
	);
};

/** @type {Configuration} */
module.exports = {
	plugins: [plugin]
};
