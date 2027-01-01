/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Jason Anderson @diurnalist
*/

"use strict";

const PathVariableError = require("../errors/PathVariableError");
const Chunk = require("../graph/Chunk");
const Module = require("../module/Module");
const { deprecate } = require("../util/deprecation");
const {
	decode: decodeBase,
	encode: encodeBase,
	getDigestEncoding
} = require("../util/hash/hash-digest");
const {
	ABSOLUTE_PATH_REGEXP,
	WINDOWS_ABS_PATH_REGEXP,
	WINDOWS_PATH_SEPARATOR_REGEXP,
	parseResource,
	toFilenameSafeName
} = require("../util/identifier");
const memoize = require("../util/memoize");
const {
	path: { basename, extname, posix }
} = require("../util/path");

const getMimeTypes = memoize(() => require("../util/mimeTypes"));

/** @import ChunkGraph, { ModuleId } from "../graph/ChunkGraph.js" */
/**
 * @import Compilation, {
 * 	AssetInfo,
 * 	HashWithDigestFunction,
 * 	PathData,
 * 	PathDataChunk,
 * 	PathDataModule
 * } from "../Compilation.js"
 */
/** @import Compiler from "../Compiler.js" */
/** @import { AssetNormalModule } from "../asset/AssetModule.js" */
/** @import { ChunkFilenameTemplate } from "../graph/Chunk.js" */

const REGEXP = /\[\\*([\w:]+)\\*\]/g;

/**
 * Placeholder kinds present in a template string, cached so the scan is not
 * repeated for reused templates (e.g. `output.filename`, `localIdentName`).
 * Bounded so dynamic (function-built) paths can't grow it without limit.
 * @type {Map<string, Set<string>>}
 */
const presentKindsCache = new Map();
const PRESENT_KINDS_CACHE_MAX = 1000;

/**
 * Returns the placeholder kinds (`[kind]` / `[kind:arg]`) a template references,
 * matching the replace pass below so guarding replacer construction by it stays
 * output-identical.
 * @param {string} path template string (already known to contain `[`)
 * @returns {Set<string>} placeholder kinds present
 */
const getPresentKinds = (path) => {
	const cached = presentKindsCache.get(path);
	if (cached !== undefined) return cached;
	/** @type {Set<string>} */
	const kinds = new Set();
	// `RegExp.exec` loop rather than `String.matchAll` (Node.js 12+) so this
	// stays compatible with the supported Node.js 10 range.
	REGEXP.lastIndex = 0;
	/** @type {RegExpExecArray | null} */
	let m;
	while ((m = REGEXP.exec(path)) !== null) {
		/** @type {string} */
		const content = m[1];
		if (content.length + 2 === m[0].length) {
			const cm = /^(\w+)(?::\w+)?(?::\w+)?$/.exec(content);
			if (cm) kinds.add(cm[1]);
		}
	}
	if (presentKindsCache.size >= PRESENT_KINDS_CACHE_MAX) {
		presentKindsCache.clear();
	}
	presentKindsCache.set(path, kinds);
	return kinds;
};

/**
 * @param {string} template path template
 * @returns {boolean} true when it references the compilation `[fullhash]`/`[hash]`
 */
const usesFullHash = (template) => {
	const kinds = getPresentKinds(template);
	return kinds.has("fullhash") || kinds.has("hash");
};

// In `[fullhash:<arg>]` a non-numeric argument names a digest, a numeric one just
// a length. A digest re-encodes the hash rather than reading it, so no stand-in
// can stand for it and the settled value must be inlined.
const FULL_HASH_DIGEST_REGEXP = /\[(?:fullhash|hash):(?!\d+\])\w/;

/**
 * @param {string} template path template
 * @returns {boolean} true when it references `[fullhash:<digest>]`/`[hash:<digest>]`
 */
const usesFullHashDigest = (template) => FULL_HASH_DIGEST_REGEXP.test(template);

/**
 * A stand-in whose every hash reads back as `hash`. Shadows the chunk rather than
 * mutating it, so a filename function still reads every other field straight off it.
 * @param {Chunk} chunk the chunk being referenced
 * @param {string} hash the stand-in hash
 * @param {string} contentHashType the content hash the name is read for, always listed
 * @param {(contentHashType: string) => boolean} isCarried whether it carries that content hash
 * @param {() => void} onList called when the function lists the content hashes it carries
 * @returns {Chunk} the stand-in chunk
 */
