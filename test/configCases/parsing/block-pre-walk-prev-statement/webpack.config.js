"use strict";

/** @import Compiler from "../../../../lib/Compiler.js" */
/** @import { Configuration } from "../../../../" */
/** @import JavascriptParser from "../../../../lib/javascript/JavascriptParser.js" */
/** @import { Statement, VariableDeclaration, Identifier } from "estree" */

const PLUGIN_NAME = "block-pre-walk-prev-statement";

/**
 * Taps the deprecated `blockPreStatement` hook, which walks every statement:
 * cutting `let d;` back to `let ` puts an ASI position at the next start.
 * @param {JavascriptParser} parser the parser
 * @param {Compiler["webpack"]} webpack the webpack the compiler runs
 * @returns {void}
 */
const tapParser = (parser, webpack) => {
	/** @type {boolean | undefined} */
	let asiAfterEdit;
	/** @type {[number, number] | undefined} */
	let originalRange;
	/** @type {Statement | undefined} */
	let edited;
	parser.hooks.blockPreStatement.tap(PLUGIN_NAME, (statement) => {
		if (!/probe\.js$/.test(parser.state.module.resource)) return;
		if (statement.type !== "VariableDeclaration") return;
		const { name } = /** @type {Identifier} */ (
			/** @type {VariableDeclaration} */ (statement).declarations[0].id
		);
		if (name === "d") {
			// the deprecated getter makes the walk's entries objects
			if (parser.statementPath === undefined) return;
			edited = statement;
			originalRange = /** @type {[number, number]} */ (statement.range);
			statement.range = [originalRange[0], originalRange[1] - 2];
		} else if (name === "x" && edited !== undefined) {
			asiAfterEdit = parser.isAsiPosition(
				/** @type {[number, number]} */ (statement.range)[0]
			);
			edited.range = originalRange;
		}
	});
	parser.hooks.expression.for("ASI_RESULT").tap(PLUGIN_NAME, (expression) => {
		const dep = new webpack.dependencies.ConstDependency(
			JSON.stringify(asiAfterEdit),
			/** @type {[number, number]} */ (expression.range)
		);
		dep.loc = parser.getLocation(expression);
		parser.state.module.addPresentationalDependency(dep);
		return true;
	});
};

/** @type {Configuration} */
module.exports = {
	plugins: [
		/**
		 * @param {Compiler} compiler the compiler
		 * @returns {void}
		 */
		(compiler) => {
			compiler.hooks.compilation.tap(
				PLUGIN_NAME,
				(compilation, { normalModuleFactory }) => {
					normalModuleFactory.hooks.parser
						.for("javascript/auto")
						.tap(PLUGIN_NAME, (parser) =>
							tapParser(
								/** @type {JavascriptParser} */ (parser),
								compiler.webpack
							)
						);
				}
			);
		}
	]
};
