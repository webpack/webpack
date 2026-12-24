/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { readFile } = require("fs");
const { escapeUrlRequest, parseResource } = require("../util/identifier");
const { adjustSourceMapForRemovedBOM } = require("../util/removeBOM");
const loadLoader = require("./loadLoader");

/** @import { RawSourceMap } from "webpack-sources" */
/** @import { Environment } from "../../declarations/WebpackOptions.js" */
/** @import { PreparsedAst } from "../module/Parser.js" */
/** @import { LoaderItem, LoaderContext as NormalModuleLoaderContext } from "../module/NormalModule.js" */

// Set on a loader context to have each loader's own run measured. Absent
// unless something asked for the measurement, and read once per loader.
const LOADER_TIMING = Symbol("loader timing");

// Carries the mutable result state off the loader-visible surface, so loaders
// and JSON serialization of the context never see it.
const LOADER_STATE = Symbol("loader context state");

/**
 * A loader's options are its own; the runner only passes them on, except for
 * `ident`, which names them in the request in place of their JSON.
 * @typedef {{ ident?: string }} IdentifiedOptions
 */

/**
 * @template OptionsType
 * @typedef {string | { loader: string, options?: string | null | (OptionsType & IdentifiedOptions), ident?: string | null, type?: string | null, fragment?: string, sourceTest?: (value: string) => boolean }} LoaderItemInput
 */

/**
 * What a loader hands on: content (`null` for a resource without a path),
 * source map and additional data.
 * @typedef {[(string | Buffer | null)?, (string | RawSourceMap | null)?, AdditionalData?]} LoaderResultArgs
 */

/**
 * @template C
 * @typedef {(loaderContext: C, resource: string, callback: (err: Error | null, ...args: LoaderResultArgs) => void) => void} ProcessResource
 */

/**
 * @template OptionsType
 * @typedef {object} ProcessOptions
 * @property {string | Buffer | null | undefined} resourceBuffer the resource as read, a string when a `readResource` tap answered one
 * @property {ProcessResource<LoaderContext<OptionsType>>} processResource read and process the resource
 */

/**
 * @template C
 * @template OptionsType
 * @typedef {object} RunLoaderOptions
 * @property {string=} resource the resource (with query and fragment)
 * @property {string=} resourceContext the directory loaders resolve from, when not the resource's own (a `data:` URI's referrer's)
 * @property {LoaderItemInput<OptionsType>[]=} loaders the loaders to run
 * @property {C=} context the loader context to augment and pass to loaders
 * @property {ProcessResource<C>=} processResource custom resource reader/processor
 * @property {((path: string, callback: (err: Error | null, result?: Buffer) => void) => void)=} readResource custom file reader
 */

/**
 * @typedef {object} RunLoaderResult
 * @property {LoaderResultArgs=} result the loader pipeline result
 * @property {(string | Buffer | null)=} resourceBuffer the resource as read, a string when a `readResource` tap answered one
 * @property {boolean} cacheable whether the request is cacheable
 * @property {string[]} notCacheableReasons reasons why the request is not cacheable (e.g. paths of loaders that marked it)
 * @property {string[]} fileDependencies file dependencies
 * @property {string[]} contextDependencies context (directory) dependencies
 * @property {string[]} missingDependencies missing dependencies
 */

/** @typedef {(err?: Error | null, ...args: LoaderResultArgs) => void} LoaderCallback */

/** @typedef {{ then: (onFulfilled: (content: string | Buffer) => void, onRejected: LoaderCallback) => void }} LoaderThenable */

/**
 * A plugin types its own fields by declaration merging: `declare module "webpack" { interface AdditionalDataKnown { myField?: MyType } }`.
 * @augmentable
 * @typedef {object} AdditionalDataKnown
 * @property {PreparsedAst=} webpackAST the AST webpack should parse instead of the source
 */

// TODO in the next major release: drop the `Record<string, EXPECTED_ANY>` fallback; fields go in `AdditionalDataKnown`
// types-coverage-ignore any: a plugin may set a field `AdditionalDataKnown` does not declare until then
/** @typedef {AdditionalDataKnown & Record<string, EXPECTED_ANY>} AdditionalData */

/**
 * @callback WebpackLoaderContextCallback
 * @param {undefined | null | Error} err error object
 * @param {(string | Buffer)=} content the loader result
 * @param {(null | string | RawSourceMap)=} sourceMap a source map for the result
 * @param {AdditionalData=} additionalData data passed to the next loader
 * @returns {void}
 */

// TODO in the next major release: drop the `Record<string, EXPECTED_ANY>` fallback; keys go in `KnownLoaderData` or the loader's `DataType`
// types-coverage-ignore any: a loader that names no `DataType` may keep any key until the next major release
/** @typedef {KnownLoaderData & Record<string, EXPECTED_ANY>} LoaderData */

