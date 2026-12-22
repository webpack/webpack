/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const makeSerializable = require("../../util/makeSerializable");
const memoize = require("../../util/memoize");
const ConstDependency = require("./ConstDependency");
const NullDependency = require("./NullDependency");

const getInsertedNames = memoize(() =>
	require("../../javascript/insertedNames")
);

/** @import { ReplaceSource } from "webpack-sources" */
/** @import Dependency from "../../graph/Dependency.js" */
/** @import { DependencyTemplateContext } from "../../template/DependencyTemplate.js" */
/** @import { Range } from "../../javascript/JavascriptParser.js" */
/** @import { InsertedName } from "../../javascript/insertedNames.js" */
/**
 * @import {
 * 	ObjectDeserializerContext,
 * 	ObjectSerializerContext
 * } from "../../serialization/ObjectMiddleware.js"
 */
/** @import { ComplexSerializableType } from "../../serialization/types.js" */

/**
 * A constant replacing statements whose text declares names, as dead control
 * flow keeps a removed branch's hoisted `var`s: it logs the declarations, so a
 * scope analysis of the generated code reads them without parsing it again.
 */
class DeclaringConstDependency extends ConstDependency {
	/**
	 * Creates an instance of DeclaringConstDependency.
	 * @param {string} expression the statements put in place of the range
	 * @param {Range} range the source range
	 * @param {InsertedName[]} names every declaration the statements hold, in order
	 */
	constructor(expression, range, names) {
		super(expression, range);
		/** @type {InsertedName[]} */
		this.names = names;
	}

	/**
	 * Serializes this instance into the provided serializer context.
	 * @param {ObjectSerializerContext} context context
	 */
	serialize(context) {
		context.write(this.names);
		super.serialize(context);
	}

	/**
	 * Restores this instance from the provided deserializer context.
	 * @param {ObjectDeserializerContext} context context
	 */
	deserialize(context) {
		// This class reads its fields before its base class does.
		const c0 =
			/** @type {ObjectDeserializerContext<[DeclaringConstDependency["names"], ...ComplexSerializableType[]]>} */
			(context);
		this.names = c0.read();
		super.deserialize(c0.rest);
	}
}

makeSerializable(
	DeclaringConstDependency,
	"webpack/lib/dependencies/core/DeclaringConstDependency"
);

DeclaringConstDependency.Template = class DeclaringConstDependencyTemplate extends (
	NullDependency.Template
) {
	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Dependency} dependency the dependency for which the template should be applied
	 * @param {ReplaceSource} source the current replace source which can be modified
	 * @param {DependencyTemplateContext} templateContext the context object
	 * @returns {void}
	 */
	apply(dependency, source, templateContext) {
		const dep = /** @type {DeclaringConstDependency} */ (dependency);
		const range = /** @type {Range} */ (dep.range);
		getInsertedNames().replaceLogged(
			source,
			range[0],
			range[1] - 1,
			dep.expression,
			dep.names
		);
	}
};

module.exports = DeclaringConstDependency;
