/*
	MIT License https://www.opensource.org/licenses/mit-license.php
*/

"use strict";

const Template = require("../template/Template");
const {
	getFullHashUse,
	reEncodeDigest
} = require("../template/TemplatedPathPlugin");
const { first } = require("../util/SetHelpers");
const { getDigestEncoding } = require("../util/hash/hash-digest");
const {
	LEADING_SLASHES_REGEXP,
	SCHEME_LIKE_START_REGEXP,
	getFileReference,
	toFileReference,
	toFilenameSafeName,
	toJsStringLiteral
} = require("../util/identifier");
const { escapeReservedNames } = require("../util/publicPathPlaceholder");
const RuntimeGlobals = require("./RuntimeGlobals");
const RuntimeModule = require("./RuntimeModule");

/** @import Chunk, { ChunkId, ChunkFilenameTemplate } from "../graph/Chunk.js" */
/**
 * @import Compilation, {
 * 	HashWithLengthFunction,
 * 	HashWithDigestFunction
 * } from "../Compilation.js"
 */
/** @import ChunkGraph from "../graph/ChunkGraph.js" */
/** @import { Attached } from "./RuntimeModule.js" */

/**
 * Whether a chunk is in the graph only as the chunk holding the modules of entry
 * points, never as a chunk one of them loads first or on demand.
 * @param {Chunk} chunk the chunk
 * @returns {boolean} true when no chunk loading asks for it
 */
const isOnlyEntrypointChunk = (chunk) => {
	for (const chunkGroup of chunk.groupsIterable) {
		if (
			!chunkGroup.isEntrypoint() ||
			chunkGroup.getEntrypointChunk() !== chunk
		) {
			return false;
		}
	}
	return true;
};

/**
 * @param {Chunk} chunk the runtime chunk
 * @param {ChunkGraph} chunkGraph the chunk graph
 * @returns {boolean} true when its runtime has a function returning the compilation hash
 */
const hasFullHashGetter = (chunk, chunkGraph) =>
	chunkGraph.getTreeRuntimeRequirements(chunk).has(RuntimeGlobals.getFullHash);

/**
 * @param {Chunk} chunk the runtime chunk
 * @param {ChunkGraph} chunkGraph the chunk graph
 * @returns {boolean} true when its runtime loads the chunks the entrypoint depends on
 */
const includesEntries = (chunk, chunkGraph) =>
	chunkGraph
		.getTreeRuntimeRequirements(chunk)
		.has(RuntimeGlobals.ensureChunkIncludeEntries);

/**
 * The chunks a runtime may ask a filename for.
 * @param {Attached<GetChunkFilenameRuntimeModule>} module the module naming them
 * @returns {Chunk[]} the chunks
 */
const getNamedChunks = ({ global, allChunks, chunk, chunkGraph }) => {
	/**
	 * An entry's script is loaded by the page or by the entries depending on it. Its
	 * name is only known once this runtime is hashed, so a name here could be stale.
	 * @param {Chunk} c the chunk
	 * @returns {boolean} true when this runtime may load the chunk's script
	 */
	const isReferenced = (c) =>
		global !== RuntimeGlobals.getChunkScriptFilename ||
		!isOnlyEntrypointChunk(c);
	/** @type {Chunk[]} */
	const chunks = [];
	if (allChunks) {
		for (const c of chunk.getAllReferencedChunks()) {
			if (isReferenced(c)) chunks.push(c);
		}
	} else {
		for (const c of chunk.getAllAsyncChunks()) chunks.push(c);
		if (includesEntries(chunk, chunkGraph)) {
			for (const c of chunkGraph.getRuntimeChunkDependentChunksIterable(
				chunk
			)) {
				if (isReferenced(c)) chunks.push(c);
			}
		}
	}
	for (const entrypoint of chunk.getAllReferencedAsyncEntrypoints()) {
		chunks.push(entrypoint.chunks[entrypoint.chunks.length - 1]);
	}
	return chunks;
};

// WORKAROUND(mini-css-extract-plugin): archived, so its callback cannot be fixed there.
// TODO in the next major release: remove, `attach` asking `getFilenameForChunk` itself
/**
 * No chunk has a content hash before hashing, and a plugin's callback may name only
 * chunks that have one, as `mini-css-extract-plugin`'s does.
 * @param {Attached<GetChunkFilenameRuntimeModule>} module the module naming the chunk
 * @param {Chunk} c the chunk
 * @param {string} hash the stand-in hash
 * @returns {ChunkFilenameTemplate | false} the template naming it once it is hashed
 */
