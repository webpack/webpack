/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const Dependency = require("../../graph/Dependency");
const DependencyTemplate = require("../../template/DependencyTemplate");
const makeSerializable = require("../../util/makeSerializable");
const memoize = require("../../util/memoize");

const getCriticalDependencyWarning = memoize(() =>
	require("../../errors/CriticalDependencyWarning")
);

/** @import { Range } from "../../javascript/JavascriptParser.js" */
/** @import { ContextOptions } from "../../context/ContextModule.js" */
/** @import { TRANSITIVE } from "../../graph/Dependency.js" */
/** @import ModuleGraph from "../../graph/ModuleGraph.js" */
/** @import WebpackError from "../../errors/WebpackError.js" */
/** @import { ComplexSerializableType } from "../../serialization/types.js" */
/**
 * @import {
 * 	ObjectDeserializerContext,
 * 	ObjectSerializerContext
 * } from "../../serialization/ObjectMiddleware.js"
 */

/** @typedef {ContextOptions & { request: string }} ContextDependencyOptions */

/** @typedef {{ value: string, range: Range }[]} Replaces */

/**
 * Returns stringified regexp.
 * @param {RegExp | false | null | undefined} r regexp
 * @returns {string} stringified regexp
 */
const regExpToString = (r) => (r ? String(r) : "");

class ContextDependency extends Dependency {
	/**
	 * Creates an instance of ContextDependency.
	 * @param {ContextDependencyOptions} options options for the context module
	 * @param {string=} context request context
	 */
	constructor(options, context) {
		super();

		/** @type {ContextDependencyOptions} */
		this.options = options;
		/** @type {string} */
		this.userRequest = this.options && this.options.request;
		/** @type {false | undefined | string} */
		this.critical = false;
		/** @type {boolean} */
		this.hadGlobalOrStickyRegExp = false;

		if (
			this.options &&
			this.options.regExp &&
			(this.options.regExp.global || this.options.regExp.sticky)
		) {
			this.options = { ...this.options, regExp: null };
			this.hadGlobalOrStickyRegExp = true;
		}

		/** @type {string | undefined} */
		this.request = undefined;
		/** @type {Range | undefined} */
		this.range = undefined;
		/** @type {Range | undefined} */
		this.valueRange = undefined;
		/** @type {boolean | string | undefined} */
		this.inShorthand = undefined;
		/** @type {Replaces | undefined} */
		this.replaces = undefined;
		/** @type {string | undefined} */
		this._requestContext = context;
	}

	/**
	 * Returns a request context.
	 * @returns {string | undefined} a request context
	 */
	getContext() {
		return this._requestContext;
	}

	get category() {
		return "commonjs";
	}

	/**
	 * Could affect referencing module.
	 * @returns {boolean | typeof TRANSITIVE} true, when changes to the referenced module could affect the referencing module; TRANSITIVE, when changes to the referenced module could affect referencing modules of the referencing module
	 */
	couldAffectReferencingModule() {
		return true;
	}

	/**
	 * Returns an identifier to merge equal requests.
	 * @returns {string | null} an identifier to merge equal requests
	 */
	getResourceIdentifier() {
		return (
			`context${this._requestContext || ""}|ctx request${
				this.options.request
			} ${this.options.recursive} ` +
			`${regExpToString(this.options.regExp)} ${regExpToString(
				this.options.include
			)} ${regExpToString(this.options.exclude)} ` +
			`${this.options.mode} ${this.options.chunkName} ` +
			`${JSON.stringify(this.options.groupOptions)}` +
			`${
				this.options.referencedExports
					? ` ${JSON.stringify(this.options.referencedExports)}`
					: ""
			}`
		);
	}

	/**
	 * Returns warnings.
	 * @param {ModuleGraph} moduleGraph module graph
	 * @returns {WebpackError[] | null | undefined} warnings
	 */
	getWarnings(moduleGraph) {
		let warnings = super.getWarnings(moduleGraph);

		if (this.critical) {
			if (!warnings) warnings = [];
			const CriticalDependencyWarning = getCriticalDependencyWarning();
			warnings.push(new CriticalDependencyWarning(this.critical));
		}

		if (this.hadGlobalOrStickyRegExp) {
			if (!warnings) warnings = [];
			const CriticalDependencyWarning = getCriticalDependencyWarning();
			warnings.push(
				new CriticalDependencyWarning(
					"Contexts can't use RegExps with the 'g' or 'y' flags."
				)
			);
		}

		return warnings;
	}

	/**
	 * Serializes this instance into the provided serializer context.
	 * @param {ObjectSerializerContext} context context
	 */
	serialize(context) {
		const { write } = context;

		write(this.options);
		write(this.userRequest);
		write(this.critical);
		write(this.hadGlobalOrStickyRegExp);
		write(this.request);
		write(this._requestContext);
		write(this.range);
		write(this.valueRange);
		write(this.replaces);

		super.serialize(context);
	}

	/**
	 * Restores this instance from the provided deserializer context.
	 * @param {ObjectDeserializerContext} context context
	 */
	deserialize(context) {
		// This class reads its fields before its base class does.
		const c0 =
			/** @type {ObjectDeserializerContext<[ContextDependency["options"], ContextDependency["userRequest"], ContextDependency["critical"], ContextDependency["hadGlobalOrStickyRegExp"], ContextDependency["request"], ContextDependency["_requestContext"], ContextDependency["range"], ContextDependency["valueRange"], ContextDependency["replaces"], ...ComplexSerializableType[]]>} */
			(context);
		this.options = c0.read();
		const c1 = c0.rest;
		this.userRequest = c1.read();
		const c2 = c1.rest;
		this.critical = c2.read();
		const c3 = c2.rest;
		this.hadGlobalOrStickyRegExp = c3.read();
		const c4 = c3.rest;
		this.request = c4.read();
		const c5 = c4.rest;
		this._requestContext = c5.read();
		const c6 = c5.rest;
		this.range = c6.read();
		const c7 = c6.rest;
		this.valueRange = c7.read();
		const c8 = c7.rest;
		this.replaces = c8.read();
		const c9 = c8.rest;
		super.deserialize(c9);
	}
}

makeSerializable(ContextDependency, [
	"webpack/lib/dependencies/context/ContextDependency",
	// TODO in the next major release: remove, they restore pre-move cache packs
	"webpack/lib/dependencies/ContextDependency"
]);

ContextDependency.Template = DependencyTemplate;

module.exports = ContextDependency;