const createHashProbeChunk = (
	chunk,
	hash,
	contentHashType,
	isCarried,
	onList
) => {
	/**
	 * @param {string | symbol} key the property asked for
	 * @returns {string | undefined} the content hash, if the stand-in carries it
	 */
	const getContentHash = (key) =>
		typeof key === "string" && isCarried(key) ? hash : undefined;
	/** @type {Chunk} */
	const probeChunk = Object.create(chunk);
	probeChunk.hash = hash;
	probeChunk.renderedHash = hash;
	/** @type {Record<string, string>} */
	const contentHash = { [contentHashType]: hash };
	probeChunk.contentHash = new Proxy(contentHash, {
		ownKeys: (target) => {
			onList();
			return Reflect.ownKeys(target);
		},
		get: (target, key) => getContentHash(key),
		has: (target, key) => getContentHash(key) !== undefined,
		getOwnPropertyDescriptor: (target, key) => {
			const value = getContentHash(key);
			return value === undefined
				? undefined
				: { value, writable: true, enumerable: true, configurable: true };
		}
	});
	probeChunk.contentHashFull = probeChunk.contentHash;
	return probeChunk;
};

// A name asking for this many combinations of content hashes is not worth following.
const MAX_HASH_PROBES = 32;

/**
 * Which content hashes a chunk carries is settled after code generation, so a filename
 * function is asked once per combination of those it looks for, all carried first.
 * @param {Chunk} chunk the chunk being referenced
 * @param {string} hash the stand-in hash
 * @param {string} contentHashType the content hash the name is read for, always carried
 * @param {(probeChunk: Chunk) => void} ask asks the function with a stand-in chunk
 * @returns {boolean} true when the chunk's own answer is among those given
 */
const forEachHashProbe = (chunk, hash, contentHashType, ask) => {
	/** @type {Map<string, boolean>} */
	let carried = new Map();
	let lists = false;
	/**
	 * @param {string} type the content hash looked for
	 * @returns {boolean} whether this stand-in carries it
	 */
	const isCarried = (type) => {
		if (type === contentHashType) return true;
		const known = carried.get(type);
		if (known !== undefined) return known;
		carried.set(type, true);
		return true;
	};
	const onList = () => {
		lists = true;
	};
	for (let i = 0; i < MAX_HASH_PROBES; i++) {
		ask(createHashProbeChunk(chunk, hash, contentHashType, isCarried, onList));
		// No stand-in can list what the chunk carries.
		if (lists) return false;
		// Turns the last one still carried, as what was looked for after it may differ.
		const combination = [...carried];
		while (combination.length > 0 && !combination[combination.length - 1][1]) {
			combination.pop();
		}
		if (combination.length === 0) return true;
		combination[combination.length - 1][1] = false;
		carried = new Map(combination);
	}
	return false;
};

/**
 * How a chunk's filename reads the compilation hash: `"placeholder"` for a plain
 * `[fullhash]`/`[hash]`, `"value"` where only the settled hash names the file.
 * @typedef {"placeholder" | "value"} FullHashUse
 */

/**
 * @param {string} name a filename template
 * @returns {FullHashUse | undefined} how its placeholders read the compilation hash
 */
const getFullHashUseOfName = (name) =>
	usesFullHashDigest(name)
		? "value"
		: usesFullHash(name)
			? "placeholder"
			: undefined;

/**
 * Asks a filename function with stand-in hashes, as no hash may exist yet.
 * @param {ChunkFilenameTemplate} template the chunk's filename template
 * @param {Chunk} chunk the chunk it names
 * @param {string} contentHashType which of the chunk's content hashes the name reads
 * @param {number} hashLength the length of a rendered hash
 * @returns {FullHashUse | undefined} how the name reads it, or `undefined` if it does not
 */
const getFullHashUse = (template, chunk, contentHashType, hashLength) => {
	if (typeof template !== "function") return getFullHashUseOfName(template);
	const hash = "0".repeat(hashLength);
	let readsHash = false;
	/** @type {Set<FullHashUse | undefined>} */
	const uses = new Set();
	const isComplete = forEachHashProbe(
		chunk,
		hash,
		contentHashType,
		(probeChunk) => {
			try {
				uses.add(
					getFullHashUseOfName(
						template({
							chunk: probeChunk,
							runtime: chunk.runtime,
							contentHashType,
							get hash() {
								readsHash = true;
								return hash;
							}
						})
					)
				);
			} catch (_err) {
				// It fails the build where the name is needed, if it throws there too.
			}
		}
	);
	if (readsHash || !isComplete || uses.has("value")) return "value";
	return uses.has("placeholder") ? "placeholder" : undefined;
};

const PARENT_SEGMENTS_REGEXP = /^(?:\.\.\/)+/;

/**
 * Maps a `[path]`/`[file]` value into the output directory: an absolute root or
 * a leading `..` becomes `_` (as `file-loader` did), so a module resolved
 * outside of `context` can't emit its asset outside of `output.path`.
 * @param {string} path relative path of the source file
 * @returns {string} path that stays inside the output directory
 */