const getTemplateBeforeHashing = (module, c, hash) => {
	const { contentType, getFilenameForChunk, chunkGraph } = module;
	const template = getFilenameForChunk(c);
	if (
		template ||
		c.contentHash[contentType] ||
		!chunkGraph.getChunkModulesIterableBySourceType(c, contentType)
	) {
		return template;
	}
	const { contentHash } = c;
	// The chunk itself is asked about, as a stand-in is unknown to the chunk graph.
	c.contentHash = { ...contentHash, [contentType]: hash };
	try {
		return getFilenameForChunk(c);
	} finally {
		c.contentHash = contentHash;
	}
};

class GetChunkFilenameRuntimeModule extends RuntimeModule {
	/**
	 * Returns true, if the runtime module should get it's own scope.
	 * When false, `generate()` must emit complete statements ending with `;`
	 * so a following runtime IIFE is not parsed as a call (ASI).
	 * @returns {boolean} true, if the runtime module should get it's own scope
	 */
	shouldIsolate() {
		return false;
	}

	/**
	 * @param {string} contentType the contentType to use the content hash for
	 * @param {string} name kind of filename
	 * @param {string} global function name to be assigned
	 * @param {(chunk: Chunk) => ChunkFilenameTemplate | false} getFilenameForChunk functor to get the filename or function
	 * @param {boolean} allChunks when false, only async chunks are included
	 * @param {boolean=} usesFullHashDigest the filename uses `[fullhash:<digest>]`/`[hash:<digest>]`, so the re-encoded full hash must be inlined (post-hash) instead of read from the runtime `getFullHash()` expression
	 */
	constructor(
		contentType,
		name,
		global,
		getFilenameForChunk,
		allChunks,
		usesFullHashDigest
	) {
		super(`get ${name} chunk filename`);
		/** @type {string} */
		this.contentType = contentType;
		/** @type {string} */
		this.global = global;
		/** @type {(chunk: Chunk) => ChunkFilenameTemplate | false} */
		this.getFilenameForChunk = getFilenameForChunk;
		/** @type {boolean} */
		this.allChunks = allChunks;
		// An inline digest on `[fullhash]` needs the final hash inlined, so this
		// module must re-render after hashing (`fullHash`); otherwise it only needs
		// the referenced chunk hashes, available before the full hash (`dependentHash`).
		if (usesFullHashDigest) {
			/** @type {boolean} */
			this.fullHash = true;
		} else {
			/** @type {boolean} */
			this.dependentHash = true;
		}
	}

	/**
	 * The `[handlerMap, key]` pairs this module installs onto a chunk handler map
	 * such as `__webpack_require__.f`, or `null` where it cannot name them.
	 * @returns {[string, string][] | null} installed chunk handlers (do not mutate)
	 */
	getInstalledChunkHandlers() {
		return RuntimeModule.NO_CHUNK_HANDLERS;
	}

	/**
	 * A name that reads the compilation hash where nothing at runtime can spell it is
	 * inlined, so this module has to render again once that hash is settled.
	 * @param {Compilation} compilation the compilation
	 * @param {Chunk} chunk the chunk
	 * @param {ChunkGraph} chunkGraph the chunk graph
	 * @returns {void}
	 */
	attach(compilation, chunk, chunkGraph) {
		super.attach(compilation, chunk, chunkGraph);
		if (this.fullHash) return;
		const { hashDigestLength } = compilation.options.output;
		const attached =
			/** @type {Attached<GetChunkFilenameRuntimeModule>} */
			(this);
		const hash = "0".repeat(hashDigestLength);
		for (const c of getNamedChunks(attached)) {
			const template = getTemplateBeforeHashing(attached, c, hash);
			if (!template) continue;
			const use = getFullHashUse(
				template,
				c,
				this.contentType,
				hashDigestLength
			);
			if (
				use === "value" ||
				(use === "placeholder" && !hasFullHashGetter(chunk, chunkGraph))
			) {
				this.fullHash = true;
				return;
			}
		}
	}

