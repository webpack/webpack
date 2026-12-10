/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const makeSerializable = require("../../util/makeSerializable");
const memoize = require("../../util/memoize");
const ModuleDependency = require("../core/ModuleDependency");

const getUnsupportedWebAssemblyFeatureError = memoize(() =>
	require("../../errors/UnsupportedWebAssemblyFeatureError")
);

/** @import { ModuleImportDescription } from "@webassemblyjs/ast" */
/** @import { ReferencedExports, DependencyKinds } from "../../graph/Dependency.js" */
/** @import ModuleGraph from "../../graph/ModuleGraph.js" */
/** @import WebpackError from "../../errors/WebpackError.js" */
/** @typedef {GenericObjectDeserializerContext<[string, ModuleImportDescription, false | string]>} ObjectDeserializerContext */
/** @typedef {GenericObjectSerializerContext<[string, ModuleImportDescription, false | string]>} ObjectSerializerContext */
/** @import { RuntimeSpec } from "../../util/runtime.js" */
/** @import { ObjectDeserializerContext as GenericObjectDeserializerContext, ObjectSerializerContext as GenericObjectSerializerContext } from "../../serialization/ObjectMiddleware.js" */

class WebAssemblyImportDependency extends ModuleDependency {
	/**
	 * Creates an instance of WebAssemblyImportDependency.
	 * @param {string} request the request
	 * @param {string} name the imported name
	 * @param {ModuleImportDescription} description the WASM ast node
	 * @param {false | string} onlyDirectImport if only direct imports are allowed
	 */
	constructor(request, name, description, onlyDirectImport) {
		super(request);
		/** @type {string} */
		this.name = name;
		/** @type {ModuleImportDescription} */
		this.description = description;
		/** @type {false | string} */
		this.onlyDirectImport = onlyDirectImport;
	}

	get type() {
		return "wasm import";
	}

	get category() {
		return "wasm";
	}

	/**
	 * Returns list of exports referenced by this dependency
	 * @param {ModuleGraph} moduleGraph module graph
	 * @param {RuntimeSpec} runtime the runtime for which the module is analysed
	 * @returns {ReferencedExports} referenced exports
	 */
	getReferencedExports(moduleGraph, runtime) {
		// wasm import glue needs the real binding, never an inlined literal
		return [{ name: [this.name], canInline: false }];
	}

	/**
	 * Returns errors.
	 * @param {ModuleGraph} moduleGraph module graph
	 * @returns {WebpackError[] | null | undefined} errors
	 */
	getErrors(moduleGraph) {
		const module = moduleGraph.getModule(this);

		if (
			this.onlyDirectImport &&
			module &&
			!module.type.startsWith("webassembly")
		) {
			return [
				new (getUnsupportedWebAssemblyFeatureError())(
					`Import "${this.name}" from "${this.request}" with ${this.onlyDirectImport} can only be used for direct wasm to wasm dependencies`
				)
			];
		}
	}

	/**
	 * Serializes this instance into the provided serializer context.
	 * @param {ObjectSerializerContext} context context
	 */
	serialize(context) {
		context
			.write(this.name)
			.write(this.description)
			.write(this.onlyDirectImport);
		super.serialize(context);
	}

	/**
	 * Restores this instance from the provided deserializer context.
	 * @param {ObjectDeserializerContext} context context
	 */
	deserialize(context) {
		this.name = context.read();
		const c1 = context.rest;
		this.description = c1.read();
		const c2 = c1.rest;
		this.onlyDirectImport = c2.read();
		super.deserialize(c2.rest);
	}
}

makeSerializable(WebAssemblyImportDependency, [
	"webpack/lib/dependencies/wasm/WebAssemblyImportDependency",
	// TODO in the next major release: remove, they restore pre-move cache packs
	"webpack/lib/dependencies/WebAssemblyImportDependency"
]);

/** @type {Set<keyof DependencyKinds>} */
WebAssemblyImportDependency.KINDS = new Set([
	...ModuleDependency.KINDS,
	"webassembly-import"
]);

module.exports = WebAssemblyImportDependency;
