"use strict";

const DefinePlugin = require("../../lib/define/DefinePlugin");
const JavascriptGenerator = require("../../lib/javascript/JavascriptGenerator");
const JavascriptModule = require("../../lib/javascript/JavascriptModule");
const JavascriptParser = require("../../lib/javascript/JavascriptParser");

/** @import { JavascriptParserState } from "../../lib/javascript/JavascriptParser" */
/** @import { JavascriptNormalModule } from "../../lib/javascript/JavascriptModule" */
/** @import { Built, ValueCacheVersions } from "../../lib/module/Module" */

describe("DefinePlugin", () => {
	describe("runtimeValue", () => {
		it("refuses an asynchronous value not resolved before parsing", () => {
			const parser = new JavascriptParser();
			const module = new JavascriptModule({
				type: "javascript/auto",
				request: "/some/request",
				userRequest: "/some/request",
				rawRequest: "/some/request",
				loaders: [],
				resource: "/some/request",
				context: "/some",
				parser,
				generator: new JavascriptGenerator(),
				extractSourceMap: false
			});
			module.buildInfo = {};
			/** @type {Pick<JavascriptParserState, "module">} */
			const state = {
				module: /** @type {Built<JavascriptNormalModule>} */ (module)
			};
			parser.state = /** @type {JavascriptParserState} */ (state);
			const value = DefinePlugin.runtimeValue(async () => "1");
			/** @type {ValueCacheVersions} */
			const valueCacheVersions = new Map();

			expect(() =>
				value.exec(parser, valueCacheVersions, "ASYNC_VALUE")
			).toThrow(
				expect.objectContaining({
					name: "UnresolvedAsyncRuntimeValueError",
					code: "ERR_WEBPACK_UNRESOLVED_ASYNC_RUNTIME_VALUE",
					message:
						'DefinePlugin: the asynchronous runtime value for "ASYNC_VALUE" was not resolved before the module was parsed.'
				})
			);
		});
	});
});