/**
 * @template [OptionsType=LoaderOptions]
 * @template [DataType=LoaderData]
 * @typedef {object} LoaderEntry
 * @property {string} request
 * @property {string} path
 * @property {string} query
 * @property {string} fragment
 * @property {string | null | undefined | OptionsType} options
 * @property {string} ident
 * @property {LoaderDefinitionFunction<OptionsType> | RawLoaderDefinitionFunction<OptionsType> | undefined} normal
 * @property {PitchLoaderDefinitionFunction<OptionsType> | undefined} pitch
 * @property {boolean | undefined} raw
 * @property {DataType | undefined} data
 * @property {boolean} pitchExecuted
 * @property {boolean} normalExecuted
 * @property {((value: string) => boolean)=} sourceTest
 * @property {("commonjs" | "module")=} type
 */

/**
 * The members the runner never lets a loader assign. They carry no
 * documentation, so a type literal loses nothing and keeps `readonly`
 * @template OptionsType
 * @template [DataType=LoaderData]
 * @typedef {{ readonly currentRequest: string, readonly data: DataType, readonly previousRequest: string, readonly query: string | OptionsType, readonly remainingRequest: string, readonly request: string }} LoaderRunnerReadonlyContext
 */

/**
 * @template OptionsType
 * @typedef {object} LoaderRunnerMutableContext
 * @property {(context: string) => void} addContextDependency Add a directory as dependency of the loader result.
 * @property {(file: string) => void} addDependency Adds a file as dependency of the loader result in order to make them watchable.
 * For example, html-loader uses this technique as it finds src and src-set attributes.
 * Then, it sets the url's for those attributes as dependencies of the html file that is parsed.
 * @property {(context: string) => void} addMissingDependency
 * @property {() => WebpackLoaderContextCallback} async Make this loader async.
 * @property {(flag?: boolean) => void} cacheable Make this loader result cacheable. By default it's cacheable.
 * A cacheable loader must have a deterministic result, when inputs and dependencies haven't changed.
 * This means the loader shouldn't have other dependencies than specified with this.addDependency.
 * Most loaders are deterministic and cacheable.
 * @property {WebpackLoaderContextCallback} callback
 * @property {() => void} clearDependencies Remove all dependencies of the loader result. Even initial dependencies and these of other loaders.
 * @property {string} context The directory of the module. Can be used as context for resolving other stuff.
 * eg '/workspaces/ts-loader/examples/vanilla/src'
 * @property {(file: string) => void} dependency alias of addDependency
 * Adds a file as dependency of the loader result in order to make them watchable.
 * For example, html-loader uses this technique as it finds src and src-set attributes.
 * Then, it sets the url's for those attributes as dependencies of the html file that is parsed.
 * @property {() => string[]} getContextDependencies
 * @property {() => string[]} getDependencies
 * @property {() => string[]} getMissingDependencies
 * @property {number} loaderIndex The index in the loaders array of the current loader.
 * In the example: in loader1: 0, in loader2: 1
 * @property {LoaderEntry[]} loaders An array of all the loaders. It is writeable in the pitch phase.
 * loaders = [{request: string, path: string, query: string, module: function}]
 * @property {string} resourcePath The resource path.
 * In the example: "/abc/resource.js"
 * @property {string} resourceQuery The resource query string.
 * Example: "?query"
 * @property {string} resourceFragment The resource fragment.
 * Example: "#frag"
 * @property {string} resource The resource inclusive query and fragment.
 * Example: "/abc/resource.js?query#frag"
 * @property {string} target Target of compilation.
 * Example: "web"
 * @property {Environment} environment Tell what kind of ES-features may be used in the generated runtime-code.
 * Example: { arrowFunction: true }
 */

/**
 * The properties are added by https://github.com/webpack/loader-runner
 * @template OptionsType
 * @template [DataType=LoaderData]
 * @typedef {LoaderRunnerMutableContext<OptionsType> & LoaderRunnerReadonlyContext<OptionsType, DataType>} LoaderRunnerLoaderContext
 */

/**
 * @template [OptionsType={}]
 * @template [ContextAdditions={}]
 * @template [DataType=LoaderData]
 * @typedef {(this: NormalModuleLoaderContext<OptionsType, DataType> & ContextAdditions, remainingRequest: string, previousRequest: string, data: DataType) => string | Buffer | Promise<string | Buffer> | void} PitchLoaderDefinitionFunction
 */

/**
 * @template [OptionsType={}]
 * @template [ContextAdditions={}]
 * @template [DataType=LoaderData]
 * @typedef {(this: NormalModuleLoaderContext<OptionsType, DataType> & ContextAdditions, content: string, sourceMap?: string | RawSourceMap, additionalData?: AdditionalData) => string | Buffer | Promise<string | Buffer> | void} LoaderDefinitionFunction
 */

