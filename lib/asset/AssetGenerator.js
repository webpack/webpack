/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Sergey Melyukov @smelukov
*/

"use strict";

const { RawSource } = require("webpack-sources");
const isDependencyKind = require("../graph/isDependencyKind");
const Generator = require("../module/Generator");
const {
	ASSET_AND_ASSET_URL_TYPES,
	ASSET_AND_JAVASCRIPT_AND_ASSET_URL_TYPES,
	ASSET_AND_JAVASCRIPT_TYPES,
	ASSET_TYPES,
	ASSET_URL_TYPE,
	ASSET_URL_TYPES,
	JAVASCRIPT_AND_ASSET_URL_TYPES,
	JAVASCRIPT_TYPE,
	JAVASCRIPT_TYPES,
	NO_TYPES
} = require("../module/ModuleSourceTypeConstants");
const { ASSET_MODULE_TYPE } = require("../module/ModuleTypeConstants");
const ConcatenationScope = require("../optimize/ConcatenationScope");
const RuntimeGlobals = require("../runtime/RuntimeGlobals");
const { toTemplateSourceFileName } = require("../template/TemplatedPathPlugin");
const { getScheme } = require("../util/URLAbsoluteSpecifier");
const createHash = require("../util/createHash");
const {
	encodeDataURIPayload,
	languageOfMediaType,
	percentDecode
} = require("../util/dataURL");
const {
	makePathsRelative,
	parseResource,
	toFileUrl,
	toJsStringLiteral
} = require("../util/identifier");
const memoize = require("../util/memoize");
const nonNumericOnlyHash = require("../util/nonNumericOnlyHash");
const { path } = require("../util/path");
const {
	PUBLIC_PATH_AUTO,
	PUBLIC_PATH_FULL_HASH,
	escapeMarkers,
	escapeReservedNames
} = require("../util/publicPathPlaceholder");
const { updateHashFromSource } = require("../util/source");

const getMimeTypes = memoize(() => require("../util/mimeTypes"));

/** @import { AssetNormalModule } from "./AssetModule.js" */
/** @import { Source } from "webpack-sources" */
/**
 * @import {
 * 	AssetGeneratorDataUrlOptions,
 * 	AssetGeneratorOptions,
 * 	AssetModuleFilename,
 * 	AssetModuleOutputPath,
 * 	AssetResourceGeneratorOptions,
 * 	RawPublicPath
 * } from "../../declarations/WebpackOptions.js"
 */
/** @import ChunkGraph from "../graph/ChunkGraph.js" */
/** @import Compilation, { AssetInfo } from "../Compilation.js" */
/** @import { GenerateContext, UpdateHashContext } from "../module/Generator.js" */
/**
 * @import Module, {
 * 	Built,
 * 	ConcatenationBailoutReasonContext,
 * 	SourceType,
 * 	SourceTypes
 * } from "../module/Module.js"
 */
/** @import ModuleGraph from "../graph/ModuleGraph.js" */
/** @import RuntimeTemplate from "../template/RuntimeTemplate.js" */
/** @import Hash from "../util/Hash.js" */
/** @import { RuntimeSpec } from "../util/runtime.js" */

/** @typedef {(source: string | Buffer, context: { filename: string, module: Module }) => string} DataUrlFunction */

/**
 * Merges maybe arrays.
 * @template T
 * @template U
 * @param {null | string | T[] | Set<T> | undefined} a a
 * @param {null | string | U[] | Set<U> | undefined} b b
 * @returns {T[] & U[]} array
 */
const mergeMaybeArrays = (a, b) => {
	/** @type {Set<T | U | null | undefined | string | Set<T> | Set<U>>} */
	const set = new Set();
	if (Array.isArray(a)) for (const item of a) set.add(item);
	else set.add(a);
	if (Array.isArray(b)) for (const item of b) set.add(item);
	else set.add(b);
	return /** @type {T[] & U[]} */ ([.../** @type {Set<T | U>} */ (set)]);
};

/**
 * Merges the provided values into a single result.
 * @param {AssetInfo} a a
 * @param {AssetInfo} b b
 * @returns {AssetInfo} object
 */
const mergeAssetInfo = (a, b) => {
	/** @type {AssetInfo} */
	const result = { ...a, ...b };
	for (const key of Object.keys(a)) {
		if (key in b) {
			if (a[key] === b[key]) continue;
			switch (key) {
				case "fullhash":
				case "chunkhash":
				case "modulehash":
				case "contenthash":
				case "filenameBase64Hashes":
					result[key] = mergeMaybeArrays(a[key], b[key]);
					break;
				case "immutable":
				case "development":
				case "hotModuleReplacement":
				case "javascriptModule":
					result[key] = a[key] || b[key];
					break;
				case "related":
					result[key] = mergeRelatedInfo(
						/** @type {NonNullable<AssetInfo["related"]>} */
						(a[key]),
						/** @type {NonNullable<AssetInfo["related"]>} */
						(b[key])
					);
					break;
				default:
					throw new Error(`Can't handle conflicting asset info for ${key}`);
			}
		}
	}
	return result;
};

/**
 * Merges related info.
 * @param {NonNullable<AssetInfo["related"]>} a a
 * @param {NonNullable<AssetInfo["related"]>} b b
 * @returns {NonNullable<AssetInfo["related"]>} object
 */
