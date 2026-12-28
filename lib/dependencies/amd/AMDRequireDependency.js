/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const RuntimeGlobals = require("../../runtime/RuntimeGlobals");
const makeSerializable = require("../../util/makeSerializable");
const memoize = require("../../util/memoize");
const NullDependency = require("../core/NullDependency");

const getInsertedNames = memoize(() =>
	require("../../javascript/insertedNames")
);

/** @import { ReplaceSource } from "webpack-sources" */
/** @import AsyncDependenciesBlock from "../../graph/AsyncDependenciesBlock.js" */
/** @import Dependency from "../../graph/Dependency.js" */
/** @import { DependencyTemplateContext } from "../../template/DependencyTemplate.js" */
/** @import { Range } from "../../javascript/JavascriptParser.js" */
/** @import { InsertedName } from "../../javascript/insertedNames.js" */
/** @import { ObjectDeserializerContext as GenericObjectDeserializerContext, ObjectSerializerContext as GenericObjectSerializerContext } from "../../serialization/ObjectMiddleware.js" */
/** @typedef {GenericObjectDeserializerContext<[Range, Range, Range | null, Range | null, boolean, boolean]>} ObjectDeserializerContext */
/** @typedef {GenericObjectSerializerContext<[Range, Range, Range | null, Range | null, boolean, boolean]>} ObjectSerializerContext */

class AMDRequireDependency extends NullDependency {
	/**
	 * Creates an instance of AMDRequireDependency.
	 * @param {Range} outerRange outer range
	 * @param {Range} arrayRange array range
	 * @param {Range | null} functionRange function range
	 * @param {Range | null} errorCallbackRange error callback range
	 */
	constructor(outerRange, arrayRange, functionRange, errorCallbackRange) {
		super();

		this.outerRange = outerRange;
		this.arrayRange = arrayRange;
		this.functionRange = functionRange;
		this.errorCallbackRange = errorCallbackRange;
		/** @type {boolean} */
		this.functionBindThis = false;
		/** @type {boolean} */
		this.errorCallbackBindThis = false;
	}

	get category() {
		return "amd";
	}

	/**
	 * Serializes this instance into the provided serializer context.
	 * @param {ObjectSerializerContext} context context
	 */
	serialize(context) {
		context
			.write(this.outerRange)
			.write(this.arrayRange)
			.write(this.functionRange)
			.write(this.errorCallbackRange)
			.write(this.functionBindThis)
			.write(this.errorCallbackBindThis);

		super.serialize(context);
	}

	/**
	 * Restores this instance from the provided deserializer context.
	 * @param {ObjectDeserializerContext} context context
	 */
	deserialize(context) {
		this.outerRange = context.read();
		const c1 = context.rest;
		this.arrayRange = c1.read();
		const c2 = c1.rest;
		this.functionRange = c2.read();
		const c3 = c2.rest;
		this.errorCallbackRange = c3.read();
		const c4 = c3.rest;
		this.functionBindThis = c4.read();
		const c5 = c4.rest;
		this.errorCallbackBindThis = c5.read();

		super.deserialize(c5.rest);
	}
}

makeSerializable(AMDRequireDependency, [
	"webpack/lib/dependencies/amd/AMDRequireDependency",
	// TODO in the next major release: remove, they restore pre-move cache packs
	"webpack/lib/dependencies/AMDRequireDependency"
]);