/**
 * @template [OptionsType={}]
 * @template [ContextAdditions={}]
 * @template [DataType=LoaderData]
 * @typedef {(this: NormalModuleLoaderContext<OptionsType, DataType> & ContextAdditions, content: Buffer, sourceMap?: string | RawSourceMap, additionalData?: AdditionalData) => string | Buffer | Promise<string | Buffer> | void} RawLoaderDefinitionFunction
 */

/**
 * @template [OptionsType={}]
 * @template [ContextAdditions={}]
 * @template [DataType=LoaderData]
 * @typedef {LoaderDefinitionFunction<OptionsType, ContextAdditions, DataType> & { raw?: false, pitch?: PitchLoaderDefinitionFunction<OptionsType, ContextAdditions, DataType> }} LoaderDefinition
 */

/**
 * @template [OptionsType={}]
 * @template [ContextAdditions={}]
 * @template [DataType=LoaderData]
 * @typedef {RawLoaderDefinitionFunction<OptionsType, ContextAdditions, DataType> & { raw: true, pitch?: PitchLoaderDefinitionFunction<OptionsType, ContextAdditions, DataType> }} RawLoaderDefinition
 */

/**
 * @template [OptionsType={}]
 * @template [ContextAdditions={}]
 * @template [DataType=LoaderData]
 * @typedef {object} LoaderModule
 * @property {(RawLoaderDefinitionFunction<OptionsType, ContextAdditions, DataType> | LoaderDefinitionFunction<OptionsType, ContextAdditions, DataType>)=} default
 * @property {false=} raw
 * @property {PitchLoaderDefinitionFunction<OptionsType, ContextAdditions, DataType>=} pitch
 */

/**
 * The loader context as the runner sees and mutates it: the canonical
 * `LoaderRunnerLoaderContext` shape (not re-declared here), with only the fields
 * the runner assigns internally before a loader runs widened to their mutable
 * form (nullable `context`/`callback`/`async`, `LoaderObject` loaders).
 * @template OptionsType
 * @typedef {Omit<LoaderRunnerLoaderContext<OptionsType>, "context" | "callback" | "async" | "loaders"> & { context: string | null, callback: LoaderCallback | null, async: (() => LoaderCallback | undefined) | null, loaders: LoaderObject<OptionsType>[] }} LoaderContext
 */

/** @typedef {NonNullable<Exclude<LoaderItem["options"], string>>} LoaderOptions */

/** @typedef {[string, string, LoaderData]} PitchArgs */

const HASH_ESCAPE_REGEXP = /#/g;

// UTF-8 encoding of the BOM: EF BB BF
const UTF8_BOM_0 = 0xef;
const UTF8_BOM_1 = 0xbb;
const UTF8_BOM_2 = 0xbf;
// U+FEFF, the BOM once decoded
const BOM_CHAR_CODE = 0xfeff;

/**
 * Checks whether a loader's current input matches its source test.
 * @param {(value: string) => boolean} sourceTest compiled source test condition
 * @param {string | Buffer | null | undefined} content current input
 * @returns {boolean} whether to run the loader
 */
function matchesSourceTest(sourceTest, content) {
	let text;
	if (typeof content === "string") {
		text = stringWithoutBOM(content);
	} else if (Buffer.isBuffer(content)) {
		text = utf8BufferToString(content);
		// Invalid UTF-8 decodes to U+FFFD and doesn't re-encode to the same bytes;
		// such input leaves the loader in charge.
		if (
			text.includes("\uFFFD") &&
			!Buffer.from(text, "utf8").equals(
				content.subarray(content.length - Buffer.byteLength(text, "utf8"))
			)
		) {
			return true;
		}
	} else {
		return true;
	}
	return sourceTest(text);
}

/**
 * @param {Buffer} buf buffer
 * @returns {string} string, with a leading UTF-8 BOM skipped at the buffer level
 */
function utf8BufferToString(buf) {
	if (
		buf.length >= 3 &&
		buf[0] === UTF8_BOM_0 &&
		buf[1] === UTF8_BOM_1 &&
		buf[2] === UTF8_BOM_2
	) {
		return buf.toString("utf8", 3);
	}
	return buf.toString("utf8");
}

/**
 * @param {string} str string
 * @returns {string} string, with a leading BOM removed
 */
function stringWithoutBOM(str) {
	return str.charCodeAt(0) === BOM_CHAR_CODE ? str.slice(1) : str;
}

/**
 * Escape `#` with a preceding `\0` byte; short-circuits when there is no `#`.
 * @param {string} str input string
 * @returns {string} escaped string
 */
function escapeHash(str) {
	return str.includes("#") ? str.replace(HASH_ESCAPE_REGEXP, "\0#") : str;
}

