/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { RawSource } = require("webpack-sources");
const OriginalSource = require("webpack-sources").OriginalSource;
const Module = require("../module/Module");
const {
	JAVASCRIPT_TYPES,
	RUNTIME_TYPES
} = require("../module/ModuleSourceTypeConstants");
const {
	WEBPACK_MODULE_TYPE_RUNTIME
} = require("../module/ModuleTypeConstants");

/**
 * @import {
 * 	WebpackOptionsNormalizedWithDefaults as WebpackOptions
 * } from "../config/defaults.js"
 */
/** @import Chunk from "../graph/Chunk.js" */
/** @import ChunkGraph from "../graph/ChunkGraph.js" */
/** @import Compilation from "../Compilation.js" */
/** @import { UpdateHashContext } from "../graph/Dependency.js" */
/**
 * @import {
 * 	BuildMeta,
 * 	BuildInfo,
 * 	BuildCallback,
 * 	CodeGenerationContext,
 * 	CodeGenerationResult,
 * 	NeedBuildCallback,
 * 	NeedBuildContext,
 * 	Sources,
 * 	BasicSourceTypes,
 * 	SourceTypes,
 * 	ModuleKinds
 * } from "../module/Module.js"
 */
/** @import RequestShortener from "../util/RequestShortener.js" */
/** @import { ResolverWithOptions } from "../resolve/ResolverFactory.js" */
/** @import Hash from "../util/Hash.js" */
/** @import { InputFileSystem } from "../fs/fs.js" */

/**
 * A runtime module after `attach()`, so its compilation, chunk and chunk graph are set; `generate()` takes it as `this`.
 * @template {RuntimeModule} [T=RuntimeModule]
 * @typedef {T & { compilation: Compilation, chunk: Chunk, chunkGraph: ChunkGraph }} Attached
 */

class RuntimeModule extends Module {
	/**
	 * Creates an instance of RuntimeModule.
	 * @param {string} name a readable name
	 * @param {number=} stage an optional stage
	 */
	constructor(name, stage = 0) {
		super(WEBPACK_MODULE_TYPE_RUNTIME);
		/** @type {string} */
		this.name = name;
		/** @type {number} */
		this.stage = stage;
		/** @type {BuildMeta} */
		this.buildMeta = {};
		/** @type {BuildInfo} */
		this.buildInfo = {};
		/** @type {Compilation | undefined} */
		this.compilation = undefined;
		/** @type {Chunk | undefined} */
		this.chunk = undefined;
		/** @type {ChunkGraph | undefined} */
		this.chunkGraph = undefined;
		/** @type {boolean} */
		this.fullHash = false;
		/** @type {boolean} */
		this.dependentHash = false;
		/** @type {string | undefined | null} */
		this._cachedGeneratedCode = undefined;
	}

	/**
	 * Processes the provided compilation.
	 * @param {Compilation} compilation the compilation
	 * @param {Chunk} chunk the chunk
	 * @param {ChunkGraph} chunkGraph the chunk graph
	 * @returns {void}
	 */
	attach(compilation, chunk, chunkGraph = compilation.chunkGraph) {
		this.compilation = compilation;
		this.chunk = chunk;
		this.chunkGraph = chunkGraph;
	}

	/**
	 * Returns the unique identifier used to reference this module.
	 * @returns {string} a unique identifier of the module
	 */
	identifier() {
		return `webpack/runtime/${this.name}`;
	}

	/**
	 * Returns a human-readable identifier for this module.
	 * @param {RequestShortener} requestShortener the request shortener
	 * @returns {string} a user readable identifier of the module
	 */
	readableIdentifier(requestShortener) {
		return `webpack/runtime/${this.name}`;
	}

	/**
	 * Checks whether the module needs to be rebuilt for the current build state.
	 * @param {NeedBuildContext} context context info
	 * @param {NeedBuildCallback} callback callback function, returns true, if the module needs a rebuild
	 * @returns {void}
	 */
	needBuild(context, callback) {
		return callback(null, false);
	}

	/**
	 * Builds the module using the provided compilation context.
	 * @param {WebpackOptions} options webpack options
	 * @param {Compilation} compilation the compilation
	 * @param {ResolverWithOptions} resolver the resolver
	 * @param {InputFileSystem} fs the file system
	 * @param {BuildCallback} callback callback function
	 * @returns {void}
	 */
	build(options, compilation, resolver, fs, callback) {
		// do nothing
		// should not be called as runtime modules are added later to the compilation
		callback();
	}