const toContainedPath = (path) => {
	if (!path) return path;
	// A resource on another Windows drive stays absolute and win32-separated
	// when made relative to the context.
	const normalized = posix.normalize(
		WINDOWS_ABS_PATH_REGEXP.test(path)
			? path.replace(WINDOWS_PATH_SEPARATOR_REGEXP, "/")
			: path
	);
	return normalized
		.replace(ABSOLUTE_PATH_REGEXP, "_/")
		.replace(PARENT_SEGMENTS_REGEXP, (match) => "_/".repeat(match.length / 3));
};

const DATA_URI_MIME_TYPE_REGEXP = /^data:([^;,]+)/i;

/**
 * Returns the media type of `data.filename` when it is a data: URI, not a
 * path of a module file whose directory is merely named like one.
 * @param {PathData} data context data
 * @returns {string | undefined} the media type
 */
const getDataUriMimeType = (data) => {
	const match = DATA_URI_MIME_TYPE_REGEXP.exec(
		/** @type {string} */ (data.filename)
	);
	if (!match) return undefined;
	const module = /** @type {AssetNormalModule | undefined} */ (data.module);
	if (module && typeof module.getResource === "function") {
		// The file name is taken from the resource the asset is named after.
		const resource =
			(module.buildInfo && module.buildInfo.assetResource) ||
			module.getResource();
		if (typeof resource === "string" && !/^data:/i.test(resource)) {
			return undefined;
		}
	}
	return match[1];
};

/**
 * Source file name a filename template sees. `[path]`/`[file]` of a module
 * resolved outside of `context` start with `..` and would emit the asset
 * outside of `output.path`, so they are contained like
 * `[containedpath]`/`[containedfile]` with `experiments.futureDefaults`.
 * @param {string} sourceFilename context-relative path of the source file
 * @param {Compilation} compilation compilation
 * @returns {string} source file name for the filename template
 */
const toTemplateSourceFileName = (sourceFilename, compilation) =>
	// TODO in the next major release: remove the check, always contain
	compilation.options.experiments.futureDefaults
		? toContainedPath(sourceFilename)
		: sourceFilename;

/** @type {PathData["prepareId"]} */
const prepareId = (id) => {
	if (typeof id !== "string") return id;

	return id.replace(/(^[.-]|[^a-z0-9_-])+/gi, "_");
};

/**
 * Like `prepareId`, but keeps a runtime module's stand-in module id such as
 * `" + wasmModuleId + "` as an expression and sanitizes its value at runtime.
 * @type {PathData["prepareId"]}
 */
const prepareStandInModuleId = (id) => {
	if (typeof id === "string" && /^"\s\+*.*\+\s*"$/.test(id)) {
		const match = /^"\s\+*\s*(.*)\s*\+\s*"$/.exec(id);

		return `" + (${
			/** @type {string[]} */ (match)[1]
		} + "").replace(/(^[.-]|[^a-zA-Z0-9_-])+/g, "_") + "`;
	}

	return prepareId(id);
};

/**
 * Defines the replacer function callback.
 * @callback ReplacerFunction
 * @param {string} match
 * @param {string | undefined} arg
 * @param {string} input
 * @returns {string}
 */

/** @typedef {"26" | "32" | "36" | "49" | "52" | "58" | "62"} Base */

// `[<digest>]` placeholders may request a digest webpack does not store the
// hash in; loader-utils calls the URL-safe base64 `base64safe`.
const BASE_DIGEST = /^base(\d+)$/;
const SUPPORTED_BASES = new Set(["26", "32", "36", "49", "52", "58", "62"]);

// Node < 14.18 lacks the `base64url` Buffer encoding; fall back to base64 + swap.
let isBase64UrlSupported = false;
try {
	isBase64UrlSupported = Boolean(Buffer.from("", "base64url"));
} catch (_err) {
	// Nothing
}

/**
 * Text encodings such as `latin1` or `utf8` are rejected: their output can hold
 * any character, so it is no valid file name part.
 * @param {string} digest digest name from a `[<hash>:<digest>]` placeholder
 * @returns {boolean} whether a hash can be re-encoded into this digest
 */
const isSupportedDigest = (digest) => {
	if (digest === "hex" || digest === "base64url" || digest === "base64safe") {
		return true;
	}
	const base = BASE_DIGEST.exec(digest);
	if (base) return base[1] === "64" || SUPPORTED_BASES.has(base[1]);
	return false;
};

/**
 * Decodes an already-digested hash string back into its raw bytes.
 * @param {string} value digested hash
 * @param {string} digest digest the value is encoded in
 * @returns {Buffer} raw bytes
 */
