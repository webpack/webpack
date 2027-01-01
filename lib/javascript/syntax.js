/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @typedef {typeof syntaxParser} SyntaxParser */
/** @typedef {typeof syntaxPrinter} SyntaxPrinter */
/** @import { ScopeAnalysis, Scope, Variable, Reference, ScopeIdentifier } from "./ScopeAnalyzer.js" */
/** @import { JsxPluginOptions } from "./syntax-jsx-plugin.js" */
/** @import syntaxParser from "./syntax-parser.js" */
/** @import syntaxPrinter from "./syntax-printer.js" */
/** @import JavascriptSourceProcessor, { JavascriptPlugin } from "./JavascriptSourceProcessor.js" */

/**
 * The scope analysis of a program the parser wrote, and what it hands back.
 * @typedef {object} JavascriptScopes
 * @property {(program: number, recordEveryReference?: boolean) => ScopeAnalysis} analyzeScope analyzes a program of the tree `A` reads, from the log a parse with `scopes` kept, else by walking the tree
 * @property {SyntaxParser["ScopeLog"]} ScopeLog what a parse with `scopes` records into; one passed in is refilled, so one can serve every parse
 * @property {typeof Scope} Scope a lexical scope
 * @property {typeof Variable} Variable a name one scope declares
 * @property {typeof Reference} Reference one read of a name
 * @property {typeof ScopeIdentifier} ScopeIdentifier one occurrence of a name, by its offsets
 */

/** @type {SyntaxParser | undefined} */
let _parser;
/** @type {JavascriptScopes | undefined} */
let _scopes;
/** @type {JavascriptPlugin | undefined} */
let _compression;
/** @type {JavascriptPlugin | undefined} */
let _manglePlugin;

/**
 * Answers for `CompressionPlugin`, with its `option` and `stage`, until a print
 * compresses: the class is loaded only then, so reading the plugin costs nothing.
 * @type {JavascriptPlugin}
 */
const compressionPlugin = {
	option: "compress",
	// Before mangling, which names what compressing leaves.
	stage: 0,
	apply(parsed, options) {
		if (_compression === undefined) {
			_compression = new (require("./syntax-compression-plugin"))();
		}
		_compression.apply(parsed, options);
	}
};

/**
 * JavaScript's two halves, as `css` and `html` name theirs, are reached through
 * getters: parsing never loads the printer, nor the minifier behind it.
 * @returns {SyntaxParser} the parser half
 */
const parser = () => _parser || (_parser = require("./syntax-parser"));

/**
 * The scope analysis, loaded on first use, so a build that never concatenates
 * never loads it.
 * @returns {JavascriptScopes} the analysis and its classes
 */
const scopes = () => {
	if (_scopes === undefined) {
		const {
			Reference,
			Scope,
			ScopeIdentifier,
			Variable,
			analyzeScope
		} = require("./ScopeAnalyzer");

		_scopes = {
			analyzeScope,
			ScopeLog: parser().ScopeLog,
			Scope,
			Variable,
			Reference,
			ScopeIdentifier
		};
	}
	return _scopes;
};

module.exports = {
	/**
	 * @returns {SyntaxParser} the parser
	 * @experimental exposed as `webpack.javascript.syntax.parser`; unstable API
	 */
	get parser() {
		return parser();
	},
	/**
	 * @returns {SyntaxPrinter} the printer
	 * @experimental exposed as `webpack.javascript.syntax.printer`; unstable API
	 */
	get printer() {
		return require("./syntax-printer");
	},
	/**
	 * @returns {JavascriptPlugin} the plugin a print applies with `use` to compress the tree, by its `compress` options
	 * @experimental exposed as `webpack.javascript.syntax.compressionPlugin`; unstable API
	 */
	get compressionPlugin() {
		return compressionPlugin;
	},
	/**
	 * @returns {JavascriptPlugin} the plugin a print applies with `use` to rename the tree's names, by its `mangle` options
	 * @experimental exposed as `webpack.javascript.syntax.manglePlugin`; unstable API
	 */
	get manglePlugin() {
		if (_manglePlugin === undefined) {
			_manglePlugin = new (require("./syntax-mangle-plugin"))();
		}
		return _manglePlugin;
	},
	/**
	 * Usage: `new SourceProcessor().use(jsxPlugin({ runtime: "automatic" }))
	 * .process(source, { mode: "beautify", jsx: true })`.
	 * @returns {(options?: JsxPluginOptions) => JavascriptPlugin} makes the plugin a print applies with `use` to turn JSX elements into the calls creating them
	 * @experimental exposed as `webpack.javascript.syntax.jsxPlugin`; unstable API
	 */
	get jsxPlugin() {
		const SyntaxJsxPlugin = require("./syntax-jsx-plugin");

		return (options) => new SyntaxJsxPlugin(options);
	},
	/**
	 * @returns {SyntaxParser["toEstreeObject"]} builds a node's ESTree object
	 * @experimental exposed as `webpack.javascript.syntax.toEstreeObject`; unstable API
	 */
	get toEstreeObject() {
		return parser().toEstreeObject;
	},
	/**
	 * Usage: `const { analyzeScope } = webpack.javascript.syntax.scopes;
	 * analyzeScope(parser.parseProgram(code, 0, { scopes: true }))`.
	 * @experimental exposed as `webpack.javascript.syntax.scopes`; unstable API
	 * @returns {JavascriptScopes} the scope analysis
	 */
	get scopes() {
		return scopes();
	},
	/**
	 * @returns {typeof JavascriptSourceProcessor} the source processor class
	 * @experimental exposed as `webpack.javascript.syntax.SourceProcessor`; unstable API
	 */
	get SourceProcessor() {
		// a getter, so a parse never loads the visitor coordinator
		return require("./JavascriptSourceProcessor");
	}
};