	/**
	 * Generates runtime code for this runtime module.
	 * @this {Attached<GetChunkFilenameRuntimeModule>}
	 * @returns {string | null} runtime code
	 */
	generate() {
		const { global, contentType, getFilenameForChunk, allChunks } = this;
		const compilation = this.compilation;
		const chunkGraph = this.chunkGraph;
		const chunk = this.chunk;
		const { runtimeTemplate } = compilation;
		// Digest the stored hashes are encoded in, for re-encoding `[<hash>:<digest>]`.
		const { hashDigest, hashDigestLength, hashFunction } =
			compilation.options.output;
		const sourceDigest = getDigestEncoding(hashFunction, hashDigest) || "hex";
		const entryOptions = chunk.getEntryOptions();
		const chunkLoading =
			entryOptions && entryOptions.chunkLoading !== undefined
				? entryOptions.chunkLoading
				: compilation.options.output.chunkLoading;
		// A stylesheet is always loaded by URL, from a `<link>` or `@import`.
		const reference =
			contentType === "css" ? "url" : getFileReference(chunkLoading);

		/**
		 * @template {ChunkId | string} T
		 * @param {T} value a filename template, chunk name or chunk id
		 * @returns {T} the value as the chunk loader reaches the file
		 */
		const forLoader = (value) => toFileReference(value, reference);

		/**
		 * @param {string} filename the chunk filename template
		 * @returns {string} the filename template as a JavaScript string literal
		 */
		const renderFilename = (filename) => toJsStringLiteral(forLoader(filename));

		/**
		 * Re-encodes a full hash digest into the requested digest, optionally truncated.
		 * @param {string} value full hash digest
		 * @param {string} digest requested digest
		 * @param {number=} length requested length
		 * @returns {string} re-encoded hash
		 */
		const reEncode = (value, digest, length) => {
			const hash = reEncodeDigest(value, sourceDigest, digest);
			return length ? hash.slice(0, length) : hash;
		};

		// A digest cannot be re-encoded from the runtime `getFullHash()` expression,
		// so this module is flagged `fullHash` and re-rendered after hashing: the
		// inlined value is byte-identical to the statically emitted file.
		/** @type {HashWithDigestFunction} */
		const fullHashWithDigest = (digest, length) => {
			const fullHash = compilation.fullHash;
			// Pre-hash pass (hash not computed yet): a placeholder, replaced on the
			// post-hash re-render. Matches `GetFullHashRuntimeModule`'s `|| "XXXX"`.
			if (!fullHash) return length ? "x".repeat(length) : "x";
			return JSON.stringify(reEncode(fullHash, digest, length)).slice(1, -1);
		};

		// The settled hash a name holds, or as long a stand-in before hashing.
		const fullHash = compilation.hash || "x".repeat(hashDigestLength);
		const inlinesFullHash =
			this.fullHash && !hasFullHashGetter(chunk, chunkGraph);
		/** @type {string} */
		const fullHashExpr = inlinesFullHash
			? toJsStringLiteral(fullHash).slice(1, -1)
			: `" + ${RuntimeGlobals.getFullHash}() + "`;
		/** @type {HashWithLengthFunction} */
		const fullHashWithLength = (length) =>
			inlinesFullHash
				? toJsStringLiteral(fullHash.slice(0, length)).slice(1, -1)
				: `" + ${RuntimeGlobals.getFullHash}().slice(0, ${length}) + "`;

		/** @type {Map<ChunkFilenameTemplate, Set<Chunk>>} */
		const chunkFilenames = new Map();
		let maxChunks = 0;
		/** @type {string | undefined} */
		let dynamicFilename;

		/**
		 * @param {Chunk} c the chunk
		 * @returns {void}
		 */
		const addChunk = (c) => {
			const chunkFilename = getFilenameForChunk(c);
			if (chunkFilename) {
				let set = chunkFilenames.get(chunkFilename);
				if (set === undefined) {
					chunkFilenames.set(chunkFilename, (set = new Set()));
				}
				set.add(c);
				if (typeof chunkFilename === "string") {
					if (set.size < maxChunks) return;
					if (set.size === maxChunks) {
						if (
							chunkFilename.length <
							/** @type {string} */ (dynamicFilename).length
						) {
							return;
						}

						if (
							chunkFilename.length ===
								/** @type {string} */ (dynamicFilename).length &&
							chunkFilename < /** @type {string} */ (dynamicFilename)
						) {
							return;
						}
					}
					maxChunks = set.size;
					dynamicFilename = chunkFilename;
				}
			}
		};

		for (const c of getNamedChunks(this)) addChunk(c);
		const includedChunksMessages = allChunks
			? ["all chunks"]
			: includesEntries(chunk, chunkGraph)
				? ["async chunks", "chunks that the entrypoint depends on"]
				: ["async chunks"];

		/** @type {Map<string, Set<string | number | null>>} */
		const staticUrls = new Map();
		/** @type {Set<Chunk>} */
		const dynamicUrlChunks = new Set();

		/**
		 * Drops the dead empty string a leading placeholder leaves, only when a
		 * quoted operand ends the expression so the `+` chain stays a string.
		 * @param {string} expr concatenation expression
		 * @returns {string} the expression without its dead empty string
		 */
		const dropDeadConcatOperand = (expr) =>
			expr.startsWith('"" + ') && expr.endsWith('"') ? expr.slice(5) : expr;

		/**
		 * Whether a chunk's filename starts with a slash: written under the output path,
		 * but a URL starting with it after the public path names another host.
		 * @param {Chunk} c the chunk
		 * @param {ChunkFilenameTemplate} chunkFilename the filename template for the chunk
		 * @returns {boolean} true when its URL has to drop the leading slashes
		 */
		const isRooted = (c, chunkFilename) => {
			if (reference !== "url" || typeof chunkFilename !== "string") {
				return false;
			}
			if (chunkFilename.startsWith("/")) return true;
			const leading = /^\[(name|id)(?::[^\]]*)?\]/.exec(chunkFilename);
			if (leading === null) return false;
			const value = leading[1] === "name" && c.name ? c.name : c.id;
			return typeof value === "string" && value.startsWith("/");
		};

