/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const makeSerializable = require("../../util/makeSerializable");
const NullDependency = require("../core/NullDependency");

/** @import { ReplaceSource } from "webpack-sources" */
/** @import Dependency from "../../graph/Dependency.js" */
/** @import { DependencyTemplateContext } from "../../template/DependencyTemplate.js" */
/** @import { Range } from "../../javascript/JavascriptParser.js" */
/** @import { ObjectDeserializerContext as GenericObjectDeserializerContext, ObjectSerializerContext as GenericObjectSerializerContext } from "../../serialization/ObjectMiddleware.js" */
/** @typedef {GenericObjectDeserializerContext<[string, Range]>} ObjectDeserializerContext */
/** @typedef {GenericObjectSerializerContext<[string, Range]>} ObjectSerializerContext */

class UnsupportedDependency extends NullDependency {
	/**
	 * Creates an instance of UnsupportedDependency.
	 * @param {string} request the request string
	 * @param {Range} range location in source code
	 */
	constructor(request, range) {
		super();

		/** @type {string} */
		this.request = request;
		this.range = range;
	}

	/**
	 * Serializes this instance into the provided serializer context.
	 * @param {ObjectSerializerContext} context context
	 */
	serialize(context) {
		context.write(this.request).write(this.range);
		super.serialize(context);
	}

	/**
	 * Restores this instance from the provided deserializer context.
	 * @param {ObjectDeserializerContext} context context
	 */
	deserialize(context) {
		this.request = context.read();
		const c1 = context.rest;
		this.range = c1.read();
		super.deserialize(c1.rest);
	}
}

makeSerializable(UnsupportedDependency, [
	"webpack/lib/dependencies/amd/UnsupportedDependency",
	// TODO in the next major release: remove, they restore pre-move cache packs
	"webpack/lib/dependencies/UnsupportedDependency"
]);

UnsupportedDependency.Template = class UnsupportedDependencyTemplate extends (
	NullDependency.Template
) {
	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Dependency} dependency the dependency for which the template should be applied
	 * @param {ReplaceSource} source the current replace source which can be modified
	 * @param {DependencyTemplateContext} templateContext the context object
	 * @returns {void}
	 */
	apply(dependency, source, { runtimeTemplate }) {
		const dep = /** @type {UnsupportedDependency} */ (dependency);

		source.replace(
			dep.range[0],
			dep.range[1] - 1,
			runtimeTemplate.missingModule({
				request: dep.request
			})
		);
	}
};

module.exports = UnsupportedDependency;
