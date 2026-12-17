/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const SourceProcessor = require("../util/SourceProcessor");

/** @import language from "./language.js" */

// TODO in the next major release: remove this file and `webpack.javascript.syntax.SourceProcessor`
/**
 * `SourceProcessor` bound to JavaScript, kept because `schema-utils` constructs
 * it with no arguments.
 * @deprecated use `new webpack.SourceProcessor(webpack.javascript.language)`
 * @template [TState=undefined] what `process` hands every visitor as `path.state`, none by default
 * @extends {SourceProcessor<typeof language, TState>}
 */
class JavascriptSourceProcessor extends SourceProcessor {
	constructor() {
		super(require("./language"));
	}
}

module.exports = JavascriptSourceProcessor;