/**
 * Escapes `#` and the loader separator `!` in a path and its query with `\0`, so
 * they read back as one request element. A URL with a scheme keeps its `!`.
 * @param {string} path path
 * @param {string} query query
 * @returns {string} escaped path and query
 */
function escapeRequestElement(path, query) {
	return escapeUrlRequest(escapeHash(path) + escapeHash(query), "");
}

/**
 * @param {string} path path
 * @returns {string} directory name
 */
function dirname(path) {
	if (path === "/") return "/";
	const i = path.lastIndexOf("/");
	const j = path.lastIndexOf("\\");
	const i2 = path.indexOf("/");
	const j2 = path.indexOf("\\");
	const idx = i > j ? i : j;
	const idx2 = i > j ? i2 : j2;
	if (idx < 0) return path;
	if (idx === idx2) return path.slice(0, idx + 1);
	return path.slice(0, idx);
}

/**
 * A single loader in the pipeline. `request` is an accessor: reading it
 * serializes path/query/fragment; assigning a string or descriptor parses it.
 * @template OptionsType
 */
class LoaderObject {
	/**
	 * @param {LoaderItemInput<OptionsType>} loader loader request or descriptor
	 */
	constructor(loader) {
		/** @type {string} */
		this.path = "";
		/** @type {string} */
		this.query = "";
		/** @type {string} */
		this.fragment = "";
		/** @type {string | null | undefined | OptionsType} */
		this.options = null;
		/** @type {string | null=} */
		this.ident = null;
		/** @type {(string | null)=} */
		this.type = undefined;
		/** @type {((value: string) => boolean) | undefined} */
		this.sourceTest = undefined;
		// What `loadLoader` read from the module: its options type is the loader's
		// own, unknown here, so the functions keep the default one.
		/** @type {LoaderDefinitionFunction | RawLoaderDefinitionFunction | null=} */
		this.normal = null;
		/** @type {PitchLoaderDefinitionFunction | null=} */
		this.pitch = null;
		/** @type {boolean | null=} */
		this.raw = null;
		/** @type {LoaderData | null=} */
		this.data = null;
		this.pitchExecuted = false;
		this.normalExecuted = false;
		// enumerable own accessor: class getters are non-enumerable and would be
		// dropped when the loader object is serialized (loaders rely on `request`)
		Object.defineProperty(this, "request", REQUEST_DESCRIPTOR);
		// TypeScript 7 types a write in the constructor by the getter, not the setter
		/** @type {{ request: LoaderItemInput<OptionsType> }} */ (this).request =
			loader;
		Object.preventExtensions(this);
	}

	/**
	 * @returns {string} the loader request (path + query + fragment)
	 */
	get request() {
		return escapeRequestElement(this.path, this.query) + this.fragment;
	}

	/**
	 * @param {LoaderItemInput<OptionsType>} value loader request or descriptor
	 */
	set request(value) {
		if (typeof value === "string") {
			const { path, query, fragment } = parseResource(value);
			this.path = path;
			this.query = query;
			this.fragment = fragment;
			this.options = undefined;
			this.ident = undefined;
			return;
		}

		if (!value.loader) {
			throw new Error(
				`request should be a string or object with loader and options (${JSON.stringify(
					value
				)})`
			);
		}

		const {
			loader: path,
			fragment = "",
			type,
			options,
			ident,
			sourceTest
		} = value;
		this.path = path;
		this.fragment = fragment;
		this.type = type;
		this.options = options;
		this.ident = ident;
		this.sourceTest = sourceTest;

		if (options === null || options === undefined) {
			this.query = "";
		} else if (typeof options === "string") {
			this.query = `?${options}`;
		} else if (ident) {
			this.query = `??${ident}`;
		} else if (typeof options === "object" && options.ident) {
			this.query = `??${options.ident}`;
		} else {
			this.query = `?${JSON.stringify(options)}`;
		}
	}
}

// Shared enumerable descriptor reusing the prototype's `request` accessor.
const REQUEST_DESCRIPTOR = {
	// the accessor pair declared by `LoaderObject#request` above
	.../** @type {{ get: () => string, set: <OptionsType>(value: LoaderItemInput<OptionsType>) => void, configurable: boolean, enumerable: boolean }} */ (
		Object.getOwnPropertyDescriptor(LoaderObject.prototype, "request")
	),
	enumerable: true
};

/**
 * @template OptionsType
 * @param {NonNullable<LoaderObject<OptionsType>["normal"] | LoaderObject<OptionsType>["pitch"]>} fn the loader function
 * @param {LoaderContext<OptionsType>} context the loader context
 * @param {LoaderResultArgs | PitchArgs} args arguments
 * @param {LoaderCallback} callback callback
 * @returns {void}
 */