AMDRequireDependency.Template = class AMDRequireDependencyTemplate extends (
	NullDependency.Template
) {
	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Dependency} dependency the dependency for which the template should be applied
	 * @param {ReplaceSource} source the current replace source which can be modified
	 * @param {DependencyTemplateContext} templateContext the context object
	 * @returns {void}
	 */
	apply(
		dependency,
		source,
		{ module, runtimeTemplate, moduleGraph, chunkGraph, runtimeRequirements }
	) {
		const dep = /** @type {AMDRequireDependency} */ (dependency);
		const { insertLogged, replaceLogged } = getInsertedNames();
		/** @type {InsertedName[]} */
		const none = [];
		const depBlock = /** @type {AsyncDependenciesBlock} */ (
			moduleGraph.getParentBlock(dep)
		);
		const promise = runtimeTemplate.blockPromise({
			chunkGraph,
			block: depBlock,
			message: "AMD require",
			runtimeRequirements,
			originModule: module
		});

		// has array range but no function range
		if (dep.arrayRange && !dep.functionRange) {
			const startBlock = `${promise}.then(function() {`;
			const endBlock = `;})['catch'](${RuntimeGlobals.uncaughtErrorHandler})`;
			runtimeRequirements.add(RuntimeGlobals.uncaughtErrorHandler);

			replaceLogged(
				source,
				dep.outerRange[0],
				dep.arrayRange[0] - 1,
				startBlock,
				none
			);

			replaceLogged(
				source,
				dep.arrayRange[1],
				dep.outerRange[1] - 1,
				endBlock,
				none
			);

			return;
		}

		// has function range but no array range
		if (dep.functionRange && !dep.arrayRange) {
			const startBlock = `${promise}.then((`;
			const endBlock = `).bind(exports, ${RuntimeGlobals.require}, exports, module))['catch'](${RuntimeGlobals.uncaughtErrorHandler})`;
			runtimeRequirements.add(RuntimeGlobals.uncaughtErrorHandler);

			replaceLogged(
				source,
				dep.outerRange[0],
				dep.functionRange[0] - 1,
				startBlock,
				none
			);

			replaceLogged(
				source,
				dep.functionRange[1],
				dep.outerRange[1] - 1,
				endBlock,
				none
			);

			return;
		}

		// has array range, function range, and errorCallbackRange
		if (dep.arrayRange && dep.functionRange && dep.errorCallbackRange) {
			const startBlock = `${promise}.then(function() { `;
			const errorRangeBlock = `}${
				dep.functionBindThis ? ".bind(this)" : ""
			})['catch'](`;
			const endBlock = `${dep.errorCallbackBindThis ? ".bind(this)" : ""})`;

			replaceLogged(
				source,
				dep.outerRange[0],
				dep.arrayRange[0] - 1,
				startBlock,
				none
			);

			insertLogged(
				source,
				dep.arrayRange[0],
				"var __WEBPACK_AMD_REQUIRE_ARRAY__ = ",
				[["var", "__WEBPACK_AMD_REQUIRE_ARRAY__", true]]
			);

			replaceLogged(
				source,
				dep.arrayRange[1],
				dep.functionRange[0] - 1,
				"; (",
				none
			);

			insertLogged(
				source,
				dep.functionRange[1],
				").apply(null, __WEBPACK_AMD_REQUIRE_ARRAY__);",
				none
			);

			replaceLogged(
				source,
				dep.functionRange[1],
				dep.errorCallbackRange[0] - 1,
				errorRangeBlock,
				none
			);

			replaceLogged(
				source,
				dep.errorCallbackRange[1],
				dep.outerRange[1] - 1,
				endBlock,
				none
			);

			return;
		}

		// has array range, function range, but no errorCallbackRange
		if (dep.arrayRange && dep.functionRange) {
			const startBlock = `${promise}.then(function() { `;
			const endBlock = `}${
				dep.functionBindThis ? ".bind(this)" : ""
			})['catch'](${RuntimeGlobals.uncaughtErrorHandler})`;
			runtimeRequirements.add(RuntimeGlobals.uncaughtErrorHandler);

			replaceLogged(
				source,
				dep.outerRange[0],
				dep.arrayRange[0] - 1,
				startBlock,
				none
			);

			insertLogged(
				source,
				dep.arrayRange[0],
				"var __WEBPACK_AMD_REQUIRE_ARRAY__ = ",
				[["var", "__WEBPACK_AMD_REQUIRE_ARRAY__", true]]
			);

			replaceLogged(
				source,
				dep.arrayRange[1],
				dep.functionRange[0] - 1,
				"; (",
				none
			);

			insertLogged(
				source,
				dep.functionRange[1],
				").apply(null, __WEBPACK_AMD_REQUIRE_ARRAY__);",
				none
			);

			replaceLogged(
				source,
				dep.functionRange[1],
				dep.outerRange[1] - 1,
				endBlock,
				none
			);
		}
	}
};

module.exports = AMDRequireDependency;
