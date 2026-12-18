"use strict";

const ConstDependency = require("../../../../lib/dependencies/core/ConstDependency");
const {
	approve,
	evaluateToBoolean,
	evaluateToIdentifier,
	evaluateToNumber,
	evaluateToString,
	expressionIsUnsupported,
	getArgumentsRange,
	skipTraversal,
	toConstantDependency
} = require("../../../../lib/javascript/JavascriptParserHelpers");

/** @import Compiler from "../../../../lib/Compiler.js" */
/** @import JavascriptParser from "../../../../lib/javascript/JavascriptParser.js" */
/** @import { Configuration } from "../../../../" */

const PLUGIN_NAME = "object-tap-helpers";
const PATH_TAP = { name: PLUGIN_NAME, path: /** @type {const} */ (true) };

/**
 * Taps the parser as a plugin outside webpack does: `toConstantDependency` on
 * object taps, its deprecated ESTree form, and the other helpers on path taps.
 * @param {JavascriptParser} parser the parser
 * @returns {void}
 */
const tapParser = (parser) => {
	parser.hooks.evaluateTypeof
		.for("HELPER_FLAG")
		.tap(PATH_TAP, evaluateToString("string"));
	parser.hooks.typeof
		.for("HELPER_FLAG")
		.tap(PLUGIN_NAME, toConstantDependency(parser, JSON.stringify("string")));
	// RushStack's hashed-folder-copy-plugin uses a plain evaluateTypeof tap.
	parser.hooks.evaluateTypeof
		.for("HELPER_LEGACY_FLAG")
		.tap(PLUGIN_NAME, evaluateToString("function"));
	parser.hooks.evaluateIdentifier
		.for("HELPER_ON")
		.tap(PATH_TAP, evaluateToBoolean(true));
	parser.hooks.expression
		.for("HELPER_ON")
		.tap(PLUGIN_NAME, toConstantDependency(parser, "true"));
	parser.hooks.evaluateIdentifier
		.for("HELPER_COUNT")
		.tap(PATH_TAP, evaluateToNumber(3));
	parser.hooks.expression
		.for("HELPER_COUNT")
		.tap(PLUGIN_NAME, toConstantDependency(parser, "3"));
	for (const [
		name,
		truthy
	] of /** @type {[string, boolean | null | undefined][]} */ ([
		["HELPER_TRUTHY", true],
		["HELPER_FALSY", false],
		["HELPER_NULLISH", null],
		["HELPER_UNKNOWN", undefined]
	])) {
		parser.hooks.evaluateIdentifier.for(name).tap(
			PATH_TAP,
			evaluateToIdentifier(name, name, () => [], truthy)
		);
	}
	parser.hooks.expression
		.for("HELPER_UNSUPPORTED")
		.tap(
			PATH_TAP,
			expressionIsUnsupported(parser, "HELPER_UNSUPPORTED is not supported")
		);
	parser.hooks.evaluateTypeof
		.for("HELPER_OBJECT.member")
		.tap(PATH_TAP, evaluateToString("number"));
	parser.hooks.typeof
		.for("HELPER_OBJECT.member")
		.tap(PLUGIN_NAME, toConstantDependency(parser, JSON.stringify("number")));
	// a label tap taking the statement leaves its body unwalked
	parser.hooks.label.for("helperLabel").tap(PLUGIN_NAME, () => true);
	parser.hooks.canRename.for("HELPER_TRUTHY").tap(PLUGIN_NAME, approve);
	parser.hooks.expression
		.for("HELPER_TRUTHY")
		.tap(PLUGIN_NAME, toConstantDependency(parser, "true"));
	parser.hooks.call.for("Number").tap(PLUGIN_NAME, skipTraversal);
	parser.hooks.call.for("String").tap(PATH_TAP, (path, node) => {
		const dep = new ConstDependency(
			"42",
			getArgumentsRange(parser, path, node)
		);
		dep.loc = parser.getLocation(node);
		parser.state.module.addPresentationalDependency(dep);
		return true;
	});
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
				.tap(PLUGIN_NAME, (parser) =>
					tapParser(/** @type {JavascriptParser} */ (parser))
				);
		}
	);
};

/** @type {Configuration} */
module.exports = {
	plugins: [plugin]
};