function runSyncOrAsync(fn, context, args, callback) {
	let isSync = true;
	let isDone = false;
	let isError = false; // internal error
	let reportedError = false;

	/**
	 * @param {Parameters<LoaderCallback>} callbackArgs callback args
	 * @returns {void}
	 */
	function innerCallback(...callbackArgs) {
		if (isDone) {
			if (reportedError) return; // ignore
			throw new Error("callback(): The callback was already called.");
		}

		isDone = true;
		isSync = false;

		try {
			callback(...callbackArgs);
		} catch (err) {
			isError = true;
			throw err;
		}
	}
	context.callback = innerCallback;

	context.async = function async() {
		if (isDone) {
			if (reportedError) return; // ignore
			throw new Error("async(): The callback was already called.");
		}

		isSync = false;

		return innerCallback;
	};

	// The runner types its context more loosely than a loader's `this`.
	const loader =
		/** @type {(this: LoaderContext<OptionsType>, ...args: LoaderResultArgs | PitchArgs) => ReturnType<LoaderDefinitionFunction>} */ (
			fn
		);
	const timing =
		/** @type {{ [LOADER_TIMING]?: <T>(loader: LoaderObject<OptionsType>, run: () => T) => T }} */
		(context)[LOADER_TIMING];

	try {
		const result = (function LOADER_EXECUTION() {
			return timing
				? timing(context.loaders[context.loaderIndex], () =>
						loader.apply(context, args)
					)
				: loader.apply(context, args);
		})();
		if (isSync) {
			isDone = true;
			if (result === undefined) return callback(null);
			if (
				result &&
				typeof result === "object" &&
				typeof (/** @type {LoaderThenable} */ (result).then) === "function"
			) {
				return /** @type {LoaderThenable} */ (result).then((r) => {
					callback(null, r);
				}, callback);
			}
			return callback(null, /** @type {string | Buffer} */ (result));
		}
	} catch (err) {
		if (isError) throw err;
		if (isDone) {
			// loader already finished; print the error since the callback is spent.
			if (typeof err === "object" && /** @type {Error} */ (err).stack) {
				// eslint-disable-next-line no-console
				console.error(/** @type {Error} */ (err).stack);
			} else {
				// eslint-disable-next-line no-console
				console.error(err);
			}
			return;
		}
		isDone = true;
		reportedError = true;
		callback(/** @type {Error} */ (err));
	}
}

/**
 * @param {LoaderResultArgs} args arguments
 * @param {boolean | null=} raw whether the loader wants a Buffer
 * @param {boolean=} fromLoader whether args came from a loader rather than the resource
 * @returns {void}
 */
function convertArgs(args, raw, fromLoader) {
	// A BOM only means anything at the start of a file, so one a loader produced
	// is content the next loader must not see. The resource keeps its own.
	if (fromLoader && typeof args[0] === "string") {
		const withoutBOM = stringWithoutBOM(args[0]);
		if (withoutBOM !== args[0]) {
			args[0] = withoutBOM;
			if (args[1]) args[1] = adjustSourceMapForRemovedBOM(args[1]);
		}
	}
	if (!raw && Buffer.isBuffer(args[0])) {
		args[0] = utf8BufferToString(args[0]);
	} else if (raw && typeof args[0] === "string") {
		args[0] = Buffer.from(args[0], "utf8");
	}
}

/**
 * @template OptionsType
 * @param {ProcessOptions<OptionsType>} options process options
 * @param {LoaderContext<OptionsType>} loaderContext the loader context
 * @param {LoaderResultArgs} args arguments
 * @param {(err: Error | null, args?: LoaderResultArgs) => void} callback callback
 * @param {boolean=} fromLoader whether args came from a loader rather than the resource
 * @returns {void}
 */
function iterateNormalLoaders(
	options,
	loaderContext,
	args,
	callback,
	fromLoader
) {
	while (loaderContext.loaderIndex >= 0) {
		const currentLoaderObject =
			loaderContext.loaders[loaderContext.loaderIndex];

		if (currentLoaderObject.normalExecuted) {
			loaderContext.loaderIndex--;
			continue;
		}

		if (currentLoaderObject.sourceTest !== undefined) {
			let matched;
			try {
				matched = matchesSourceTest(currentLoaderObject.sourceTest, args[0]);
			} catch (err) {
				// This can run inside a finished loader's callback, which only logs a throw,
				// and a falsy error would read as success.
				if (err instanceof Error) return callback(err);
				let thrown;
				try {
					// `String` converts a symbol, which a template literal would throw on.
					thrown = String(err);
				} catch (_err) {
					thrown = typeof err;
				}
				return callback(new Error(`sourceTest threw ${thrown}`));
			}
			if (!matched) {
				currentLoaderObject.normalExecuted = true;
				loaderContext.loaderIndex--;
				continue;
			}
		}

		const fn = currentLoaderObject.normal;
		currentLoaderObject.normalExecuted = true;

		if (!fn) {
			loaderContext.loaderIndex--;
			continue;
		}

		convertArgs(args, currentLoaderObject.raw, fromLoader);

		return runSyncOrAsync(fn, loaderContext, args, (err, ...nextArgs) => {
			if (err) return callback(err);
			iterateNormalLoaders(options, loaderContext, nextArgs, callback, true);
		});
	}

	return callback(null, args);
}