	/**
	 * Updates the hash with the data contributed by this instance.
	 * @param {Hash} hash the hash used to track dependencies
	 * @param {UpdateHashContext} context context
	 * @returns {void}
	 */
	updateHash(hash, context) {
		hash.update(this.name);
		hash.update(`${this.stage}`);
		// A failing `generate()` propagates: hashing its message instead pins the etag
		// of the code generation cache to a constant, which then serves stale code.
		// hashing runs after the compilation attached every runtime module
		const attached = /** @type {Attached} */ (this);
		/** @type {string | null} */
		let code;
		try {
			code =
				this.fullHash || this.dependentHash
					? // Do not use getGeneratedCode here, because i. e. compilation hash might be not
						// ready at this point. We will cache it later instead.
						attached.generate()
					: attached.getGeneratedCode();
		} catch (err) {
			const { toError } = require("../errors/ErrorHelpers");
			const RuntimeModuleGenerationError = require("../errors/RuntimeModuleGenerationError");

			throw new RuntimeModuleGenerationError(this, toError(err));
		}
		if (code !== null && code !== undefined) {
			hash.update(code);
		}
		super.updateHash(hash, context);
	}

	/**
	 * The `[handlerMap, key]` pairs this module installs onto a chunk handler map
	 * such as `__webpack_require__.f`, or `null` where it cannot name them.
	 * @returns {[string, string][] | null} installed chunk handlers (do not mutate)
	 */
	getInstalledChunkHandlers() {
		// Answering `null` rather than "none" keeps a module that never heard of this
		// out of a dispatch that would skip the handler it installs.
		return null;
	}

	/**
	 * Returns the source types this module can generate.
	 * @returns {SourceTypes} types available (do not mutate)
	 */
	getSourceTypes() {
		return RUNTIME_TYPES;
	}

	/**
	 * Basic source types are high-level categories like javascript, css, webassembly, etc.
	 * We only have built-in knowledge about the javascript basic type here; other basic types may be
	 * added or changed over time by generators and do not need to be handled or detected here.
	 *
	 * Some modules, e.g. RemoteModule, may return non-basic source types like "remote" and "share-init"
	 * from getSourceTypes(), but their generated output is still JavaScript, i.e. their basic type is JS.
	 * @returns {BasicSourceTypes} types available (do not mutate)
	 */
	getSourceBasicTypes() {
		return JAVASCRIPT_TYPES;
	}

	/**
	 * Generates code and runtime requirements for this module.
	 * @param {CodeGenerationContext} context context for code generation
	 * @returns {CodeGenerationResult} result
	 */
	codeGeneration(context) {
		/** @type {Sources} */
		const sources = new Map();
		const generatedCode = /** @type {Attached} */ (this).getGeneratedCode();
		if (generatedCode) {
			sources.set(
				WEBPACK_MODULE_TYPE_RUNTIME,
				this.useSourceMap || this.useSimpleSourceMap
					? new OriginalSource(generatedCode, this.identifier())
					: new RawSource(generatedCode)
			);
		}
		return {
			sources,
			runtimeRequirements: null
		};
	}

	/**
	 * Returns the estimated size for the requested source type.
	 * @param {string=} type the source type for which the size should be estimated
	 * @returns {number} the estimated size of the module (must be non-zero)
	 */
	size(type) {
		try {
			const source = /** @type {Attached} */ (this).getGeneratedCode();
			return source ? source.length : 0;
		} catch (_err) {
			return 0;
		}
	}

	/* istanbul ignore next */
	/**
	 * Generates runtime code for this runtime module.
	 * @abstract
	 * @this {Attached}
	 * @returns {string | null} runtime code
	 */
	generate() {
		const AbstractMethodError = require("../errors/AbstractMethodError");

		throw new AbstractMethodError();
	}

	/**
	 * Gets generated code.
	 * @this {Attached}
	 * @returns {string | null} runtime code
	 */
	getGeneratedCode() {
		if (this._cachedGeneratedCode) {
			return this._cachedGeneratedCode;
		}
		return (this._cachedGeneratedCode = this.generate());
	}

	/**
	 * Returns true, if the runtime module should get it's own scope.
	 * When false, `generate()` must emit complete statements ending with `;`
	 * so a following runtime IIFE is not parsed as a call (ASI).
	 * @returns {boolean} true, if the runtime module should get it's own scope
	 */
	shouldIsolate() {
		return true;
	}

	/**
	 * Returns true, if a hot update may re-ship this module to a running runtime.
	 * False for code that is only valid at the top level of the runtime chunk.
	 * @returns {boolean} true, if the module can be part of a hot update
	 */
	shouldHotUpdate() {
		return true;
	}
}

/**
 * The answer a runtime module gives when it installs no chunk handler at all
 */
RuntimeModule.NO_CHUNK_HANDLERS =
	/** @type {[string, string][]} */
	([]);

/**
 * Runtime modules without any dependencies to other runtime modules
 */
RuntimeModule.STAGE_NORMAL = 0;

/**
 * Runtime modules with simple dependencies on other runtime modules
 */
RuntimeModule.STAGE_BASIC = 5;

/**
 * Runtime modules which attach to handlers of other runtime modules
 */
RuntimeModule.STAGE_ATTACH = 10;

/**
 * Runtime modules which trigger actions on bootstrap
 */
RuntimeModule.STAGE_TRIGGER = 20;

/** @type {Set<keyof ModuleKinds>} */
RuntimeModule.KINDS = new Set([...Module.KINDS, "runtime"]);

module.exports = RuntimeModule;
