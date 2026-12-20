"use strict";

const AMDDefineDependencyParserPlugin = require("../../../../lib/dependencies/amd/AMDDefineDependencyParserPlugin");
const AMDRequireDependenciesBlockParserPlugin = require("../../../../lib/dependencies/amd/AMDRequireDependenciesBlockParserPlugin");
const CommonJsImportsParserPlugin = require("../../../../lib/dependencies/commonjs/CommonJsImportsParserPlugin");

/** @import Compiler from "../../../../lib/Compiler.js" */
/** @import JavascriptParser, { TagInfo, VariableInfo } from "../../../../lib/javascript/JavascriptParser.js" */
/** @import { ImportSettings } from "../../../../lib/dependencies/import/ImportParserPlugin.js" */
/** @import { JavascriptParserOptions } from "../../../../declarations/WebpackOptions.js" */
/** @import { Configuration } from "../../../../" */

const PLUGIN_NAME = "path-api-plugins";

/**
 * Taps the parser with `{ path: true }` taps calling the public handlers'
 * path overloads, under names of its own, so each handler gets node ids.
 * @param {JavascriptParser} parser the parser
 * @param {JavascriptParserOptions} options the resolved parser options
 * @param {Compiler["webpack"]} webpack the webpack the compiler runs
 * @returns {void}
 */
const tapParser = (parser, options, webpack) => {
	const { Field, NodeType } = webpack.javascript.syntax.parser;
	const getContext = () => undefined;
	const tap = { name: PLUGIN_NAME, path: /** @type {const} */ (true) };
	parser.hooks.call
		.for("pathRequire")
		.tap(
			tap,
			CommonJsImportsParserPlugin.createRequireHandler(
				parser,
				options,
				getContext
			)(false)
		);
	parser.hooks.expression
		.for("pathRequire")
		.tap(
			tap,
			CommonJsImportsParserPlugin.createRequireAsExpressionHandler(
				parser,
				options,
				getContext
			)
		);
	parser.hooks.expression
		.for("pathRequire.cache")
		.tap(tap, CommonJsImportsParserPlugin.createRequireCacheDependency(parser));
	const processResolve =
		CommonJsImportsParserPlugin.createProcessResolveHandler(
			parser,
			options,
			getContext
		);
	parser.hooks.call
		.for("pathRequire.resolve")
		.tap(tap, (path, node) => processResolve(path, node, false));
	const amd = new AMDRequireDependenciesBlockParserPlugin(options);
	parser.hooks.call
		.for("pathAmdRequire")
		.tap(tap, (path, node) => amd.processCallRequire(parser, path, node));
	const define = new AMDDefineDependencyParserPlugin(options);
	parser.hooks.call
		.for("pathDefine")
		.tap(tap, (path, node) => define.processCallDefine(parser, path, node));
	parser.hooks.call.for("pathFunction").tap(tap, (path, node) => {
		const count = path.fieldCount(Field.arguments, node);
		for (let i = 0; i < count; i++) {
			amd.processFunctionArgument(
				parser,
				path,
				path.field(i, Field.arguments, node)
			);
		}
		return true;
	});
	// the `import()` a binding resolves to, as its tag data gives it
	parser.hooks.expression
		.for("IMPORT_SETTINGS_PROBE")
		.tap(tap, (path, node) => {
			const info = /** @type {InstanceType<typeof VariableInfo>} */ (
				parser.getVariableInfo("namespace")
			);
			const settings = /** @type {ImportSettings} */ (
				/** @type {TagInfo} */ (info.tagInfo).data
			);
			const result = `${path.type(settings.node) === NodeType.ImportExpression}:${settings.expression.type}`;
			const dep = new webpack.dependencies.ConstDependency(
				JSON.stringify(result),
				path.range(node)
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
				.tap(PLUGIN_NAME, (parser, options) =>
					tapParser(
						/** @type {JavascriptParser} */ (parser),
						options,
						compiler.webpack
					)
				);
		}
	);
};

/** @type {Configuration} */
module.exports = {
	plugins: [plugin]
};