/**
 * @template OptionsType
 * @param {ProcessOptions<OptionsType>} options process options
 * @param {LoaderContext<OptionsType>} loaderContext the loader context
 * @param {(err: Error | null, args?: LoaderResultArgs) => void} callback callback
 * @returns {void}
 */
function processResource(options, loaderContext, callback) {
	// set loader index to last loader
	loaderContext.loaderIndex = loaderContext.loaders.length - 1;

	const { resourcePath } = loaderContext;

	if (!resourcePath) {
		return iterateNormalLoaders(options, loaderContext, [null], callback);
	}

	options.processResource(loaderContext, resourcePath, (err, ...args) => {
		if (err) return callback(err);

		options.resourceBuffer = args[0];

		iterateNormalLoaders(
			options,
			loaderContext,
			/** @type {LoaderResultArgs} */ (args),
			callback
		);
	});
}

/**
 * @template OptionsType
 * @param {ProcessOptions<OptionsType>} options process options
 * @param {LoaderContext<OptionsType>} loaderContext the loader context
 * @param {(err: Error | null, args?: LoaderResultArgs) => void} callback callback
 * @returns {void}
 */
function iteratePitchingLoaders(options, loaderContext, callback) {
	// Iterative walk over already-pitched loaders without recursion.
	while (loaderContext.loaderIndex < loaderContext.loaders.length) {
		const currentLoaderObject =
			loaderContext.loaders[loaderContext.loaderIndex];

		if (currentLoaderObject.pitchExecuted) {
			loaderContext.loaderIndex++;
			continue;
		}

		return loadLoader(currentLoaderObject, (err) => {
			if (err) {
				loaderContext.cacheable(false);
				return callback(err);
			}
			const fn = currentLoaderObject.pitch;
			currentLoaderObject.pitchExecuted = true;
			if (!fn) return iteratePitchingLoaders(options, loaderContext, callback);

			runSyncOrAsync(
				fn,
				loaderContext,
				[
					loaderContext.remainingRequest,
					loaderContext.previousRequest,
					(currentLoaderObject.data = {})
				],
				(pitchErr, ...args) => {
					if (pitchErr) return callback(pitchErr);
					// Continue pitching unless the pitch yielded a value (checked by
					// value, not arity, to support sync and async usage).
					let hasArg = false;
					for (let i = 0; i < args.length; i++) {
						if (args[i] !== undefined) {
							hasArg = true;
							break;
						}
					}
					if (hasArg) {
						loaderContext.loaderIndex--;
						iterateNormalLoaders(options, loaderContext, args, callback, true);
					} else {
						iteratePitchingLoaders(options, loaderContext, callback);
					}
				}
			);
		});
	}

	// Reached the end: move on to processing the resource itself.
	return processResource(options, loaderContext, callback);
}

/**
 * Join loader requests into a single `!`-separated string for a range of indices.
 * @template OptionsType
 * @param {LoaderObject<OptionsType>[]} loaders loader objects
 * @param {number} start inclusive start index
 * @param {number} end exclusive end index
 * @param {string} resource resource string
 * @returns {string} joined request
 */
function joinRequests(loaders, start, end, resource) {
	let result = "";
	for (let i = start; i < end; i++) {
		result += `${loaders[i].request}!`;
	}
	return result + resource;
}

module.exports.LOADER_STATE = LOADER_STATE;
module.exports.LOADER_TIMING = LOADER_TIMING;
module.exports.LoaderObject = LoaderObject;

module.exports.createLoaderContext = createLoaderContext;

/**
 * @param {string} resource resource
 * @returns {string} the context (directory) of the resource
 */
module.exports.getContext = function getContext(resource) {
	return dirname(parseResource(resource).path);
};
module.exports.getLoaderState = getState;

/**
 * @typedef {object} LoaderState
 * @property {boolean} cacheable whether the request is cacheable
 * @property {string[]} notCacheableReasons reasons why the request is not cacheable (e.g. paths of loaders that marked it)
 * @property {string[]} fileDependencies collected file dependencies
 * @property {string[]} contextDependencies collected context dependencies
 * @property {string[]} missingDependencies collected missing dependencies
 */

