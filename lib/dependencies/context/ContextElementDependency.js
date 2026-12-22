/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const Dependency = require("../../graph/Dependency");
const makeSerializable = require("../../util/makeSerializable");
const { ImportPhase, ImportPhaseUtils } = require("../core/ImportPhase");
const ModuleDependency = require("../core/ModuleDependency");
const { getReferencedExports } = require("../helpers/referencedExports");

/** @import ContextModule from "../../context/ContextModule.js" */
/** @import { ReferencedSpecifiers, ReferencedExports, DependencyKinds } from "../../graph/Dependency.js" */
/** @import Module, { BuildMeta } from "../../module/Module.js" */
/** @import ModuleGraph from "../../graph/ModuleGraph.js" */
/** @import { ImportAttributes } from "../../javascript/JavascriptParser.js" */
/** @import { RuntimeSpec } from "../../util/runtime.js" */
/** @import { ImportPhaseType } from "../core/ImportPhase.js" */
/** @import { ObjectDeserializerContext as GenericObjectDeserializerContext, ObjectSerializerContext as GenericObjectSerializerContext } from "../../serialization/ObjectMiddleware.js" */
/** @typedef {GenericObjectDeserializerContext<[string | undefined, string, ReferencedSpecifiers | null | undefined, ImportAttributes | undefined, string | undefined, ImportPhaseType]>} ObjectDeserializerContext */
/** @typedef {GenericObjectSerializerContext<[string | undefined, string, ReferencedSpecifiers | null | undefined, ImportAttributes | undefined, string | undefined, ImportPhaseType]>} ObjectSerializerContext */

class ContextElementDependency extends ModuleDependency {
	/**
	 * Creates an instance of ContextElementDependency.
	 * @param {string} request request
	 * @param {string | undefined} userRequest user request
	 * @param {string | undefined} typePrefix type prefix
	 * @param {string} category category
	 * @param {ReferencedSpecifiers | null=} referencedExports referenced exports
	 * @param {string=} context context
	 * @param {ImportAttributes=} attributes import assertions
	 * @param {string=} contextRequest the request of the context as written by the user, without query and fragment
	 * @param {ImportPhaseType=} phase import phase
	 */
	constructor(
		request,
		userRequest,
		typePrefix,
		category,
		referencedExports,
		context,
		attributes,
		contextRequest,
		phase = ImportPhase.Evaluation
	) {
		super(request);

		if (userRequest) {
			/** @type {string} */
			this.userRequest = userRequest;
		}

		/** @type {string | undefined} */
		this._typePrefix = typePrefix;
		/** @type {string} */
		this._category = category;
		/** @type {ReferencedSpecifiers | null | undefined} */
		this.referencedExports = referencedExports;
		/** @type {string | undefined} */
		this._context = context || undefined;
		/** @type {ImportAttributes | undefined} */
		this.attributes = attributes;
		/** @type {string | undefined} */
		this._contextRequest = contextRequest || undefined;
		/** @type {ImportPhaseType} */
		this.phase = phase;
	}

	/**
	 * The request as the user wrote it, e.g. `#configs/file.mjs` where `request`
	 * is the `./file.mjs` relative to the resolved `#configs` directory.
	 * @returns {string} the original request
	 */
	get originalRequest() {
		const request = this.request;
		if (this._contextRequest === undefined || !request.startsWith("./")) {
			return request;
		}
		return this._contextRequest + request.slice(1);
	}

	get type() {
		if (this._typePrefix) {
			return `${this._typePrefix} context element`;
		}

		return "context element";
	}

	get category() {
		return this._category;
	}

	/**
	 * Returns an identifier to merge equal requests.
	 * @returns {string | null} an identifier to merge equal requests
	 */
	getResourceIdentifier() {
		let str = super.getResourceIdentifier();
		if (this.phase) {
			str += `|phase${ImportPhaseUtils.stringify(this.phase)}`;
		}
		if (this.attributes) {
			str += `|attributes${JSON.stringify(this.attributes)}`;
		}
		return str;
	}

	/**
	 * Returns list of exports referenced by this dependency
	 * @param {ModuleGraph} moduleGraph module graph
	 * @param {RuntimeSpec} runtime the runtime for which the module is analysed
	 * @returns {ReferencedExports} referenced exports
	 */
	getReferencedExports(moduleGraph, runtime) {
		if (!this.referencedExports) return Dependency.EXPORTS_OBJECT_REFERENCED;
		const selfModule = /** @type {ContextModule} */ (
			moduleGraph.getParentModule(this)
		);
		const importedModule = /** @type {Module} */ (moduleGraph.getModule(this));
		const exportsInfo = moduleGraph.getExportsInfo(importedModule);
		if (
			selfModule.options.mode !== "sync" &&
			selfModule.options.mode !== "weak" &&
			!ImportPhaseUtils.isSource(this.phase) &&
			(!ImportPhaseUtils.isDefer(this.phase) ||
				/** @type {BuildMeta} */ (importedModule.buildMeta).async) &&
			exportsInfo.isExportProvided("then") !== false
		) {
			// Promise resolution calls then with the namespace as its receiver.
			return Dependency.EXPORTS_OBJECT_REFERENCED;
		}
		return getReferencedExports(
			this.referencedExports,
			importedModule.getExportsType(
				moduleGraph,
				selfModule.options.namespaceObject === "strict"
			),
			moduleGraph,
			importedModule,
			this._typePrefix === "import()"
		);
	}

	/**
	 * Serializes this instance into the provided serializer context.
	 * @param {ObjectSerializerContext} context context
	 */
	serialize(context) {
		context
			.write(this._typePrefix)
			.write(this._category)
			.write(this.referencedExports)
			.write(this.attributes)
			.write(this._contextRequest)
			.write(this.phase);
		super.serialize(context);
	}

	/**
	 * Restores this instance from the provided deserializer context.
	 * @param {ObjectDeserializerContext} context context
	 */
	deserialize(context) {
		this._typePrefix = context.read();
		const c1 = context.rest;
		this._category = c1.read();
		const c2 = c1.rest;
		this.referencedExports = c2.read();
		const c3 = c2.rest;
		this.attributes = c3.read();
		const c4 = c3.rest;
		this._contextRequest = c4.read();
		const c5 = c4.rest;
		this.phase = c5.read();
		super.deserialize(c5.rest);
	}
}

makeSerializable(ContextElementDependency, [
	"webpack/lib/dependencies/context/ContextElementDependency",
	// TODO in the next major release: remove, they restore pre-move cache packs
	"webpack/lib/dependencies/ContextElementDependency"
]);

/** @type {Set<keyof DependencyKinds>} */
ContextElementDependency.KINDS = new Set([
	...ModuleDependency.KINDS,
	"context-element"
]);

module.exports = ContextElementDependency;
