"use strict";

const JavascriptSourceProcessor = require("../../lib/javascript/JavascriptSourceProcessor");
const {
	compressionPlugin,
	manglePlugin
} = require("../../lib/javascript/syntax");

/** @import { KeptTree, TextEdits } from "../../lib/util/SourceProcessor.js" */
/** @import { JavascriptPrintContext, JavascriptProcessOptions } from "../../lib/javascript/syntax-parser.js" */

/**
 * A JavaScript `SourceProcessor` applying the plugins each run's options ask
 * for, as `jsMinify` does: naming `compress` or `mangle` runs both plugins but
 * the one set to false, and naming neither only prints.
 * @template [TState=undefined] what `process` hands every visitor as `path.state`
 * @extends {JavascriptSourceProcessor<TState>}
 */
class JavascriptMinifier extends JavascriptSourceProcessor {
	/**
	 * @param {string | KeptTree} input the source, or a tree an earlier run kept
	 * @param {JavascriptPrintContext | undefined} context the print context, when printing
	 * @param {JavascriptProcessOptions} options the process options
	 * @param {(TextEdits | null)=} edits a copy's edits
	 * @returns {KeptTree | undefined | void} the tree kept, where asked to
	 */
	_run(input, context, options, edits) {
		this._plugins = [];
		if (options.compress !== undefined || options.mangle !== undefined) {
			this.use(compressionPlugin).use(manglePlugin);
		}
		return super._run(input, context, options, edits);
	}
}

module.exports = JavascriptMinifier;