/**
 * @template OptionsType
 * @param {LoaderContext<OptionsType> | import("../module/NormalModule").AnyLoaderContext} loaderContext loader context
 * @returns {LoaderState} the hidden mutable state carried under `LOADER_STATE`
 */
function getState(loaderContext) {
	return /** @type {LoaderContext<OptionsType> & { [LOADER_STATE]: LoaderState }} */ (
		loaderContext
	)[LOADER_STATE];
}

/**
 * Phase 1 of loader-context construction (the single place the context shape is
 * defined): augments `base` in place with fresh result state and the dependency
 * methods. Phase 2 lives in `runLoaders`, which sets the resource-derived fields
 * and the `request` accessors once host hooks have populated the context, then
 * freezes it - the accessors are added last so V8 keeps the context in
 * fast-properties mode. Returned unfrozen.
 * @template T
 * @template OptionsType
 * @param {T=} base object to augment (the caller's context), if any
 * @returns {LoaderContext<OptionsType>} the loader context
 */
function createLoaderContext(base) {
	/** @type {LoaderState} */
	const state = {
		cacheable: true,
		notCacheableReasons: [],
		fileDependencies: [],
		contextDependencies: [],
		missingDependencies: []
	};

	const loaderContext = /** @type {LoaderContext<OptionsType>} */ (base || {});
	// resource-derived fields and loaders are set by runLoaders (after hooks)
	loaderContext.context = null;
	loaderContext.loaderIndex = 0;
	loaderContext.loaders = [];
	loaderContext.resourcePath = "";
	loaderContext.resourceQuery = "";
	loaderContext.resourceFragment = "";
	loaderContext.async = null;
	loaderContext.callback = null;
	// closures over `state` (not `this`-based): loaders pass these as detached
	// callbacks, e.g. `deps.forEach(this.addDependency)`, so they must not rely on
	// the receiver
	loaderContext.cacheable = (flag) => {
		if (flag === false) {
			state.cacheable = false;
			// attribute the flag to the running loader; absent when the host marks
			// the request outside the loader run (e.g. in a beforeLoaders hook)
			const currentLoader = loaderContext.loaders[loaderContext.loaderIndex];
			if (
				currentLoader &&
				!state.notCacheableReasons.includes(currentLoader.path)
			) {
				state.notCacheableReasons.push(currentLoader.path);
			}
		}
	};
	loaderContext.dependency = loaderContext.addDependency = (file) => {
		state.fileDependencies.push(file);
	};
	loaderContext.addContextDependency = (context) => {
		state.contextDependencies.push(context);
	};
	loaderContext.addMissingDependency = (missing) => {
		state.missingDependencies.push(missing);
	};
	loaderContext.getDependencies = () => [...state.fileDependencies];
	loaderContext.getContextDependencies = () => [...state.contextDependencies];
	loaderContext.getMissingDependencies = () => [...state.missingDependencies];
	loaderContext.clearDependencies = () => {
		state.fileDependencies.length = 0;
		state.contextDependencies.length = 0;
		state.missingDependencies.length = 0;
		state.cacheable = true;
		state.notCacheableReasons.length = 0;
	};
	Object.defineProperty(loaderContext, LOADER_STATE, { value: state });
	return loaderContext;
}

/**
 * Marks the request as not cacheable with the given reasons instead of
 * attributing the currently running loader (used by the host when the cause
 * lives outside the loader, e.g. in a child compilation of `importModule`).
 * @template OptionsType
 * @param {LoaderRunnerLoaderContext<OptionsType>} loaderContext loader context
 * @param {string[]} reasons reasons why the request is not cacheable
 * @returns {void}
 */
module.exports.markNotCacheable = (loaderContext, reasons) => {
	const state = getState(
		/** @type {LoaderContext<OptionsType>} */ (loaderContext)
	);
	state.cacheable = false;
	for (const reason of reasons) {
		if (!state.notCacheableReasons.includes(reason)) {
			state.notCacheableReasons.push(reason);
		}
	}
};

/**
 * The `request`-family accessors. Enumerable because loaders serialize the
 * context; shared (no per-context closures) and `this`-based. Added last, via
 * `Object.defineProperties`, to keep the context in fast-properties mode. Shared
 * (same descriptors), so re-defining them on a reused context is a harmless no-op.
 * Shared by every context, they know of its options only what all have in common.
 * @type {PropertyDescriptorMap & ThisType<LoaderContext<IdentifiedOptions>>}
 */
