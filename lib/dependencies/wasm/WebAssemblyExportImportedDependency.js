/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const Dependency = require("../../graph/Dependency");
const makeSerializable = require("../../util/makeSerializable");
const ModuleDependency = require("../core/ModuleDependency");

/** @import { ReferencedExports, TRANSITIVE, DependencyKinds } from "../../graph/Dependency.js" */
/** @import ModuleGraph from "../../graph/ModuleGraph.js" */
/** @typedef {GenericObjectDeserializerContext<[string, string, string]>} ObjectDeserializerContext */
/** @typedef {GenericObjectSerializerContext<[string, string, string]>} ObjectSerializerContext */
/** @import { RuntimeSpec } from "../../util/runtime.js" */
/** @import { ObjectDeserializerContext as GenericObjectDeserializerContext, ObjectSerializerContext as GenericObjectSerializerContext } from "../../serialization/ObjectMiddleware.js" */

class WebAssemblyExportImportedDependency extends ModuleDependency {
	/**
	 * Creates an instance of WebAssemblyExportImportedDependency.
	 * @param {string} exportName export name
	 * @param {string} request request
	 * @param {string} name name
	 * @param {string} valueType value type
	 */
	constructor(exportName, request, name, valueType) {
		super(request);
		/** @type {string} */
		this.exportName = exportName;
		/** @type {string} */
		this.name = name;
		/** @type {string} */
		this.valueType = valueType;
	}

	/**
	 * Could affect referencing module.
	 * @returns {boolean | typeof TRANSITIVE} true, when changes to the referenced module could affect the referencing module; TRANSITIVE, when changes to the referenced module could affect referencing modules of the referencing module
	 */
	couldAffectReferencingModule() {
		return Dependency.TRANSITIVE;
	}

	/**
	 * Returns list of exports referenced by this dependency
	 * @param {ModuleGraph} moduleGraph module graph
	 * @param {RuntimeSpec} runtime the runtime for which the module is analysed
	 * @returns {ReferencedExports} referenced exports
	 */
	getReferencedExports(moduleGraph, runtime) {
		// re-exporting wasm glue needs the real binding, never an inlined literal
		return [{ name: [this.name], canInline: false }];
	}

	get type() {
		return "wasm export import";
	}

	get category() {
		return "wasm";
	}

	/**
	 * Serializes this instance into the provided serializer context.
	 * @param {ObjectSerializerContext} context context
	 */
	serialize(context) {
		context.write(this.exportName).write(this.name).write(this.valueType);
		super.serialize(context);
	}

	/**
	 * Restores this instance from the provided deserializer context.
	 * @param {ObjectDeserializerContext} context context
	 */
	deserialize(context) {
		this.exportName = context.read();
		const c1 = context.rest;
		this.name = c1.read();
		const c2 = c1.rest;
		this.valueType = c2.read();
		super.deserialize(c2.rest);
	}
}

makeSerializable(WebAssemblyExportImportedDependency, [
	"webpack/lib/dependencies/wasm/WebAssemblyExportImportedDependency",
	// TODO in the next major release: remove, they restore pre-move cache packs
	"webpack/lib/dependencies/WebAssemblyExportImportedDependency"
]);

/** @type {Set<keyof DependencyKinds>} */
WebAssemblyExportImportedDependency.KINDS = new Set([
	...ModuleDependency.KINDS,
	"webassembly-export-imported"
]);

module.exports = WebAssemblyExportImportedDependency;
