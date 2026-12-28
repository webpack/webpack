/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Florent Cailhol @ooflorent
*/

"use strict";

const replaceExpression = require("../../javascript/replaceExpression");
const DependencyTemplate = require("../../template/DependencyTemplate");
const InitFragment = require("../../template/InitFragment");
const makeSerializable = require("../../util/makeSerializable");
const memoize = require("../../util/memoize");
const NullDependency = require("./NullDependency");

const getInsertedNames = memoize(() =>
	require("../../javascript/insertedNames")
);

/** @import { ReplaceSource } from "webpack-sources" */
/** @import Dependency, { UpdateHashContext } from "../../graph/Dependency.js" */
/** @import { DependencyTemplateContext } from "../../template/DependencyTemplate.js" */
/** @import { Range } from "../../javascript/JavascriptParser.js" */
/** @import { JavascriptModuleBuildInfo } from "../../javascript/JavascriptModule.js" */
/**
 * @import {
 * 	ObjectDeserializerContext,
 * 	ObjectSerializerContext
 * } from "../../serialization/ObjectMiddleware.js"
 */
/** @import Hash from "../../util/Hash.js" */
/** @import { ComplexSerializableType } from "../../serialization/types.js" */

class CachedConstDependency extends NullDependency {
	/**
	 * Creates an instance of CachedConstDependency.
	 * @param {string} expression expression
	 * @param {Range | null} range range
	 * @param {string} identifier identifier
	 * @param {number=} place place where we inject the expression
	 */
	constructor(
		expression,
		range,
		identifier,
		place = CachedConstDependency.PLACE_MODULE
	) {
		super();

		/** @type {string} */
		this.expression = expression;
		this.range = range;
		/** @type {string} */
		this.identifier = identifier;
		/** @type {number} */
		this.place = place;
		/** @type {undefined | string} */
		this._hashUpdate = undefined;
	}

	/**
	 * Create hash update.
	 * @returns {string} hash update
	 */
	_createHashUpdate() {
		return `${this.place}${this.identifier}${this.range}${this.expression}`;
	}

	/**
	 * Updates the hash with the data contributed by this instance.
	 * @param {Hash} hash hash to be updated
	 * @param {UpdateHashContext} context context
	 * @returns {void}
	 */
	updateHash(hash, context) {
		if (this._hashUpdate === undefined) {
			this._hashUpdate = this._createHashUpdate();
		}
		hash.update(this._hashUpdate);
	}

	/**
	 * Serializes this instance into the provided serializer context.
	 * @param {ObjectSerializerContext} context context
	 */
	serialize(context) {
		const { write } = context;

		write(this.expression);
		write(this.range);
		write(this.identifier);
		write(this.place);

		super.serialize(context);
	}

	/**
	 * Restores this instance from the provided deserializer context.
	 * @param {ObjectDeserializerContext} context context
	 */
	deserialize(context) {
		// This class reads its fields before its base class does.
		const c0 =
			/** @type {ObjectDeserializerContext<[CachedConstDependency["expression"], CachedConstDependency["range"], CachedConstDependency["identifier"], CachedConstDependency["place"], ...ComplexSerializableType[]]>} */
			(context);
		this.expression = c0.read();
		const c1 = c0.rest;
		this.range = c1.read();
		const c2 = c1.rest;
		this.identifier = c2.read();
		const c3 = c2.rest;
		this.place = c3.read();
		const c4 = c3.rest;
		super.deserialize(c4);
	}
}

CachedConstDependency.PLACE_MODULE = 10;
CachedConstDependency.PLACE_CHUNK = 20;

makeSerializable(CachedConstDependency, [
	"webpack/lib/dependencies/core/CachedConstDependency",
	// TODO in the next major release: remove, they restore pre-move cache packs
	"webpack/lib/dependencies/CachedConstDependency"
]);

CachedConstDependency.Template = class CachedConstDependencyTemplate extends (
	DependencyTemplate
) {
	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Dependency} dependency the dependency for which the template should be applied
	 * @param {ReplaceSource} source the current replace source which can be modified
	 * @param {DependencyTemplateContext} templateContext the context object
	 * @returns {void}
	 */
	apply(dependency, source, { module, initFragments, chunkInitFragments }) {
		const dep = /** @type {CachedConstDependency} */ (dependency);
		const inModule = dep.place === CachedConstDependency.PLACE_MODULE;
		// Its content is fixed, so it fits either list's render context.
		const fragment =
			/** @type {DependencyTemplateContext["initFragments"][number] & DependencyTemplateContext["chunkInitFragments"][number]} */ (
				new InitFragment(
					`var ${dep.identifier} = ${dep.expression};\n`,
					InitFragment.STAGE_CONSTANTS,
					// For a chunk we inject expression after imports
					inModule ? 0 : 10,
					`const ${dep.identifier}`
				)
			);
		if (!inModule) {
			chunkInitFragments.push(fragment);
		} else if (
			/** @type {JavascriptModuleBuildInfo} */ (module.buildInfo).scopeLog ===
			undefined
		) {
			initFragments.push(fragment);
		} else {
			initFragments.push(
				getInsertedNames().logFragment(fragment, [
					["var", dep.identifier, true]
				])
			);
		}

		if (typeof dep.range === "number") {
			source.insert(dep.range, dep.identifier);
		} else if (dep.range !== null) {
			replaceExpression(source, dep.range, dep.identifier);
		}
	}
};

module.exports = CachedConstDependency;