const ACCESSORS = {
	resource: {
		enumerable: true,
		get() {
			return (
				escapeRequestElement(this.resourcePath, this.resourceQuery) +
				this.resourceFragment
			);
		},
		/**
		 * @param {string} value resource with query and fragment
		 */
		set(value) {
			const splitted = value && parseResource(value);
			this.resourcePath = splitted ? splitted.path : "";
			this.resourceQuery = splitted ? splitted.query : "";
			this.resourceFragment = splitted ? splitted.fragment : "";
		}
	},
	request: {
		enumerable: true,
		get() {
			return joinRequests(
				this.loaders,
				0,
				this.loaders.length,
				this.resource || ""
			);
		}
	},
	remainingRequest: {
		enumerable: true,
		get() {
			return joinRequests(
				this.loaders,
				this.loaderIndex + 1,
				this.loaders.length,
				this.resource
			);
		}
	},
	currentRequest: {
		enumerable: true,
		get() {
			return joinRequests(
				this.loaders,
				this.loaderIndex,
				this.loaders.length,
				this.resource
			);
		}
	},
	previousRequest: {
		enumerable: true,
		get() {
			const { loaders } = this;
			const end = this.loaderIndex;
			if (end === 0) return "";
			let result = loaders[0].request;
			for (let i = 1; i < end; i++) {
				result += `!${loaders[i].request}`;
			}
			return result;
		}
	},
	query: {
		enumerable: true,
		get() {
			const entry = this.loaders[this.loaderIndex];
			return entry.options && typeof entry.options === "object"
				? entry.options
				: entry.query;
		}
	},
	data: {
		enumerable: true,
		get() {
			return this.loaders[this.loaderIndex].data;
		}
	}
};

/**
 * @template OptionsType
 * @template [C=LoaderContext<OptionsType>]
 * @param {RunLoaderOptions<C, OptionsType>} options run options
 * @param {(err: Error | null, result: RunLoaderResult) => void} callback callback
 * @returns {void}
 */
module.exports.runLoaders = function runLoaders(options, callback) {
	// WHY: reuse a context `createLoaderContext` already prepared, from
	// NormalModule say, else augment the caller-provided context, or a fresh
	// object, in place. State is intentionally preserved across the handoff, so a
	// host hook such as `beforeLoaders` can pre-add dependencies or mark the
	// request non-cacheable before the run; a caller re-running on the same context
	// should `clearDependencies()` first, to avoid accumulating stale ones.
	const provided =
		/** @type {{ [LOADER_STATE]?: LoaderState } | undefined} */
		(options.context);
	/** @type {LoaderContext<OptionsType>} */
	const loaderContext =
		provided && provided[LOADER_STATE]
			? /** @type {LoaderContext<OptionsType>} */ (provided)
			: createLoaderContext(provided);
	const state = getState(loaderContext);

	// (re)set iteration + resource fields and map loaders now, after host hooks
	// (e.g. NormalModule's loader/beforeLoaders) have run and may have changed them
	loaderContext.loaderIndex = 0;
	const resource = options.resource || "";
	const splittedResource = resource && parseResource(resource);
	loaderContext.resourcePath = splittedResource ? splittedResource.path : "";
	loaderContext.resourceQuery = splittedResource ? splittedResource.query : "";
	loaderContext.resourceFragment = splittedResource
		? splittedResource.fragment
		: "";
	loaderContext.context =
		options.resourceContext ||
		(loaderContext.resourcePath ? dirname(loaderContext.resourcePath) : null);
	loaderContext.loaders = (options.loaders || []).map(
		(loader) => new LoaderObject(loader)
	);

	const processResourceFn =
		/** @type {ProcessResource<LoaderContext<OptionsType>> | undefined} */
		(options.processResource) ||
		/** @type {(readResource: NonNullable<RunLoaderOptions<C, OptionsType>["readResource"]>, context: LoaderContext<OptionsType>, res: string, cb: (err: Error | null, result?: Buffer) => void) => void} */
		(
			(readResource, context, res, cb) => {
				context.addDependency(res);
				readResource(res, cb);
			}
		).bind(null, options.readResource || readFile);

	// add accessors last (keeps fast properties) and freeze, now that callers
	// (e.g. NormalModule's beforeLoaders) have populated the context
	Object.defineProperties(loaderContext, ACCESSORS);
	Object.preventExtensions(loaderContext);

	/** @type {ProcessOptions<OptionsType>} */
	const processOptions = {
		resourceBuffer: null,
		processResource: processResourceFn
	};
	iteratePitchingLoaders(processOptions, loaderContext, (err, result) => {
		if (err) {
			return callback(err, {
				cacheable: state.cacheable,
				notCacheableReasons: state.notCacheableReasons,
				fileDependencies: state.fileDependencies,
				contextDependencies: state.contextDependencies,
				missingDependencies: state.missingDependencies
			});
		}
		callback(null, {
			result,
			resourceBuffer: processOptions.resourceBuffer,
			cacheable: state.cacheable,
			notCacheableReasons: state.notCacheableReasons,
			fileDependencies: state.fileDependencies,
			contextDependencies: state.contextDependencies,
			missingDependencies: state.missingDependencies
		});
	});
};