const digestToBuffer = (value, digest) => {
	const base = BASE_DIGEST.exec(digest);
	if (base && Number(base[1]) !== 64) {
		return decodeBase(value, /** @type {Base} */ (base[1]));
	}
	if (
		(digest === "base64url" || digest === "base64safe") &&
		!isBase64UrlSupported
	) {
		return Buffer.from(value.replace(/-/g, "+").replace(/_/g, "/"), "base64");
	}
	return Buffer.from(
		value,
		/** @type {BufferEncoding} */ (
			digest === "base64safe" ? "base64url" : digest
		)
	);
};

/**
 * Encodes raw bytes into the requested digest.
 * @param {Buffer} buffer raw bytes
 * @param {string} digest target digest
 * @returns {string} encoded hash
 */
const bufferToDigest = (buffer, digest) => {
	const base = BASE_DIGEST.exec(digest);
	if (base && Number(base[1]) !== 64) {
		return encodeBase(buffer, /** @type {Base} */ (base[1]));
	}
	if (
		(digest === "base64url" || digest === "base64safe") &&
		!isBase64UrlSupported
	) {
		return buffer
			.toString("base64")
			.replace(/\+/g, "-")
			.replace(/\//g, "_")
			.replace(/[=]+$/, "");
	}
	return buffer.toString(
		/** @type {BufferEncoding} */ (
			digest === "base64safe" ? "base64url" : digest
		)
	);
};

/**
 * Re-encodes a digested hash into another digest (e.g. `[contenthash:base64]`).
 * The source is already truncated to `output.hashDigestLength`, so the result is
 * derived from those bytes, not the full content. Throws on an unknown digest so
 * a typo fails loudly rather than silently keeping the original encoding.
 * @param {string} value digested hash
 * @param {string} fromDigest digest the value is encoded in
 * @param {string} toDigest requested digest
 * @returns {string} re-encoded hash
 */
const reEncodeDigest = (value, fromDigest, toDigest) => {
	if (toDigest === fromDigest) return value;
	if (!isSupportedDigest(toDigest)) {
		throw new Error(
			`Unsupported hash digest "${toDigest}" in path template (use hex, base64, base64url, or base26/32/36/49/52/58/62)`
		);
	}
	return bufferToDigest(digestToBuffer(value, fromDigest), toDigest);
};

/**
 * Returns hash replacer function.
 * @param {ReplacerFunction} replacer replacer
 * @param {((arg0: number) => string) | undefined} handler handler
 * @param {AssetInfo | undefined} assetInfo asset info
 * @param {string} hashName hash name
 * @param {string} sourceDigest digest the stored hash is encoded in
 * @param {string=} fullValue untruncated hash, re-encoded for `[<hash>:<digest>]` so the result carries full entropy instead of the `hashDigestLength`-truncated value
 * @param {boolean=} recordDigest record the inline digest on `assetInfo.contenthashDigest` so `RealContentHashPlugin` re-encodes the recomputed hash in it
 * @param {HashWithDigestFunction=} digestHandler builds the value for `[<hash>:<digest>]` in a per-chunk runtime context (the runtime chunk-filename map), where a single re-encode of the whole expression is impossible
 * @returns {Replacer} hash replacer function
 */
const hashLength = (
	replacer,
	handler,
	assetInfo,
	hashName,
	sourceDigest,
	fullValue,
	recordDigest,
	digestHandler
) => {
	/** @type {Replacer} */
	const fn = (match, arg, input, digest) => {
		/** @type {string} */
		let result;
		const length = arg && Number.parseInt(arg, 10);

		if (digest && digestHandler) {
			result = digestHandler(digest, length || undefined);
		} else if (digest) {
			const hash = reEncodeDigest(
				fullValue !== undefined ? fullValue : replacer(match, arg, input),
				sourceDigest,
				digest
			);
			result = length ? hash.slice(0, length) : hash;
		} else if (length && handler) {
			result = handler(length);
		} else {
			const hash = replacer(match, arg, input);

			result = length ? hash.slice(0, length) : hash;
		}
		if (assetInfo) {
			assetInfo.immutable = true;
			if (digest === "base64") {
				(
					assetInfo.filenameBase64Hashes ||
					(assetInfo.filenameBase64Hashes = [])
				).push(result);
			}
			if (digest && recordDigest) {
				// `base64safe` is encoded as `base64url`; record what the value is in.
				(assetInfo.contenthashDigest || (assetInfo.contenthashDigest = {}))[
					result
				] = digest === "base64safe" ? "base64url" : digest;
			}
			if (Array.isArray(assetInfo[hashName])) {
				assetInfo[hashName] = [...assetInfo[hashName], result];
			} else if (assetInfo[hashName]) {
				assetInfo[hashName] = [assetInfo[hashName], result];
			} else {
				assetInfo[hashName] = result;
			}
		}
		return result;
	};

	return fn;
};

/** @typedef {(match: string, arg: string | undefined, input: string, digest?: string) => string} Replacer */

/**
 * Returns replacer.
 * @param {string | number | null | undefined | (() => string | number | null | undefined)} value value
 * @param {boolean=} allowEmpty allow empty
 * @returns {Replacer} replacer
 */
const replacer = (value, allowEmpty) => {
	/** @type {Replacer} */
	const fn = (match, arg, input) => {
		if (typeof value === "function") {
			value = value();
		}
		if (value === null || value === undefined) {
			if (!allowEmpty) {
				throw new PathVariableError(match, input);
			}

			return "";
		}

		return `${value}`;
	};

	return fn;
};

/** @type {Map<string, () => void>} */
const deprecationCache = new Map();
const deprecatedFunction = (() => () => {})();
/**
 * Returns function with deprecation output.
 * @param {Replacer} fn function
 * @param {string} message message
 * @param {string} code code
 * @returns {Replacer} function with deprecation output
 */
const deprecated = (fn, message, code) => {
	let d = deprecationCache.get(message);
	if (d === undefined) {
		d = deprecate(deprecatedFunction, message, code);
		deprecationCache.set(message, d);
	}
	return (...args) => {
		d();
		return fn(...args);
	};
};

/**
 * Callback used to compute a path from contextual data. The type parameter
 * narrows the `pathData` shape when the caller knows it operates in a chunk
 * (`PathDataChunk`) or module (`PathDataModule`) context - defaults to the
 * fully-optional `PathData` for backward compatibility.
 * @template {PathData} [T=PathData]
 * @typedef {(pathData: T, assetInfo?: AssetInfo) => string} TemplatePathFn
 */

/**
 * Either a raw template string (e.g. `"[name].[contenthash].js"`) or a
 * generic `TemplatePathFn`. Method signatures that need to thread a narrowed
 * `PathData` shape spell the function side out as `TemplatePathFn<T>`
 * directly - `TemplatePath` itself stays a plain alias so local JSDoc
 * re-imports keep a single shared identity.
 * @typedef {string | TemplatePathFn} TemplatePath
 */

/**
 * Returns the interpolated path.
 * @template {PathData} [T=PathData]
 * @param {string | TemplatePathFn<T>} path the raw path
 * @param {T} data context data
 * @param {AssetInfo=} assetInfo extra info about the asset (will be written to)
 * @returns {string} the interpolated path
 */
const interpolate = (path, data, assetInfo) => {
	if (typeof path === "function") {
		path = path(data, assetInfo);
	}

	// Literal paths carry no `[placeholder]`, so the whole replacement table
	// and regex pass are pure overhead - building replacers has no side effects
	// (those only fire when a replacer is invoked), so the output is identical.
	if (!path.includes("[")) {
		return path;
	}

	// Build replacers only for the placeholders a template uses, since most use a
	// handful. Construction has no side effects - those fire on invocation - so
	// the output is identical either way.
	const presentKinds = getPresentKinds(path);

	const chunkGraph = data.chunkGraph;
	// Digest the stored hashes are encoded in, so `[hash:<digest>]` can re-encode.
	const sourceDigest = data.hashDigest || "hex";

	/** @type {Map<string, Replacer>} */
	const replacements = new Map();

	// Filename context. Of `/some/path/file.js?query#fragment`, `[file]` is the
	// path without query or fragment, `[base]` its basename, `[path]` its
	// directory, `[name]`/`[ext]` its halves; `contained*` stay under `output.path`.
	if (
		typeof data.filename === "string" &&
		(presentKinds.has("file") ||
			presentKinds.has("query") ||
			presentKinds.has("fragment") ||
			presentKinds.has("path") ||
			presentKinds.has("base") ||
			presentKinds.has("name") ||
			presentKinds.has("ext") ||
			presentKinds.has("filebase") ||
			presentKinds.has("containedfile") ||
			presentKinds.has("containedpath"))
	) {
		// check that filename is data uri; the scheme is case-insensitive
		const mimeType = getDataUriMimeType(data);
		if (mimeType !== undefined) {
			const ext = getMimeTypes().extension(mimeType);
			const emptyReplacer = replacer("", true);
			// "XXXX" used for `updateHash`, so we don't need it here
			const contentHash =
				data.contentHash && !/X+/.test(data.contentHash)
					? data.contentHash
					: false;
			const baseReplacer = contentHash ? replacer(contentHash) : emptyReplacer;

			if (presentKinds.has("file")) replacements.set("file", emptyReplacer);
			if (presentKinds.has("query")) replacements.set("query", emptyReplacer);
			if (presentKinds.has("fragment")) {
				replacements.set("fragment", emptyReplacer);
			}
			if (presentKinds.has("path")) replacements.set("path", emptyReplacer);
			if (presentKinds.has("containedfile")) {
				replacements.set("containedfile", emptyReplacer);
			}
			if (presentKinds.has("containedpath")) {
				replacements.set("containedpath", emptyReplacer);
			}
			if (presentKinds.has("base")) replacements.set("base", baseReplacer);
			if (presentKinds.has("name")) replacements.set("name", baseReplacer);
			if (presentKinds.has("ext")) {
				replacements.set("ext", replacer(ext ? `.${ext}` : "", true));
			}
			// Legacy
			if (presentKinds.has("filebase")) {
				replacements.set(
					"filebase",
					deprecated(
						baseReplacer,
						"[filebase] is now [base]",
						"DEP_WEBPACK_TEMPLATE_PATH_PLUGIN_REPLACE_PATH_VARIABLES_FILENAME"
					)
				);
			}
		} else {
			const parsed = parseResource(data.filename);
			const { query, fragment } = parsed;
			// A "?" or "#" left in the path belongs to the file's name, and would cut it on disk.
			const file = toFilenameSafeName(parsed.path);

			const ext = extname(file);
			const base = basename(file);
			const name = base.slice(0, base.length - ext.length);
			const path = file.slice(0, file.length - base.length);

			if (presentKinds.has("file")) replacements.set("file", replacer(file));
			if (presentKinds.has("query")) {
				replacements.set("query", replacer(query, true));
			}
			if (presentKinds.has("fragment")) {
				replacements.set("fragment", replacer(fragment, true));
			}
			if (presentKinds.has("path")) {
				replacements.set("path", replacer(path, true));
			}
			if (presentKinds.has("containedfile")) {
				replacements.set("containedfile", replacer(toContainedPath(file)));
			}
			if (presentKinds.has("containedpath")) {
				replacements.set(
					"containedpath",
					replacer(toContainedPath(path), true)
				);
			}
			if (presentKinds.has("base")) replacements.set("base", replacer(base));
			if (presentKinds.has("name")) replacements.set("name", replacer(name));
			if (presentKinds.has("ext")) replacements.set("ext", replacer(ext, true));
			// Legacy
			if (presentKinds.has("filebase")) {
				replacements.set(
					"filebase",
					deprecated(
						replacer(base),
						"[filebase] is now [base]",
						"DEP_WEBPACK_TEMPLATE_PATH_PLUGIN_REPLACE_PATH_VARIABLES_FILENAME"
					)
				);
			}
		}
	}

	// Compilation context: `[fullhash]`, with `[hash]` as its legacy spelling.
	if (data.hash && (presentKinds.has("fullhash") || presentKinds.has("hash"))) {
		const hashReplacer = hashLength(
			replacer(data.hash),
			data.hashWithLength,
			assetInfo,
			"fullhash",
			data.fullHashDigest || sourceDigest,
			data.fullHash,
			undefined,
			data.hashWithDigest
		);

		if (presentKinds.has("fullhash")) {
			replacements.set("fullhash", hashReplacer);
		}

		// Legacy - but a css-loader-style `[hash]` local ident is not deprecated
		if (presentKinds.has("hash")) {
			replacements.set(
				"hash",
				data.hashAsFullHash
					? hashReplacer
					: deprecated(
							hashReplacer,
							"[hash] is now [fullhash] (also consider using [chunkhash] or [contenthash], see documentation for details)",
							"DEP_WEBPACK_TEMPLATE_PATH_PLUGIN_REPLACE_PATH_VARIABLES_HASH"
						)
			);
		}
	}

	// Chunk context: `[id]`, `[name]`, `[chunkhash]`, and `[contenthash]` for the
	// chunk's content hash of the requested type.
	if (data.chunk) {
		const chunk = data.chunk;

		const contentHashType = data.contentHashType;

		if (presentKinds.has("id")) replacements.set("id", replacer(chunk.id));
		if (presentKinds.has("name")) {
			// A runtime template passes the name as code it already made filename-safe.
			replacements.set(
				"name",
				replacer(
					chunk instanceof Chunk && chunk.name
						? toFilenameSafeName(chunk.name)
						: chunk.name || chunk.id
				)
			);
		}
		if (presentKinds.has("chunkhash")) {
			replacements.set(
				"chunkhash",
				hashLength(
					replacer(chunk instanceof Chunk ? chunk.renderedHash : chunk.hash),
					"hashWithLength" in chunk ? chunk.hashWithLength : undefined,
					assetInfo,
					"chunkhash",
					sourceDigest,
					chunk.hash,
					undefined,
					"hashWithDigest" in chunk ? chunk.hashWithDigest : undefined
				)
			);
		}
		if (presentKinds.has("contenthash")) {
			const ct = /** @type {string} */ (contentHashType);
			replacements.set(
				"contenthash",
				hashLength(
					replacer(
						data.contentHash ||
							(contentHashType &&
								chunk.contentHash &&
								chunk.contentHash[contentHashType])
					),
					data.contentHashWithLength ||
						("contentHashWithLength" in chunk && chunk.contentHashWithLength
							? chunk.contentHashWithLength[ct]
							: undefined),
					assetInfo,
					"contenthash",
					sourceDigest,
					// full content digest, so a static `[contenthash:<digest>]` re-encodes
					// from full entropy (the runtime path uses `contentHashWithDigest`)
					"contentHashFull" in chunk && chunk.contentHashFull
						? chunk.contentHashFull[ct]
						: undefined,
					data.realContentHash,
					"contentHashWithDigest" in chunk && chunk.contentHashWithDigest
						? chunk.contentHashWithDigest[ct]
						: undefined
				)
			);
		}
	}

	// Module context: `[id]` and `[hash]`, with `[moduleid]` and `[modulehash]` as
	// their legacy spellings.
	if (data.module) {
		const module = data.module;
		const needId = presentKinds.has("id");
		const needModuleId = presentKinds.has("moduleid");
		// `data.hashAsFullHash` keeps `[hash]` as the `[fullhash]` alias (CSS local
		// idents) instead of repurposing it to the module hash; `[modulehash]` stays.
		const needHash = presentKinds.has("hash") && !data.hashAsFullHash;

		if (needId || needModuleId) {
			const idReplacer = replacer(() =>
				module instanceof Module
					? (data.prepareId || prepareId)(
							/** @type {ModuleId} */
							(/** @type {ChunkGraph} */ (chunkGraph).getModuleId(module))
						)
					: (data.prepareId || prepareStandInModuleId)(module.id)
			);
			if (needId) replacements.set("id", idReplacer);
			// Legacy
			if (needModuleId) {
				replacements.set(
					"moduleid",
					deprecated(
						idReplacer,
						"[moduleid] is now [id]",
						"DEP_WEBPACK_TEMPLATE_PATH_PLUGIN_REPLACE_PATH_VARIABLES_MODULE_ID"
					)
				);
			}
		}

		// `[hash]` aliases module content hash when present, else module hash.
		const wantModuleHash =
			presentKinds.has("modulehash") || (needHash && !data.contentHash);
		const wantContentHash =
			presentKinds.has("contenthash") || (needHash && data.contentHash);
		/** @type {Replacer | undefined} */
		let moduleHashReplacer;
		/** @type {Replacer | undefined} */
		let contentHashReplacer;
		if (wantModuleHash) {
			moduleHashReplacer = hashLength(
				replacer(() =>
					module instanceof Module
						? /** @type {ChunkGraph} */
							(chunkGraph).getRenderedModuleHash(module, data.runtime)
						: module.hash
				),
				"hashWithLength" in module ? module.hashWithLength : undefined,
				assetInfo,
				"modulehash",
				sourceDigest,
				// `getModuleHash` is the untruncated digest (`getRenderedModuleHash` is
				// the truncated one), so `[modulehash:<digest>]` re-encodes full entropy
				module instanceof Module
					? /** @type {ChunkGraph} */ (chunkGraph).getModuleHash(
							module,
							data.runtime
						)
					: module.hash
			);
			if (presentKinds.has("modulehash")) {
				replacements.set("modulehash", moduleHashReplacer);
			}
		}
		if (wantContentHash) {
			contentHashReplacer = hashLength(
				replacer(/** @type {string} */ (data.contentHash)),
				undefined,
				assetInfo,
				"contenthash",
				sourceDigest,
				// full content digest, so a static `[contenthash:<digest>]` re-encodes
				// from full entropy (asset modules supply it via `contentHashFull`)
				data.contentHashFull,
				data.realContentHash
			);
			if (presentKinds.has("contenthash")) {
				replacements.set("contenthash", contentHashReplacer);
			}
		}
		if (needHash) {
			replacements.set(
				"hash",
				/** @type {Replacer} */
				(data.contentHash ? contentHashReplacer : moduleHashReplacer)
			);
		}
	}

	// Everything else: `[url]`, and `[uniqueName]` from `output.uniqueName`, which
	// `[uniquename]` aliases.
	if (data.url && presentKinds.has("url")) {
		replacements.set("url", replacer(data.url));
	}
	if (
		data.uniqueName !== undefined &&
		(presentKinds.has("uniqueName") || presentKinds.has("uniquename"))
	) {
		const uniqueNameReplacer = replacer(data.uniqueName);
		if (presentKinds.has("uniqueName")) {
			replacements.set("uniqueName", uniqueNameReplacer);
		}
		if (presentKinds.has("uniquename")) {
			replacements.set("uniquename", uniqueNameReplacer);
		}
	}
	if (presentKinds.has("runtime")) {
		if (typeof data.runtime === "string") {
			replacements.set(
				"runtime",
				replacer(() =>
					(data.prepareId || prepareId)(/** @type {string} */ (data.runtime))
				)
			);
		} else {
			replacements.set("runtime", replacer("_"));
		}
	}

	path = path.replace(
		REGEXP,
		/**
		 * @param {string} match the whole placeholder
		 * @param {string} content the placeholder without its brackets
		 * @returns {string} the replacement
		 */
		(match, content) => {
			if (content.length + 2 === match.length) {
				const contentMatch = /^(\w+)(?::(\w+))?(?::(\w+))?$/.exec(content);
				if (!contentMatch) return match;
				const [, kind, arg1, arg2] = contentMatch;
				const replacer = replacements.get(kind);
				if (replacer !== undefined) {
					// `[kind:length]`, `[kind:digest]` or `[kind:digest:length]`.
					/** @type {string | undefined} */
					let digest;
					/** @type {string | undefined} */
					let length = arg1;
					if (arg2 !== undefined) {
						digest = arg1;
						length = arg2;
					} else if (arg1 !== undefined && !/^\d+$/.test(arg1)) {
						digest = arg1;
						length = undefined;
					}
					return replacer(match, length, /** @type {string} */ (path), digest);
				}
			} else if (match.startsWith("[\\") && match.endsWith("\\]")) {
				return `[${match.slice(2, -2)}]`;
			}
			return match;
		}
	);

	return path;
};

const plugin = "TemplatedPathPlugin";

class TemplatedPathPlugin {
	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		compiler.hooks.compilation.tap(plugin, (compilation) => {
			compilation.hooks.assetPath.tap(plugin, (path, data, assetInfo) => {
				// Default from output options so `[uniqueName]` resolves in every template
				if (data.uniqueName === undefined) {
					data.uniqueName = compilation.options.output.uniqueName;
				}
				// Digest the stored hashes use, so `[hash:<digest>]` can re-encode them
				if (data.hashDigest === undefined) {
					const { hashFunction, hashDigest } = compilation.options.output;
					data.hashDigest = getDigestEncoding(hashFunction, hashDigest);
				}
				// Untruncated compilation hash, so `[fullhash:<digest>]` keeps full entropy
				if (data.fullHash === undefined && data.hash === compilation.hash) {
					data.fullHash = compilation.fullHash;
				}
				// `RealContentHashPlugin` rehashes content; flag it so an inline digest
				// on `[contenthash]` is recorded and the recomputed hash re-encodes in it.
				if (data.realContentHash === undefined) {
					data.realContentHash = Boolean(
						compilation.options.optimization.realContentHash
					);
				}
				return interpolate(path, data, assetInfo);
			});
		});
		compiler.hooks.thisCompilation.tap(plugin, (compilation) => {
			compilation.hooks.afterProcessAssets.tap(plugin, () => {
				for (const [name, { filenameBase64Hashes }] of compilation.assetsInfo) {
					if (
						filenameBase64Hashes &&
						filenameBase64Hashes.some((hash) => hash && name.includes(hash)) &&
						compilation.getAsset(name) !== undefined
					) {
						const WarnHashDigestInFilenamePlugin = require("../diagnostics/WarnHashDigestInFilenamePlugin");

						WarnHashDigestInFilenamePlugin.warn(compilation, name);
						return;
					}
				}
			});
		});
	}
}

TemplatedPathPlugin.forEachHashProbe = forEachHashProbe;
TemplatedPathPlugin.getFullHashUse = getFullHashUse;
TemplatedPathPlugin.getPresentKinds = getPresentKinds;
TemplatedPathPlugin.interpolate = interpolate;
TemplatedPathPlugin.reEncodeDigest = reEncodeDigest;
TemplatedPathPlugin.toContainedPath = toContainedPath;
TemplatedPathPlugin.toTemplateSourceFileName = toTemplateSourceFileName;
TemplatedPathPlugin.usesFullHash = usesFullHash;
TemplatedPathPlugin.usesFullHashDigest = usesFullHashDigest;

module.exports = TemplatedPathPlugin;
