/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { contextifyStackFrames } = require("../errors/ErrorHelpers");
const memoize = require("../util/memoize");
const { JAVASCRIPT_TYPE } = require("./ModuleSourceTypeConstants");

/** @import { Source } from "webpack-sources" */
/** @import ChunkGraph from "../graph/ChunkGraph.js" */
/** @import CodeGenerationResults from "./CodeGenerationResults.js" */
/** @import ConcatenationScope from "../optimize/ConcatenationScope.js" */
/** @import DependencyTemplates from "../template/DependencyTemplates.js" */
/**
 * @import {
 * 	Built,
 * 	CodeGenerationResultData,
 * 	ConcatenationBailoutReasonContext,
 * 	RuntimeRequirements,
 * 	SourceType,
 * 	SourceTypes
 * } from "./Module.js"
 */
/** @import ModuleGraph from "../graph/ModuleGraph.js" */
/** @import RequestShortener from "../util/RequestShortener.js" */
/** @import NormalModule from "./NormalModule.js" */
/** @import RuntimeTemplate from "../template/RuntimeTemplate.js" */
/** @import Hash from "../util/Hash.js" */
/** @import { RuntimeSpec } from "../util/runtime.js" */

/**
 * Defines the generate context type used by this module.
 * @typedef {object} GenerateContext
 * @property {DependencyTemplates} dependencyTemplates mapping from dependencies to templates
 * @property {RuntimeTemplate} runtimeTemplate the runtime template
 * @property {ModuleGraph} moduleGraph the module graph
 * @property {ChunkGraph} chunkGraph the chunk graph
 * @property {RuntimeRequirements} runtimeRequirements the requirements for runtime
 * @property {RuntimeSpec} runtime the runtime
 * @property {ConcatenationScope=} concatenationScope when in concatenated module, information about other concatenated modules
 * @property {CodeGenerationResults=} codeGenerationResults code generation results of other modules (need to have a codeGenerationDependency to use that)
 * @property {SourceType} type which kind of code should be generated
 * @property {() => CodeGenerationResultData=} getData get access to the code generation data
 */

/**
 * Defines the generate error fn callback.
 * @callback GenerateErrorFn
 * @param {Error} error the error
 * @param {Built<NormalModule>} module module for which the code should be generated
 * @param {GenerateContext} generateContext context for generate
 * @returns {Source | null | Promise<Source | null>} generated code, or a promise of it
 */

/**
 * Represents the generator runtime component.
 * @template {NormalModule} [TModule=NormalModule]
 * @typedef {object} UpdateHashContext
 * @property {TModule} module the module
 * @property {ChunkGraph} chunkGraph
 * @property {RuntimeSpec} runtime
 * @property {RuntimeTemplate=} runtimeTemplate
 */

const getModuleParseError = memoize(() =>
	require("../errors/ModuleParseError")
);

/**
 * @template {NormalModule} [TModule=NormalModule] the module class this generator generates
 */
class Generator {
	/**
	 * Returns generator by type.
	 * @param {{ [key in SourceType]?: Generator }} map map of types
	 * @returns {ByTypeGenerator} generator by type
	 */
	static byType(map) {
		return new ByTypeGenerator(map);
	}

	/**
	 * Returns what a module that failed to build says about it in the output.
	 * The stack it carries is written relative to the context, keeping a
	 * position only where a second build names the same one.
	 * @param {Error} error the build error
	 * @param {RequestShortener=} requestShortener request shortener, absolute paths are kept without one
	 * @returns {string} message to emit
	 */
	static buildErrorMessage(error, requestShortener) {
		return requestShortener
			? contextifyStackFrames(error.message, requestShortener)
			: error.message;
	}

	/**
	 * Returns the statement a module that failed to build throws when executed.
	 * @param {Error} error the build error
	 * @param {string=} parseErrorConstructor constructor for a rejected source, defaults to `SyntaxError` (WebAssembly rejects with `WebAssembly.CompileError` instead)
	 * @param {RequestShortener=} requestShortener request shortener for the stack the message carries
	 * @returns {string} javascript statement
	 */
	static throwBuildErrorCode(
		error,
		parseErrorConstructor = "SyntaxError",
		requestShortener = undefined
	) {
		// A source the parser rejected throws what a native load of it would.
		const name =
			error instanceof getModuleParseError() ? parseErrorConstructor : "Error";
		const message = Generator.buildErrorMessage(error, requestShortener);

		return `throw new ${name}(${JSON.stringify(message)});`;
	}

	/* istanbul ignore next */
	/**
	 * Returns the source types available for this module.
	 * @abstract
	 * @param {TModule} module fresh module
	 * @returns {SourceTypes} available types (do not mutate)
	 */
	getTypes(module) {
		const AbstractMethodError = require("../errors/AbstractMethodError");

		throw new AbstractMethodError();
	}

	/**
	 * @returns {boolean} whether getTypes() depends on the module's incoming connections
	 */
	getTypesDependOnIncomingConnections() {
		return false;
	}

	/**
	 * Keys the ids of the other modules the generated code is written with, when it reaches some only through others.
	 * @param {TModule} module the module
	 * @param {ChunkGraph} chunkGraph chunk graph
	 * @returns {string | undefined} the key, or undefined when only the direct references matter
	 */
	getReferencedModuleIdsKey(module, chunkGraph) {
		return undefined;
	}

