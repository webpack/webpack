/*
	MIT License https://www.opensource.org/licenses/mit-license.php
*/

"use strict";

const Template = require("../template/Template");
const HelperRuntimeModule = require("./HelperRuntimeModule");
const RuntimeGlobals = require("./RuntimeGlobals");

/** @import { Attached } from "./RuntimeModule.js" */

class AsyncModuleGeneratorRuntimeModule extends HelperRuntimeModule {
	constructor() {
		super("async module generator");
	}

	/**
	 * Returns true, if the runtime module should get it's own scope.
	 * When false, `generate()` must emit complete statements ending with `;`
	 * so a following runtime IIFE is not parsed as a call (ASI).
	 * @returns {boolean} true, if the runtime module should get it's own scope
	 */
	shouldIsolate() {
		return false;
	}

	/**
	 * Generates runtime code for this runtime module.
	 * @this {Attached<AsyncModuleGeneratorRuntimeModule>}
	 * @returns {string | null} runtime code
	 */
	generate() {
		const compilation = this.compilation;
		const { runtimeTemplate } = compilation;
		const fn = RuntimeGlobals.asyncModuleGenerator;
		const cst = runtimeTemplate.renderRuntimeDeclaration();
		// Wrap a generator-based async module body so it drives like an `async`
		// function: run the generator and resolve each `yield`ed dependency
		// promise, without emitting `async`/`await`.
		return Template.asString([
			`${fn} = ${runtimeTemplate.returningFunction(
				runtimeTemplate.basicFunction(
					"__webpack_handle_async_dependencies__, __webpack_async_result__",
					[
						`${cst} gen = body(__webpack_handle_async_dependencies__, __webpack_async_result__);`,
						`${cst} step = ${runtimeTemplate.basicFunction("key, arg", [
							`${cst} info = gen[key](arg);`,
							"if (info.done) return;",
							`Promise.resolve(info.value).then(${runtimeTemplate.expressionFunction(
								'step("next", value)',
								"value"
							)}, ${runtimeTemplate.expressionFunction(
								'step("throw", err)',
								"err"
							)});`
						])};`,
						'step("next");'
					]
				),
				"body"
			)};`
		]);
	}
}

module.exports = AsyncModuleGeneratorRuntimeModule;