		// the public path the runtime uses, as RuntimePlugin selects it
		const publicPath =
			entryOptions && entryOptions.publicPath !== undefined
				? entryOptions.publicPath
				: compilation.options.output.publicPath;

		/**
		 * Whether a chunk's URL can start with a segment holding a `:`, which a
		 * relative URL reads as a scheme (`x:y.js`).
		 * @param {Chunk} c the chunk
		 * @param {ChunkFilenameTemplate} chunkFilename the filename template for the chunk
		 * @returns {boolean} true when its URL has to start with `./`
		 */
		const isSchemeLike = (c, chunkFilename) => {
			// a public path in front decides how the url reads
			if (
				reference !== "url" ||
				publicPath !== "" ||
				typeof chunkFilename !== "string"
			) {
				return false;
			}
			// the filename with this chunk's name, id and unique name; the other
			// placeholders hold no `:` (hashes, the extension) and stand in as `_`
			const filename = chunkFilename.replace(
				/\[([^\]]*)\]/g,
				/**
				 * @param {string} _ the placeholder with its brackets
				 * @param {string} placeholder the placeholder's name
				 * @returns {string} its value in the filename
				 */
				(_, placeholder) => {
					// `[name:3]` is the whole name, as TemplatedPathPlugin writes it
					const kind = placeholder.split(":", 1)[0];
					if (kind === "name" && c.name) return toFilenameSafeName(c.name);
					if (kind === "uniqueName" || kind === "uniquename") {
						return compilation.options.output.uniqueName || "_";
					}
					return kind === "name" || kind === "id" ? String(c.id) : "_";
				}
			);
			return SCHEME_LIKE_START_REGEXP.test(
				filename.replace(LEADING_SLASHES_REGEXP, "")
			);
		};

		/**
		 * @param {string} expr the URL expression
		 * @param {boolean} rooted whether the URL can start with slashes
		 * @param {boolean} schemeLike whether the URL can start like a scheme
		 * @returns {string} the URL, relative to the public path
		 */
		const relativeUrl = (expr, rooted, schemeLike) => {
			const url = rooted
				? `(${expr}).replace(${LEADING_SLASHES_REGEXP}, "")`
				: expr;
			return schemeLike
				? `(${url}).replace(${SCHEME_LIKE_START_REGEXP}, "./")`
				: url;
		};

		/**
		 * @param {Chunk} c the chunk
		 * @param {ChunkFilenameTemplate} chunkFilename the filename template for the chunk
		 * @returns {void}
		 */
		const addStaticUrl = (c, chunkFilename) => {
			/**
			 * @param {ChunkId} value a value
			 * @returns {string} string to put in quotes
			 */
			const unquotedStringify = (value) => {
				const str = `${value}`;
				if (str.length >= 5 && str === `${c.id}`) {
					// This is shorter and generates the same result
					return '" + chunkId + "';
				}
				const s = toJsStringLiteral(str);
				return s.slice(1, -1);
			};
			/**
			 * @param {string} value string
			 * @returns {HashWithLengthFunction} string to put in quotes with length
			 */
			const unquotedStringifyWithLength = (value) => (length) =>
				unquotedStringify(`${value}`.slice(0, length));
			const resolvedChunkFilename =
				typeof chunkFilename === "function"
					? chunkFilename({
							hash: fullHash,
							runtime: c.runtime,
							chunk: c,
							contentHashType: contentType
						})
					: chunkFilename;
			const chunkFilenameValue = renderFilename(resolvedChunkFilename);
			const staticChunkFilename = compilation.getPath(chunkFilenameValue, {
				hash: fullHashExpr,
				hashWithLength: fullHashWithLength,
				hashWithDigest: fullHashWithDigest,
				chunk: {
					id: unquotedStringify(forLoader(/** @type {ChunkId} */ (c.id))),
					hash: unquotedStringify(/** @type {string} */ (c.renderedHash)),
					hashWithLength: unquotedStringifyWithLength(
						/** @type {string} */ (c.renderedHash)
					),
					hashWithDigest: (digest, length) =>
						unquotedStringify(
							reEncode(/** @type {string} */ (c.hash), digest, length)
						),
					name: unquotedStringify(
						forLoader(
							c.name
								? toFilenameSafeName(c.name)
								: /** @type {ChunkId} */ (c.id)
						)
					),
					contentHash: {
						[contentType]: unquotedStringify(c.contentHash[contentType])
					},
					contentHashWithLength: {
						[contentType]: unquotedStringifyWithLength(
							c.contentHash[contentType]
						)
					},
					contentHashWithDigest: {
						[contentType]: (digest, length) =>
							unquotedStringify(
								reEncode(
									c.contentHashFull[contentType] || c.contentHash[contentType],
									digest,
									length
								)
							)
					}
				},
				contentHashType: contentType
			});
			const url = relativeUrl(
				dropDeadConcatOperand(staticChunkFilename),
				isRooted(c, resolvedChunkFilename),
				isSchemeLike(c, resolvedChunkFilename)
			);
			let set = staticUrls.get(url);
			if (set === undefined) {
				staticUrls.set(url, (set = new Set()));
			}
			set.add(c.id);
		};

		for (const [filename, chunks] of chunkFilenames) {
			if (filename !== dynamicFilename) {
				for (const c of chunks) addStaticUrl(c, filename);
			} else {
				for (const c of chunks) dynamicUrlChunks.add(c);
			}
		}

		const computedKey = runtimeTemplate.supportsComputedPropertyKey();
		/**
		 * An object literal for a `[chunkId]` lookup. A quoted `__proto__` key sets the
		 * prototype, so a chunk with that id needs a computed key. Where ids may be
		 * missing, a null prototype skips inherited keys.
		 * @param {[ChunkId | null, string][]} entries each chunk id and the code of its value
		 * @param {boolean} missing whether ids missing from the object are looked up
		 * @returns {string} the object literal
		 */
		const objectLiteral = (entries, missing) => {
			const nullProto =
				missing &&
				(computedKey || entries.every(([key]) => key !== "__proto__"));
			return `{${nullProto ? '"__proto__":null,' : ""}${entries
				.map(
					([key, value]) =>
						`${key === "__proto__" && computedKey ? '["__proto__"]' : toJsStringLiteral(key)}:${value}`
				)
				.join(",")}}`;
		};

		/**
		 * @param {(chunk: Chunk) => string | number} fn function from chunk to value
		 * @returns {string} code with static mapping of results of fn
		 */
		const createMap = (fn) => {
			/** @type {Record<ChunkId, ChunkId>} */
			const obj = Object.create(null);
			let useId = false;
			/** @type {ChunkId | undefined} */
			let lastKey;
			let entries = 0;
			for (const c of dynamicUrlChunks) {
				const value = fn(c);
				if (value === c.id) {
					useId = true;
				} else {
					obj[/** @type {ChunkId} */ (c.id)] = value;
					lastKey = /** @type {ChunkId} */ (c.id);
					entries++;
				}
			}
			if (entries === 0) return "chunkId";
			if (entries === 1) {
				return useId
					? `(chunkId === ${toJsStringLiteral(lastKey)} ? ${toJsStringLiteral(
							obj[/** @type {ChunkId} */ (lastKey)]
						)} : chunkId)`
					: toJsStringLiteral(obj[/** @type {ChunkId} */ (lastKey)]);
			}
			const literal = objectLiteral(
				Object.keys(obj).map((key) => [key, toJsStringLiteral(obj[key])]),
				useId
			);
			return useId ? `(${literal}[chunkId] || chunkId)` : `${literal}[chunkId]`;
		};

		/**
		 * @param {(chunk: Chunk) => string | number} fn function from chunk to value
		 * @returns {string} code with static mapping of results of fn for including in quoted string
		 */
		const mapExpr = (fn) => `" + ${createMap(fn)} + "`;

		/**
		 * @param {(chunk: Chunk) => string | number} fn function from chunk to value
		 * @returns {HashWithLengthFunction} function which generates code with static mapping of results of fn for including in quoted string for specific length
		 */
		const mapExprWithLength = (fn) => (length) =>
			`" + ${createMap((c) => `${fn(c)}`.slice(0, length))} + "`;

		const dynamicUrl =
			dynamicFilename &&
			compilation.getPath(renderFilename(dynamicFilename), {
				hash: fullHashExpr,
				hashWithLength: fullHashWithLength,
				hashWithDigest: fullHashWithDigest,
				chunk: {
					id: mapExpr((c) => forLoader(/** @type {ChunkId} */ (c.id))),
					hash: mapExpr((c) => /** @type {string} */ (c.renderedHash)),
					hashWithLength: mapExprWithLength(
						(c) => /** @type {string} */ (c.renderedHash)
					),
					hashWithDigest: (digest, length) =>
						mapExpr((c) =>
							reEncode(/** @type {string} */ (c.hash), digest, length)
						),
					name: mapExpr((c) =>
						forLoader(
							c.name
								? toFilenameSafeName(c.name)
								: /** @type {ChunkId} */ (c.id)
						)
					),
					contentHash: {
						[contentType]: mapExpr((c) => c.contentHash[contentType])
					},
					contentHashWithLength: {
						[contentType]: mapExprWithLength((c) => c.contentHash[contentType])
					},
					contentHashWithDigest: {
						[contentType]: (digest, length) =>
							mapExpr((c) =>
								reEncode(
									c.contentHashFull[contentType] || c.contentHash[contentType],
									digest,
									length
								)
							)
					}
				},
				contentHashType: contentType
			});
		const url =
			dynamicUrl &&
			relativeUrl(
				dropDeadConcatOperand(dynamicUrl),
				[...dynamicUrlChunks].some((c) =>
					isRooted(c, /** @type {ChunkFilenameTemplate} */ (dynamicFilename))
				),
				[...dynamicUrlChunks].some((c) =>
					isSchemeLike(
						c,
						/** @type {ChunkFilenameTemplate} */ (dynamicFilename)
					)
				)
			);

		const comment = `// This function allow to reference ${includedChunksMessages.join(
			" and "
		)}`;
		// Nothing to branch on, so the whole function is the template expression.
		// A chunk's name is written into string literals here, where the ESM fill
		// pass would read a reserved name it spells; its `@` gets an escape.
		if (staticUrls.size === 0) {
			return escapeReservedNames(
				Template.asString([
					comment,
					// `url` is `undefined` when no chunk contributes a filename; the
					// function then returns `undefined`, as it did before.
					`${global} = ${runtimeTemplate.returningFunction(
						`${url}`,
						"chunkId"
					)};`
				]),
				"\\u0040"
			);
		}
		return escapeReservedNames(
			Template.asString([
				comment,
				`${global} = ${runtimeTemplate.basicFunction("chunkId", [
					"// return url for filenames not based on template",
					// it minimizes to `x===1?"...":x===2?"...":"..."`
					Template.asString(
						Array.from(staticUrls, ([url, ids]) => {
							const condition =
								ids.size === 1
									? `chunkId === ${toJsStringLiteral(first(ids))}`
									: `${objectLiteral(
											Array.from(ids, (id) => [id, "1"]),
											true
										)}[chunkId]`;
							return `if (${condition}) return ${url};`;
						})
					),
					"// return url for filenames based on template",
					`return ${url};`
				])};`
			]),
			"\\u0040"
		);
	}
}

module.exports = GetChunkFilenameRuntimeModule;