	/* istanbul ignore next */
	/**
	 * Returns the estimated size for the requested source type.
	 * @abstract
	 * @param {TModule} module the module
	 * @param {SourceType=} type source type
	 * @returns {number} estimate size of the module
	 */
	getSize(module, type) {
		const AbstractMethodError = require("../errors/AbstractMethodError");

		throw new AbstractMethodError();
	}

	/**
	 * Whether the code generated for a source type can map back to the module's source.
	 * @param {TModule} module the module
	 * @param {SourceType} type source type
	 * @returns {boolean} false when a source map from a loader has nothing to apply to
	 */
	canMapSource(module, type) {
		return true;
	}

	/* istanbul ignore next */
	/**
	 * Generates generated code for this runtime module.
	 * Returns the code, or a promise of it when generation is asynchronous.
	 * @abstract
	 * @param {Built<TModule>} module module for which the code should be generated
	 * @param {GenerateContext} generateContext context for generate
	 * @returns {Source | null | Promise<Source | null>} generated code, or a promise of it
	 */
	generate(
		module,
		{ dependencyTemplates, runtimeTemplate, moduleGraph, type }
	) {
		const AbstractMethodError = require("../errors/AbstractMethodError");

		throw new AbstractMethodError();
	}

	/**
	 * Returns the reason this module cannot be concatenated, when one exists.
	 * @param {Built<TModule>} module module for which the bailout reason should be determined
	 * @param {ConcatenationBailoutReasonContext} context context
	 * @returns {string | undefined} reason why this module can't be concatenated, undefined when it can be concatenated
	 */
	getConcatenationBailoutReason(module, context) {
		return `Module Concatenation is not implemented for ${this.constructor.name}`;
	}

	/**
	 * Updates the hash with the data contributed by this instance.
	 * @param {Hash} hash hash that will be modified
	 * @param {UpdateHashContext<TModule>} updateHashContext context for updating hash
	 */
	updateHash(hash, { module, runtime }) {
		// no nothing
	}
}

/**
 * Generates the error source with the generator of the context's source type.
 * @this {ByTypeGenerator}
 * @param {Error} error the error
 * @param {Built<NormalModule>} module module for which the code should be generated
 * @param {GenerateContext} generateContext context for generate
 * @returns {Source | null | Promise<Source | null>} generated code, or a promise of it
 */
function generateError(error, module, generateContext) {
	const type = generateContext.type;
	const generator =
		/** @type {Generator & { generateError?: GenerateErrorFn }} */
		(this.map[type]);
	if (!generator) {
		throw new Error(`Generator.byType: no generator specified for ${type}`);
	}
	if (typeof generator.generateError === "undefined") {
		return null;
	}
	return generator.generateError(error, module, generateContext);
}

/**
 * @template {NormalModule} [TModule=NormalModule] the module class this generator generates
 * @extends {Generator<TModule>}
 */
class ByTypeGenerator extends Generator {
	/**
	 * Creates an instance of ByTypeGenerator.
	 * @param {{ [key in SourceType]?: Generator }} map map of types
	 */
	constructor(map) {
		super();
		this.map = map;
		/** @type {SourceTypes} */
		this._types = /** @type {SourceTypes} */ (new Set(Object.keys(map)));
		/** @type {GenerateErrorFn | undefined} */
		this.generateError = generateError.bind(this);
	}

	/**
	 * Returns the source types available for this module.
	 * @param {TModule} module fresh module
	 * @returns {SourceTypes} available types (do not mutate)
	 */
	getTypes(module) {
		return this._types;
	}

	/**
	 * Returns the estimated size for the requested source type.
	 * @param {TModule} module the module
	 * @param {SourceType=} type source type
	 * @returns {number} estimate size of the module
	 */
	getSize(module, type = JAVASCRIPT_TYPE) {
		const t = type;
		const generator = this.map[t];
		return generator ? generator.getSize(module, t) : 0;
	}

	/**
	 * Whether the code generated for a source type can map back to the module's source.
	 * @param {TModule} module the module
	 * @param {SourceType} type source type
	 * @returns {boolean} false when a source map from a loader has nothing to apply to
	 */
	canMapSource(module, type) {
		const generator = this.map[type];
		return generator ? generator.canMapSource(module, type) : false;
	}

	/**
	 * Generates generated code for this runtime module.
	 * @param {Built<TModule>} module module for which the code should be generated
	 * @param {GenerateContext} generateContext context for generate
	 * @returns {Source | null | Promise<Source | null>} generated code, or a promise of it
	 */
	generate(module, generateContext) {
		const type = generateContext.type;
		const generator = this.map[type];
		if (!generator) {
			throw new Error(`Generator.byType: no generator specified for ${type}`);
		}
		return generator.generate(module, generateContext);
	}

	/**
	 * Updates the hash with what each source type's generator contributes.
	 * @param {Hash} hash hash that will be modified
	 * @param {UpdateHashContext<TModule>} updateHashContext context for updating hash
	 */
	updateHash(hash, updateHashContext) {
		for (const type of this._types) {
			/** @type {Generator} */
			(this.map[type]).updateHash(hash, updateHashContext);
		}
	}
}

module.exports = Generator;