const mergeRelatedInfo = (a, b) => {
	const result = { ...a, ...b };
	for (const key of Object.keys(a)) {
		if (key in b) {
			if (a[key] === b[key]) continue;
			result[key] = mergeMaybeArrays(a[key], b[key]);
		}
	}
	return result;
};

/**
 * Encodes the provided encoding.
 * @param {"base64" | false} encoding encoding
 * @param {Source} source source
 * @returns {string} encoded data
 */
const encodeDataUri = (encoding, source) => {
	/** @type {string | undefined} */
	let encodedContent;

	switch (encoding) {
		case "base64": {
			encodedContent = source.buffer().toString("base64");
			break;
		}
		case false: {
			// Latin-1 maps each byte to one character, including invalid UTF-8 bytes.
			encodedContent = source
				.buffer()
				.toString("latin1")
				.replace(/[^A-Za-z0-9._~-]/g, (character) => {
					// Keep the historical lowercase escape for an asterisk.
					if (character === "*") return "%2a";
					const byte = character.charCodeAt(0);
					const hex = "0123456789ABCDEF";
					return `%${hex[byte >> 4]}${hex[byte & 15]}`;
				});
			break;
		}
		default:
			throw new Error(`Unsupported encoding '${encoding}'`);
	}

	return encodedContent;
};

/**
 * Decodes data uri content.
 * @param {"base64" | false} encoding encoding
 * @param {string} content content
 * @returns {Buffer} decoded content
 */
const decodeDataUriContent = (encoding, content) => {
	const isBase64 = encoding === "base64";

	if (isBase64) {
		return Buffer.from(content, "base64");
	}

	return percentDecode(content);
};

const DEFAULT_ENCODING = "base64";

/**
 * Checks that data URL readers accept a payload as written. `Buffer` also
 * decodes the URL-safe alphabet and stray padding, which they reject.
 * @param {string} payload base64 payload
 * @returns {boolean} true when it is standard base64, its padding optional
 */
const isStandardBase64 = (payload) => {
	let characters = 0;
	let padding = 0;
	for (let i = 0; i < payload.length; i++) {
		const code = payload.charCodeAt(i);
		// Readers drop ASCII whitespace before decoding, as the Fetch standard does
		if (
			code === 32 ||
			code === 9 ||
			code === 10 ||
			code === 12 ||
			code === 13
		) {
			continue;
		}
		if (code === 61) {
			if (++padding > 2) return false;
		} else if (
			padding === 0 &&
			((code >= 65 && code <= 90) ||
				(code >= 97 && code <= 122) ||
				(code >= 48 && code <= 57) ||
				code === 43 ||
				code === 47)
		) {
			characters++;
		} else {
			return false;
		}
	}
	if (padding > 0 && (characters + padding) % 4 !== 0) return false;
	return characters % 4 !== 1;
};

/**
 * The module type the JSDoc inherited from `Generator` names.
 * @typedef {AssetNormalModule} TModule
 */

/**
 * @extends {Generator<TModule>}
 */
class AssetGenerator extends Generator {
	/**
	 * Creates an instance of AssetGenerator.
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @param {AssetGeneratorOptions["dataUrl"]=} dataUrlOptions the options for the data url
	 * @param {AssetModuleFilename=} filename override for output.assetModuleFilename
	 * @param {RawPublicPath=} publicPath override for output.assetModulePublicPath
	 * @param {AssetModuleOutputPath=} outputPath the output path for the emitted file which is not included in the runtime import
	 * @param {boolean=} emit generate output asset
	 * @param {Compilation=} compilation the compilation (`getTypes` has no generate context, so the analyzable-output decision reads `output.module`/`output.publicPath` from here)
	 * @param {boolean=} binary whether the asset is binary; `false` keeps it a string, with the source map a loader gives
	 */
	constructor(
		moduleGraph,
		dataUrlOptions,
		filename,
		publicPath,
		outputPath,
		emit,
		compilation,
		binary
	) {
		super();
		/** @type {AssetGeneratorOptions["dataUrl"] | undefined} */
		this.dataUrlOptions = dataUrlOptions;
		/** @type {AssetModuleFilename | undefined} */
		this.filename = filename;
		/** @type {RawPublicPath | undefined} */
		this.publicPath = publicPath;
		/** @type {AssetModuleOutputPath | undefined} */
		this.outputPath = outputPath;
		/** @type {boolean | undefined} */
		this.emit = emit;
		/** @type {boolean | undefined} */
		this.binary = binary;
		/** @type {Compilation | undefined} */
		this._compilation = compilation;
		/** @type {ModuleGraph} */
		this._moduleGraph = moduleGraph;
	}

	/**
	 * Gets source file name.
	 * @param {TModule} module module
	 * @param {RuntimeTemplate} runtimeTemplate runtime template
	 * @returns {string} source file name
	 */
	static getSourceFileName(module, runtimeTemplate) {
		return makePathsRelative(
			runtimeTemplate.compilation.compiler.context,
			AssetGenerator.getAssetResource(module),
			runtimeTemplate.compilation.compiler.root
		).replace(/^\.\//, "");
	}

	/**
	 * The resource this asset is named after, which something that re-encoded it
	 * may have changed. Its emitted name and inlined media type both read this.
	 * @param {TModule} module module
	 * @returns {string} the resource
	 */
	static getAssetResource(module) {
		const buildInfo = module.buildInfo;

		return /** @type {string} */ (
			(buildInfo && buildInfo.assetResource) || module.getResource()
		);
	}

	/**
	 * Gets the source file name as seen by a filename template. With
	 * `experiments.futureDefaults` (the next major release's default) `[path]` and `[file]` of a
	 * module outside of `context` behave like `[containedpath]`/`[containedfile]`,
	 * so they can't emit the asset outside of `output.path`.
	 * @param {TModule} module module
	 * @param {RuntimeTemplate} runtimeTemplate runtime template
	 * @returns {string} source file name for the filename template
	 */
	static getTemplateSourceFileName(module, runtimeTemplate) {
		return toTemplateSourceFileName(
			AssetGenerator.getSourceFileName(module, runtimeTemplate),
			runtimeTemplate.compilation
		);
	}

	/**
	 * Gets full content hash.
	 * @param {TModule} module module
	 * @param {RuntimeTemplate} runtimeTemplate runtime template
	 * @returns {[string, string]} return full hash and non-numeric full hash
	 */
	static getFullContentHash(module, runtimeTemplate) {
		const hash = createHash(
			runtimeTemplate.compilation.options.output.hashFunction
		);

		if (runtimeTemplate.compilation.options.output.hashSalt) {
			hash.update(runtimeTemplate.compilation.options.output.hashSalt);
		}

		const source = module.originalSource();

		if (source) {
			updateHashFromSource(hash, source);
		}

		if (module.error) {
			hash.update(module.error.toString());
		}

		const fullContentHash = hash.digest(
			runtimeTemplate.compilation.options.output.hashDigest
		);

		const contentHash = nonNumericOnlyHash(
			fullContentHash,
			runtimeTemplate.compilation.options.output.hashDigestLength
		);

		return [fullContentHash, contentHash];
	}

	/**
	 * Gets filename with info.
	 * @param {TModule} module module for which the code should be generated
	 * @param {Pick<AssetResourceGeneratorOptions, "filename" | "outputPath">} generatorOptions generator options
	 * @param {{ runtime: RuntimeSpec, runtimeTemplate: RuntimeTemplate, chunkGraph: ChunkGraph }} generateContext context for generate
	 * @param {string} contentHash the content hash
	 * @param {string=} fullContentHash untruncated content hash, so `[contenthash:<digest>]` re-encodes from full entropy
	 * @returns {{ filename: string, originalFilename: string, assetInfo: AssetInfo }} info
	 */
	static getFilenameWithInfo(
		module,
		generatorOptions,
		{ runtime, runtimeTemplate, chunkGraph },
		contentHash,
		fullContentHash
	) {
		const assetModuleFilename =
			generatorOptions.filename ||
			runtimeTemplate.compilation.options.output.assetModuleFilename;

		// Both templates decide where the asset is written, so they see the
		// contained path.
		const templateSourceFilename = AssetGenerator.getTemplateSourceFileName(
			module,
			runtimeTemplate
		);
		let { path: filename, info: assetInfo } =
			runtimeTemplate.compilation.getAssetPathWithInfo(assetModuleFilename, {
				module,
				runtime,
				filename: templateSourceFilename,
				chunkGraph,
				contentHash,
				contentHashFull: fullContentHash
			});

		const originalFilename = filename;

		if (generatorOptions.outputPath) {
			const { path: outputPath, info } =
				runtimeTemplate.compilation.getAssetPathWithInfo(
					generatorOptions.outputPath,
					{
						module,
						runtime,
						filename: templateSourceFilename,
						chunkGraph,
						contentHash,
						contentHashFull: fullContentHash
					}
				);
			filename = path.posix.join(outputPath, filename);
			assetInfo = mergeAssetInfo(assetInfo, info);
		}

		return { originalFilename, filename, assetInfo };
	}

	/**
	 * Gets asset path with info.
	 * @param {TModule} module module for which the code should be generated
	 * @param {Pick<AssetResourceGeneratorOptions, "publicPath">} generatorOptions generator options
	 * @param {GenerateContext} generateContext context for generate
	 * @param {string} filename the filename
	 * @param {AssetInfo} assetInfo the asset info
	 * @param {string} contentHash the content hash
	 * @param {string=} fullContentHash untruncated content hash, so `[contenthash:<digest>]` re-encodes from full entropy
	 * @returns {{ assetPath: string, assetFilePath?: string, assetInfo: AssetInfo }} asset url, its file path export where one applies, and info
	 */
	static getAssetPathWithInfo(
		module,
		generatorOptions,
		{ runtime, runtimeTemplate, type, chunkGraph, runtimeRequirements },
		filename,
		assetInfo,
		contentHash,
		fullContentHash
	) {
		// A public path is a url prefix, it doesn't decide where the asset is
		// written, so `[path]` stays the real path of the source file here.
		const sourceFilename = AssetGenerator.getSourceFileName(
			module,
			runtimeTemplate
		);

		/** @type {undefined | string} */
		let assetPath;
		/** @type {undefined | string} */
		let assetFilePath;
		const urlFilename =
			type === JAVASCRIPT_TYPE || type === ASSET_URL_TYPE
				? toFileUrl(filename)
				: filename;
		let exportsFilePath = false;
		if (urlFilename !== filename && type === JAVASCRIPT_TYPE) {
			const { platform } = runtimeTemplate.compilation.compiler;
			exportsFilePath = platform.node === true && platform.web === false;
		}

		if (generatorOptions.publicPath !== undefined && type === JAVASCRIPT_TYPE) {
			const { path, info } = runtimeTemplate.compilation.getAssetPathWithInfo(
				generatorOptions.publicPath,
				{
					module,
					runtime,
					filename: sourceFilename,
					chunkGraph,
					contentHash,
					contentHashFull: fullContentHash
				}
			);
			if (info.filenameBase64Hashes !== undefined) {
				delete info.filenameBase64Hashes;
			}
			assetInfo = mergeAssetInfo(assetInfo, info);
			assetPath = toJsStringLiteral(path + urlFilename);
			if (exportsFilePath && getScheme(path) === undefined) {
				assetFilePath = toJsStringLiteral(path + filename);
			}
		} else if (
			generatorOptions.publicPath !== undefined &&
			type === ASSET_URL_TYPE
		) {
			const { path, info } = runtimeTemplate.compilation.getAssetPathWithInfo(
				generatorOptions.publicPath,
				{
					module,
					runtime,
					filename: sourceFilename,
					chunkGraph,
					contentHash,
					contentHashFull: fullContentHash
				}
			);
			if (info.filenameBase64Hashes !== undefined) {
				delete info.filenameBase64Hashes;
			}
			assetInfo = mergeAssetInfo(assetInfo, info);
			assetPath = path + escapeMarkers(urlFilename, "%5F");
		} else if (type === JAVASCRIPT_TYPE) {
			// `auto` reads `.p` as this asset's own directory url, which the absolute
			// `href` spells too; a complete url of its own is already the whole string.
			const constant = runtimeTemplate.constantPublicPath(
				chunkGraph,
				module,
				runtime
			);
			const hasScheme =
				constant !== undefined && getScheme(constant) !== undefined;
			const whole =
				hasScheme || (constant !== undefined && constant.startsWith("//"));
			const analyzable =
				(runtimeTemplate.compilation.options.output.publicPath === "auto" ||
					whole) &&
				runtimeTemplate.supportsAnalyzable("url", chunkGraph, module) &&
				!runtimeTemplate.classicWorkerBailout(module, runtime)
					? runtimeTemplate.getAnalyzableAssetUrl(
							module,
							chunkGraph,
							urlFilename,
							runtime
						)
					: null;
			if (analyzable !== null) {
				assetPath = whole
					? analyzable
					: `${runtimeTemplate.importMetaUrl(analyzable)}.href`;
				if (exportsFilePath && whole && !hasScheme) {
					assetFilePath = toJsStringLiteral(constant + filename);
				}
			} else {
				// add __webpack_require__.p
				runtimeRequirements.add(RuntimeGlobals.publicPath);
				assetPath = runtimeTemplate.concatenation(
					{ expr: RuntimeGlobals.publicPath },
					urlFilename
				);
				if (exportsFilePath && !hasScheme) {
					assetFilePath = runtimeTemplate.concatenation(
						{ expr: RuntimeGlobals.publicPath },
						filename
					);
				}
			}
		} else if (type === ASSET_URL_TYPE) {
			const compilation = runtimeTemplate.compilation;
			const path =
				compilation.options.output.publicPath === "auto"
					? PUBLIC_PATH_AUTO
					: compilation.getAssetPath(compilation.options.output.publicPath, {
							hash: compilation.hash || `${PUBLIC_PATH_FULL_HASH}0__`,
							hashWithLength: (length) =>
								compilation.hash
									? compilation.hash.slice(0, length)
									: `${PUBLIC_PATH_FULL_HASH}${length}__`
						});

			// CSS and HTML replace placeholders in the text around this url, so the
			// filename and query from the request must not spell one.
			assetPath = path + escapeMarkers(urlFilename, "%5F");
		}

		return {
			assetPath: /** @type {string} */ (assetPath),
			assetFilePath,
			assetInfo: { sourceFilename, ...assetInfo }
		};
	}

	/**
	 * Returns the reason this module cannot be concatenated, when one exists.
	 * @param {Built<TModule>} module module for which the bailout reason should be determined
	 * @param {ConcatenationBailoutReasonContext} context context
	 * @returns {string | undefined} reason why this module can't be concatenated, undefined when it can be concatenated
	 */
	getConcatenationBailoutReason(module, context) {
		return undefined;
	}

	/**
	 * Returns mime type.
	 * @param {TModule} module module
	 * @returns {string} mime type
	 */
	getMimeType(module) {
		if (typeof this.dataUrlOptions === "function") {
			throw new Error(
				"This method must not be called when dataUrlOptions is a function"
			);
		}

		/** @type {string | undefined} */
		let mimeType =
			/** @type {AssetGeneratorDataUrlOptions} */
			(this.dataUrlOptions).mimetype;
		if (mimeType === undefined) {
			// The resource as it now is, minus the query and fragment a request
			// carries into it.
			const resource = AssetGenerator.getAssetResource(module);
			const ext = path.extname(parseResource(resource).path);
			// `resourceResolveData` describes what was read; once something
			// re-encoded it, only the new extension says what the bytes are.
			if (
				resource === module.getResource() &&
				module.resourceResolveData &&
				module.resourceResolveData.mimetype !== undefined
			) {
				mimeType =
					module.resourceResolveData.mimetype +
					module.resourceResolveData.parameters;
			} else if (ext) {
				mimeType = getMimeTypes().lookup(ext);

				if (typeof mimeType !== "string") {
					throw new Error(
						"DataUrl can't be generated automatically, " +
							`because there is no mimetype for "${ext}" in mimetype database. ` +
							'Either pass a mimetype via "generator.dataUrl.mimetype" or ' +
							'use type: "asset/resource" to create a resource file instead of a DataUrl'
					);
				}
			}
		}

		if (typeof mimeType !== "string") {
			throw new Error(
				"DataUrl can't be generated automatically. " +
					'Either pass a mimetype via "generator.dataUrl.mimetype" or ' +
					'use type: "asset/resource" to create a resource file instead of a DataUrl'
			);
		}

		return mimeType;
	}

	/**
	 * Offer the payload to `renderEmbeddedSource` before it is encoded, so the
	 * encoding covers what came back. Declines what names no language, and a
	 * `dataUrl` function, which is handed the source itself.
	 * @param {TModule} module the module holding the payload
	 * @param {GenerateContext["runtimeTemplate"]} runtimeTemplate runtime template
	 * @returns {Source | undefined} the rendered payload, when one came back
	 */
	_renderEmbedded(module, runtimeTemplate) {
		if (!runtimeTemplate || typeof this.dataUrlOptions === "function") {
			return undefined;
		}
		// Untapped, nothing can change: no mime lookup and no copy of the payload.
		const { compilation } = runtimeTemplate;
		if (compilation.hooks.renderEmbeddedSource.taps.length === 0) {
			return undefined;
		}
		const type = languageOfMediaType(this.getMimeType(module));
		if (type === undefined) return undefined;
		// An asset's source holds bytes; the hook is offered text, and the language
		// above is only ever one written as text.
		const content = /** @type {Source} */ (module.originalSource()).source();
		const text =
			typeof content === "string" ? content : content.toString("utf8");
		// Bytes that are not UTF-8 would not survive the trip through text
		if (typeof content !== "string" && !Buffer.from(text).equals(content)) {
			return undefined;
		}
		return compilation._resolveEmbeddedSource(new RawSource(text), {
			type,
			hostType: JAVASCRIPT_TYPE,
			module
		});
	}

	/**
	 * Generates data uri.
	 * @param {TModule} module module for which the code should be generated
	 * @param {Source=} renderedSource the payload to encode, when a hook rendered it
	 * @returns {string} DataURI
	 */
	generateDataUri(module, renderedSource) {
		const source =
			renderedSource || /** @type {Source} */ (module.originalSource());

		/** @type {string} */
		let encodedSource;

		if (typeof this.dataUrlOptions === "function") {
			encodedSource = this.dataUrlOptions.call(null, source.source(), {
				filename: /** @type {string} */ (module.getResource()),
				module
			});
		} else {
			let encoding =
				/** @type {AssetGeneratorDataUrlOptions} */
				(this.dataUrlOptions).encoding;
			if (
				encoding === undefined &&
				module.resourceResolveData &&
				module.resourceResolveData.encoding !== undefined
			) {
				encoding = module.resourceResolveData.encoding;
			}
			if (encoding === undefined) {
				encoding = DEFAULT_ENCODING;
			}
			const mimeType = this.getMimeType(module);

			/** @type {string} */
			let encodedContent;

			if (
				module.resourceResolveData &&
				module.resourceResolveData.encoding === encoding &&
				(encoding !== "base64" ||
					isStandardBase64(
						/** @type {string} */ (module.resourceResolveData.encodedContent)
					)) &&
				decodeDataUriContent(
					module.resourceResolveData.encoding,
					/** @type {string} */ (module.resourceResolveData.encodedContent)
				).equals(source.buffer())
			) {
				encodedContent =
					/** @type {string} */
					(module.resourceResolveData.encodedContent);
			} else if (
				renderedSource !== undefined &&
				encoding === false &&
				module.resourceResolveData &&
				module.resourceResolveData.encoding === false
			) {
				// A rendered payload of a `data:` URI written as text is written back
				// as text: percent-encoding all of it outgrows what minifying saved.
				encodedContent = encodeDataURIPayload(
					/** @type {string} */ (source.source())
				);
			} else {
				encodedContent = encodeDataUri(encoding, source);
			}

			// A `data:` URI's own fragment is read as part of its payload.
			const fragment =
				module.resourceResolveData &&
				module.resourceResolveData.encodedContent !== undefined
					? ""
					: parseResource(AssetGenerator.getAssetResource(module)).fragment;

			encodedSource = `data:${mimeType}${
				encoding ? `;${encoding}` : ""
			},${encodedContent}${fragment}`;
		}

		return encodedSource;
	}

	/**
	 * Whether the code generated for a source type can map back to the module's source.
	 * @param {TModule} module the module
	 * @param {SourceType} type source type
	 * @returns {boolean} false when a source map from a loader has nothing to apply to
	 */
	canMapSource(module, type) {
		return type === ASSET_MODULE_TYPE && !module.binary;
	}

	/**
	 * Generates generated code for this runtime module.
	 * @param {Built<TModule>} module module for which the code should be generated
	 * @param {GenerateContext} generateContext context for generate
	 * @returns {Source | null} generated code
	 */
	generate(module, generateContext) {
		const {
			type,
			getData,
			runtimeTemplate,
			runtimeRequirements,
			concatenationScope
		} = generateContext;

		/** @type {string} */
		let content;

		const needContent = type === JAVASCRIPT_TYPE || type === ASSET_URL_TYPE;
		const data = getData ? getData() : undefined;
		const { buildInfo } = module;

		if (buildInfo.dataUrl && needContent) {
			// WHY: CSS and HTML serializers offer the payload in the `url()` or
			// attribute it lands in, but the `asset-url` value is also what an
			// analyzable `new URL` copies into JavaScript, which nothing re-reads.
			const encodedSource = this.generateDataUri(
				module,
				this._renderEmbedded(module, runtimeTemplate)
			);
			content =
				type === JAVASCRIPT_TYPE
					? escapeReservedNames(toJsStringLiteral(encodedSource), "\\u0040")
					: escapeMarkers(encodedSource, "%5F");

			if (data) {
				data.set("url", { ...data.get("url"), [type]: content });
			}
		} else {
			const [fullContentHash, contentHash] = AssetGenerator.getFullContentHash(
				module,
				runtimeTemplate
			);

			if (data) {
				data.set("fullContentHash", fullContentHash);
				data.set("contentHash", contentHash);
			}

			buildInfo.fullContentHash = fullContentHash;

			const { originalFilename, filename, assetInfo } =
				AssetGenerator.getFilenameWithInfo(
					module,
					{ filename: this.filename, outputPath: this.outputPath },
					generateContext,
					contentHash,
					fullContentHash
				);

			if (data) {
				data.set("filename", filename);
			}

			let {
				assetPath,
				assetFilePath,
				assetInfo: newAssetInfo
			} = AssetGenerator.getAssetPathWithInfo(
				module,
				{ publicPath: this.publicPath },
				generateContext,
				originalFilename,
				assetInfo,
				contentHash,
				fullContentHash
			);

			if (data && (type === JAVASCRIPT_TYPE || type === ASSET_URL_TYPE)) {
				data.set("url", { ...data.get("url"), [type]: assetPath });
			}

			// `URLDependency` can't tell this url from one `output.publicPath` makes
			if (data && this.publicPath !== undefined) {
				data.set("rulePublicPath", true);
			}

			if (data) {
				const oldAssetInfo = data.get("assetInfo");

				if (oldAssetInfo) {
					newAssetInfo = mergeAssetInfo(oldAssetInfo, newAssetInfo);
				}
			}

			if (data) {
				data.set("assetInfo", newAssetInfo);
			}

			// Due to code generation caching module.buildInfo.XXX can't used to store such information
			// It need to be stored in the code generation results instead, where it's cached too
			// TODO in the next major release: remove the back-compat writes to module.buildInfo
			buildInfo.filename = filename;

			buildInfo.assetInfo = newAssetInfo;

			content = assetFilePath === undefined ? assetPath : assetFilePath;
		}

		if (type === JAVASCRIPT_TYPE) {
			if (concatenationScope) {
				concatenationScope.registerNamespaceExport(
					ConcatenationScope.NAMESPACE_OBJECT_EXPORT
				);

				return new RawSource(
					`${runtimeTemplate.renderConst()} ${
						ConcatenationScope.NAMESPACE_OBJECT_EXPORT
					} = ${content};`
				);
			}

			runtimeRequirements.add(RuntimeGlobals.module);

			return new RawSource(`${module.moduleArgument}.exports = ${content};`);
		} else if (type === ASSET_URL_TYPE) {
			return null;
		}

		return /** @type {Source} */ (module.originalSource());
	}

	/**
	 * Generates fallback output for the provided error condition.
	 * @param {Error} error the error
	 * @param {Built<TModule>} module module for which the code should be generated
	 * @param {GenerateContext} generateContext context for generate
	 * @returns {Source | null} generated code
	 */
	generateError(error, module, generateContext) {
		switch (generateContext.type) {
			case "asset": {
				// The file is named for the type the request asked for, which the
				// error text is not, so it is emitted empty; the error is reported.
				return new RawSource("");
			}
			case JAVASCRIPT_TYPE: {
				return new RawSource(
					Generator.throwBuildErrorCode(
						error,
						undefined,
						generateContext.runtimeTemplate.requestShortener
					)
				);
			}
			default:
				return null;
		}
	}

	/**
	 * Returns whether the effective publicPath yields a chunk-independent absolute
	 * url (scheme-relative, protocol-absolute, or root-absolute) with no hash tokens.
	 * Only then is a `new URL` literal correct for every chunk the asset is shared by,
	 * so the `module.exports` wrapper can be dropped in favor of the `asset-url` type.
	 * @returns {boolean} true when the publicPath is a token-free absolute string
	 */
	_hasAbsolutePublicPath() {
		const publicPath =
			this.publicPath !== undefined
				? this.publicPath
				: this._compilation && this._compilation.options.output.publicPath;
		return (
			typeof publicPath === "string" &&
			!publicPath.includes("[") &&
			(publicPath.startsWith("/") ||
				/^[a-z][a-z\d+\-.]*:\/\//i.test(publicPath))
		);
	}

	/**
	 * Returns the source types available for this module.
	 * @param {TModule} module fresh module
	 * @returns {SourceTypes} available types (do not mutate)
	 */
	getTypes(module) {
		const connections = this._moduleGraph.getIncomingConnections(module);

		// One that emits nothing has no name to build a literal from, so expose its url.
		const emits =
			!(module.buildInfo && module.buildInfo.dataUrl) && this.emit !== false;

		// WHY: only analyzable ESM output can drop a bare `new URL()` to an asset
		// url; without it every JS consumer needs the wrapper, so the per-connection
		// dependency probe is skipped entirely and the cheap path stands. This must
		// match the condition `URLDependency` emits the literal under, or the wrapper
		// is dropped while the call site still requires the module - except where the
		// fallback spells the name itself (`.p + <file>`), which needs no wrapper to
		// read it out of. Build-time execution emulates the wrapper instead
		// (`AssetModulesPlugin`).
		const isModule = Boolean(
			this._compilation &&
			this._compilation.runtimeTemplate.supportsAnalyzable(
				emits ? "url-inline" : "url"
			)
		);

		// Collapse the incoming origin types into flags instead of a Set of prefixes:
		// on assets shared by many modules this loop runs millions of times, so avoid
		// the per-connection `split("/")` allocation and stop early when the result is fixed.
		let hasOrigin = false;
		// JS origin that needs the `module.exports = ...` wrapper (not a `new URL` ref).
		let hasOtherJs = false;
		// JS origin via `new URL(..., import.meta.url)` - droppable to `asset-url` in ESM.
		let hasUrlJs = false;
		// A manifest embeds a bare URL string (like css/html), so its icons must
		// resolve to `ASSET_URL_TYPE` rather than the JS runtime form.
		let hasUrl = false;
		for (const connection of connections) {
			const originModule = connection.originModule;
			if (!originModule) {
				continue;
			}
			hasOrigin = true;
			// The dependency says how the asset is read, so a reference added later answers
			// for itself; concatenation re-points the origin module, so it cannot.
			const dependency = connection.dependency;
			if (dependency && dependency.referencedSourceType === ASSET_URL_TYPE) {
				hasUrl = true;
			} else if (
				// Only a bare `new URL()` becomes the analyzable literal; a relative ref
				// keeps the runtime form and its wrapper. A prefetch or preload ref needs
				// none: its `<link>` resolves the href at chunk startup.
				isModule &&
				dependency !== null &&
				isDependencyKind(dependency, "url") &&
				!dependency.relative
			) {
				hasUrlJs = true;
			} else {
				hasOtherJs = true;
			}
			// Once a non-URL JS consumer and a url consumer coexist the result is fixed.
			if (hasOtherJs && hasUrl) break;
		}

		// Every javascript consumer names the file itself, so nothing reads the wrapper.
		// An absolute public path settles one url for all of them to share, and a
		// rule's own one is a url the output root can't spell, so it is read as is.
		const jsWrapperUnused = isModule && hasUrlJs && !hasOtherJs;
		const jsAsAssetUrl =
			jsWrapperUnused &&
			(!emits ||
				this.publicPath !== undefined ||
				this._hasAbsolutePublicPath());
		// JS wrapper is needed for non-URL JS consumers, or URL consumers still reading it.
		const wantJs = hasOtherJs || (hasUrlJs && !jsWrapperUnused);
		const wantUrl = hasUrl || jsAsAssetUrl;

		if (!emits) {
			if (hasOrigin) {
				if (wantJs && wantUrl) {
					return JAVASCRIPT_AND_ASSET_URL_TYPES;
				} else if (wantUrl) {
					return ASSET_URL_TYPES;
				}
				return JAVASCRIPT_TYPES;
			}

			return NO_TYPES;
		}

		if (hasOrigin) {
			if (wantJs && wantUrl) {
				return ASSET_AND_JAVASCRIPT_AND_ASSET_URL_TYPES;
			} else if (wantUrl) {
				return ASSET_AND_ASSET_URL_TYPES;
			} else if (jsWrapperUnused) {
				// Every javascript consumer names the file itself, so nothing reads it.
				return ASSET_TYPES;
			}
			return ASSET_AND_JAVASCRIPT_TYPES;
		}

		return ASSET_TYPES;
	}

	/**
	 * @returns {boolean} whether getTypes() depends on the module's incoming connections
	 */
	getTypesDependOnIncomingConnections() {
		return true;
	}

	/**
	 * Returns the estimated size for the requested source type.
	 * @param {TModule} module the module
	 * @param {SourceType=} type source type
	 * @returns {number} estimate size of the module
	 */
	getSize(module, type) {
		switch (type) {
			case ASSET_MODULE_TYPE: {
				const originalSource = module.originalSource();

				if (!originalSource) {
					return 0;
				}

				return originalSource.size();
			}
			default:
				if (module.buildInfo && module.buildInfo.dataUrl) {
					const originalSource = module.originalSource();

					if (!originalSource) {
						return 0;
					}

					// Rough data-url size: 4/3 for the base64 encoding, plus about 34 bytes
					// of header, footer and rounding. Whole, so sums of sizes don't depend on order.
					return Math.round(originalSource.size() * 1.34) + 36;
				}
				// it's only estimated so this number is probably fine
				// Example: m.exports=r.p+"0123456789012345678901.ext"
				return 42;
		}
	}

	/**
	 * Updates the hash with the data contributed by this instance.
	 * @param {Hash} hash hash that will be modified
	 * @param {UpdateHashContext<TModule>} updateHashContext context for updating hash
	 */
	updateHash(hash, updateHashContext) {
		const { module } = updateHashContext;
		const { buildInfo } = /** @type {Built<AssetNormalModule>} */ (module);

		if (buildInfo.dataUrl) {
			hash.update("data-url");
			// What a tap varies on has to reach the key, or a changed option replays.
			const { runtimeTemplate } = updateHashContext;
			if (
				runtimeTemplate &&
				runtimeTemplate.compilation.hooks.renderEmbeddedSource.taps.length > 0
			) {
				runtimeTemplate.compilation.hooks.embeddedSourceHash.call(module, hash);
			}
			// this.dataUrlOptions as function should be pure and only depend on input source and filename
			// therefore it doesn't need to be hashed
			if (typeof this.dataUrlOptions === "function") {
				const ident = /** @type {{ ident?: string }} */ (this.dataUrlOptions)
					.ident;
				if (ident) hash.update(ident);
			} else {
				const dataUrlOptions =
					/** @type {AssetGeneratorDataUrlOptions} */
					(this.dataUrlOptions);
				if (
					dataUrlOptions.encoding !== undefined &&
					dataUrlOptions.encoding !== DEFAULT_ENCODING
				) {
					hash.update(String(dataUrlOptions.encoding));
				}
				if (dataUrlOptions.mimetype) hash.update(dataUrlOptions.mimetype);
				// computed mimetype depends only on module filename which is already part of the hash
			}
		} else {
			hash.update("resource");

			const { module, chunkGraph, runtime } = updateHashContext;
			const runtimeTemplate =
				/** @type {NonNullable<UpdateHashContext["runtimeTemplate"]>} */
				(updateHashContext.runtimeTemplate);

			const pathData = {
				module,
				runtime,
				filename: AssetGenerator.getSourceFileName(module, runtimeTemplate),
				chunkGraph,
				contentHash: runtimeTemplate.contentHashReplacement
			};

			// JSON keeps the public path apart from the filename hashed after it.
			if (typeof this.publicPath === "function") {
				hash.update("path");
				const assetInfo = {};
				hash.update(
					JSON.stringify([this.publicPath(pathData, assetInfo), assetInfo])
				);
			} else if (this.publicPath !== undefined) {
				hash.update("path");
				hash.update(JSON.stringify(this.publicPath));
			} else {
				hash.update("no-path");
			}

			// Generation spells the value this runtime settled `__webpack_public_path__`
			// on, so a result is shared only by runtimes that settled on the same one.
			const settled = runtimeTemplate.settledPublicPath(
				"url",
				chunkGraph,
				module,
				runtime
			);
			if (settled !== undefined) hash.update(`settled${settled}`);

			const assetModuleFilename =
				this.filename ||
				runtimeTemplate.compilation.options.output.assetModuleFilename;
			const templateSourceFilename = AssetGenerator.getTemplateSourceFileName(
				module,
				runtimeTemplate
			);
			// Hash what generation emits: the filename template sees the contained
			// path, unlike the public path above.
			const { path: filename, info } =
				runtimeTemplate.compilation.getAssetPathWithInfo(assetModuleFilename, {
					module,
					runtime,
					filename: templateSourceFilename,
					chunkGraph,
					contentHash: runtimeTemplate.contentHashReplacement
				});
			if (typeof this.outputPath === "function") {
				const [contentHashFull, contentHash] =
					AssetGenerator.getFullContentHash(module, runtimeTemplate);
				const outputAssetInfo = {};
				const outputPath = this.outputPath(
					{
						...pathData,
						filename: templateSourceFilename,
						contentHash,
						contentHashFull
					},
					outputAssetInfo
				);
				hash.update(
					JSON.stringify([filename, info, outputPath, outputAssetInfo])
				);
			} else if (this.outputPath) {
				// Defer outputPath template interpolation until generate() so placeholders
				// like `[modulehash]` are not read early, and serialize with boundaries.
				hash.update(JSON.stringify([filename, info, this.outputPath]));
			} else {
				hash.update(filename);
				hash.update(JSON.stringify(info));
			}
			// A classic worker's runtime gets the runtime form, so it is generated apart.
			if (
				runtimeTemplate.isModule() &&
				runtimeTemplate.isClassicWorkerRuntime(runtime)
			) {
				hash.update("classic");
			}
		}
	}
}

module.exports = AssetGenerator;
