/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const createHash = require("../util/createHash");
const memoize = require("../util/memoize");

const getMatchGlobCondition = memoize(
	() => require("../util/globUtils").matchGlobCondition
);

/** @import { GlobCondition, HashDigest, HashFunction } from "../../declarations/WebpackOptions.js" */
/** @import ChunkGraph from "../graph/ChunkGraph.js" */
/** @import Module from "../module/Module.js" */
/** @import RequestShortener from "../util/RequestShortener.js" */

/** @typedef {(str: string) => boolean} MatcherFn */
/** @typedef {string | RegExp | MatcherFn | GlobCondition | (string | RegExp | MatcherFn | GlobCondition)[]} Matcher */
/** @typedef {{ test?: Matcher, include?: Matcher, exclude?: Matcher }} MatchObject */

/** @type {string} */
const DEFAULT_MODULE_FILENAME_TEMPLATE = "webpack://[namespace]/[resourcePath]";
/** @type {string} */
const DEFAULT_FALLBACK_MODULE_FILENAME_TEMPLATE =
	"webpack://[namespace]/[resourcePath]?[hash]";

// TODO in the next major release: consider removing these
/** @type {string} */
const ALL_LOADERS_RESOURCE = "[all-loaders][resource]";
const REGEXP_ALL_LOADERS_RESOURCE = /\[all-?loaders\]\[resource\]/gi;
/** @type {string} */
const LOADERS_RESOURCE = "[loaders][resource]";
const REGEXP_LOADERS_RESOURCE = /\[loaders\]\[resource\]/gi;
/** @type {string} */
const RESOURCE = "[resource]";
const REGEXP_RESOURCE = /\[resource\]/gi;
/** @type {string} */
const ABSOLUTE_RESOURCE_PATH = "[absolute-resource-path]";
// cSpell:words olute
const REGEXP_ABSOLUTE_RESOURCE_PATH = /\[abs(olute)?-?resource-?path\]/gi;
/** @type {string} */
const RESOURCE_PATH = "[resource-path]";
const REGEXP_RESOURCE_PATH = /\[resource-?path\]/gi;
/** @type {string} */
const ALL_LOADERS = "[all-loaders]";
const REGEXP_ALL_LOADERS = /\[all-?loaders\]/gi;
/** @type {string} */
const LOADERS = "[loaders]";
const REGEXP_LOADERS = /\[loaders\]/gi;
/** @type {string} */
const QUERY = "[query]";
const REGEXP_QUERY = /\[query\]/gi;
/** @type {string} */
const ID = "[id]";
const REGEXP_ID = /\[id\]/gi;
/** @type {string} */
const HASH = "[hash]";
const REGEXP_HASH = /\[hash\]/gi;
/** @type {string} */
const NAMESPACE = "[namespace]";
const REGEXP_NAMESPACE = /\[namespace\]/gi;

/** @typedef {() => string} ReturnStringCallback */

/**
 * Returns a function that returns the part of the string after the token
 * @param {ReturnStringCallback} strFn the function to get the string
 * @param {string} token the token to search for
 * @returns {ReturnStringCallback} a function that returns the part of the string after the token
 */
const getAfter = (strFn, token) => () => {
	const str = strFn();
	const idx = str.indexOf(token);
	return idx < 0 ? "" : str.slice(idx);
};

/**
 * Returns a function that returns the part of the string before the token
 * @param {ReturnStringCallback} strFn the function to get the string
 * @param {string} token the token to search for
 * @returns {ReturnStringCallback} a function that returns the part of the string before the token
 */
const getBefore = (strFn, token) => () => {
	const str = strFn();
	const idx = str.lastIndexOf(token);
	return idx < 0 ? "" : str.slice(0, idx);
};

/**
 * Returns a function that returns a hash of the string
 * @param {ReturnStringCallback} strFn the function to get the string
 * @param {HashFunction} hashFunction the hash function to use
 * @param {HashDigest=} hashDigest the encoding of the digest
 * @param {string=} hashSalt the salt to hash first
 * @returns {ReturnStringCallback} a function that returns the hash of the string
 */
const getHash = (strFn, hashFunction, hashDigest, hashSalt) => () => {
	const hash = createHash(hashFunction);
	if (hashSalt) hash.update(hashSalt);
	hash.update(strFn());
	/** @type {string} */
	const digest = hash.digest(hashDigest || "hex");
	return digest.slice(0, 4);
};

/**
 * Returns the lazy access object.
 * @template T
 * Returns a lazy object. The object is lazy in the sense that the properties are
 * only evaluated when they are accessed. This is only obtained by setting a function as the value for each key.
 * @param {Record<string, () => T>} obj the object to convert to a lazy access object
 * @returns {Record<string, T>} the lazy access object
 */
const lazyObject = (obj) => {
	/** @type {Record<string, T>} */
	const newObj = {};
	for (const key of Object.keys(obj)) {
		const fn = obj[key];
		/** @type {TypedPropertyDescriptor<T>} */
		const lazyDescriptor = {
			get: () => fn(),
			/**
			 * @param {T} v value replacing the lazy getter
			 */
			set: (v) => {
				/** @type {TypedPropertyDescriptor<T>} */
				const valueDescriptor = {
					value: v,
					enumerable: true,
					writable: true
				};
				Object.defineProperty(newObj, key, valueDescriptor);
			},
			enumerable: true,
			configurable: true
		};
		Object.defineProperty(newObj, key, lazyDescriptor);
	}
	return newObj;
};

const SQUARE_BRACKET_TAG_REGEXP = /\[\\*([\w-]+)\\*\]/g;
/**
 * Defines the module filename template context type used by this module.
 * @typedef {object} ModuleFilenameTemplateContext
 * @property {string} identifier the identifier of the module
 * @property {string} shortIdentifier the shortened identifier of the module
 * @property {string} resource the resource of the module request
 * @property {string} resourcePath the resource path of the module request
 * @property {string} absoluteResourcePath the absolute resource path of the module request
 * @property {string} loaders the loaders of the module request
 * @property {string} allLoaders the all loaders of the module request
 * @property {string} query the query of the module identifier
 * @property {string} moduleId the module id of the module
 * @property {string} hash the hash of the module identifier
 * @property {string} namespace the module namespace
 */
/** @typedef {((context: ModuleFilenameTemplateContext) => string)} ModuleFilenameTemplateFunction */
/** @typedef {string | ModuleFilenameTemplateFunction} ModuleFilenameTemplate */

/**
 * Returns the filename.
 * @param {Module | string} module the module
 * @param {{ namespace?: string, moduleFilenameTemplate?: ModuleFilenameTemplate }} options options
 * @param {{ requestShortener: RequestShortener, chunkGraph: ChunkGraph, hashFunction: HashFunction, hashDigest?: HashDigest, hashSalt?: string }} contextInfo context info
 * @returns {string} the filename
 */
const createFilename = (
	// eslint-disable-next-line default-param-last
	module = "",
	options,
	{ requestShortener, chunkGraph, hashFunction, hashDigest, hashSalt }
) => {
	const opts = {
		namespace: "",
		moduleFilenameTemplate: "",
		...(typeof options === "object"
			? options
			: {
					moduleFilenameTemplate: options
				})
	};

	/** @type {ReturnStringCallback} */
	let shortIdentifier;
	/** @type {ReturnStringCallback} */
	let identifier;
	/** @type {ReturnStringCallback} */
	let resourceIdentifier;
	/** @type {ReturnStringCallback} */
	let moduleId;
	/** @type {ReturnStringCallback} */
	let absoluteResourcePath;

	if (typeof module === "string") {
		shortIdentifier =
			/** @type {ReturnStringCallback} */
			(memoize(() => requestShortener.shorten(module)));
		identifier = shortIdentifier;
		resourceIdentifier = shortIdentifier;
		moduleId = () => "";
		absoluteResourcePath = () =>
			/** @type {string} */ (module.split("!").pop());
	} else {
		shortIdentifier = memoize(() =>
			module.readableIdentifier(requestShortener)
		);
		identifier =
			/** @type {ReturnStringCallback} */
			(memoize(() => requestShortener.shorten(module.identifier())));
		// `[resource]` and `[loaders]` must stay request paths: a subclass's
		// readable identifier may carry display-only decorations (e.g. CssModule's
		// `css ` prefix)
		resourceIdentifier = memoize(() =>
			module.is("normal")
				? /** @type {string} */ (requestShortener.shorten(module.userRequest))
				: module.readableIdentifier(requestShortener)
		);
		moduleId =
			/** @type {ReturnStringCallback} */
			(() => chunkGraph.getModuleId(module));
		absoluteResourcePath = () =>
			module.is("normal")
				? module.resource
				: /** @type {string} */ (module.identifier().split("!").pop());
	}
	const hash = getHash(identifier, hashFunction, hashDigest, hashSalt);
	const resource =
		/** @type {ReturnStringCallback} */
		(memoize(() => resourceIdentifier().split("!").pop()));

	const loaders = getBefore(resourceIdentifier, "!");
	const allLoaders = getBefore(identifier, "!");
	const query = getAfter(resource, "?");
	const resourcePath = () => {
		const q = query().length;
		return q === 0 ? resource() : resource().slice(0, -q);
	};
	if (typeof opts.moduleFilenameTemplate === "function") {
		return opts.moduleFilenameTemplate(
			/** @type {ModuleFilenameTemplateContext} */
			(
				lazyObject({
					identifier,
					shortIdentifier,
					resource,
					resourcePath: memoize(resourcePath),
					absoluteResourcePath: memoize(absoluteResourcePath),
					loaders: memoize(loaders),
					allLoaders: memoize(allLoaders),
					query: memoize(query),
					moduleId: memoize(moduleId),
					hash: memoize(hash),
					namespace: () => opts.namespace
				})
			)
		);
	}

	// TODO in the next major release: consider removing alternatives without dashes
	/** @type {Map<string, () => string>} */
	const replacements = new Map([
		["identifier", identifier],
		["short-identifier", shortIdentifier],
		["resource", resource],
		["resource-path", resourcePath],
		// cSpell:words resourcepath
		["resourcepath", resourcePath],
		["absolute-resource-path", absoluteResourcePath],
		["abs-resource-path", absoluteResourcePath],
		// cSpell:words absoluteresource
		["absoluteresource-path", absoluteResourcePath],
		// cSpell:words absresource
		["absresource-path", absoluteResourcePath],
		// cSpell:words resourcepath
		["absolute-resourcepath", absoluteResourcePath],
		// cSpell:words resourcepath
		["abs-resourcepath", absoluteResourcePath],
		// cSpell:words absoluteresourcepath
		["absoluteresourcepath", absoluteResourcePath],
		// cSpell:words absresourcepath
		["absresourcepath", absoluteResourcePath],
		["all-loaders", allLoaders],
		// cSpell:words allloaders
		["allloaders", allLoaders],
		["loaders", loaders],
		["query", query],
		["id", moduleId],
		["hash", hash],
		["namespace", () => opts.namespace]
	]);

	// TODO in the next major release: consider removing weird double placeholders
	return opts.moduleFilenameTemplate
		.replace(REGEXP_ALL_LOADERS_RESOURCE, "[identifier]")
		.replace(REGEXP_LOADERS_RESOURCE, "[short-identifier]")
		.replace(
			SQUARE_BRACKET_TAG_REGEXP,
			/**
			 * @param {string} match the whole tag
			 * @param {string} content the tag name
			 * @returns {string} the replacement
			 */
			(match, content) => {
				if (content.length + 2 === match.length) {
					const replacement = replacements.get(content.toLowerCase());
					if (replacement !== undefined) {
						return replacement();
					}
				} else if (match.startsWith("[\\") && match.endsWith("\\]")) {
					return `[${match.slice(2, -2)}]`;
				}
				return match;
			}
		);
};

/**
 * Replaces duplicate items in an array with new values generated by a callback function.
 * The callback function is called with the duplicate item, the index of the duplicate item, and the number of times the item has been replaced.
 * The callback function should return the new value for the duplicate item.
 * @template T
 * @param {T[]} array the array with duplicates to be replaced
 * @param {(duplicateItem: T, duplicateItemIndex: number, numberOfTimesReplaced: number) => T} fn callback function to generate new values for the duplicate items
 * @param {(firstIndex: number, nextIndex: number) => number=} comparator optional comparator of two duplicates' indexes in `array`; the duplicate it sorts first keeps its value
 * @returns {T[]} the array with duplicates replaced
 * @example
 * ```js
 * const array = ["a", "b", "c", "a", "b", "a"];
 * const result = ModuleFilenameHelpers.replaceDuplicates(array, (item, index, count) => `${item}-${count}`);
 * // result: ["a-1", "b-1", "c", "a-2", "b-2", "a-3"]
 * ```
 */
const replaceDuplicates = (array, fn, comparator) => {
	/** @type {Record<string, number[]>} */
	const countMap = Object.create(null);
	/** @type {Record<string, number>} */
	const posMap = Object.create(null);

	for (const [idx, item] of array.entries()) {
		countMap[/** @type {string} */ (item)] =
			countMap[/** @type {string} */ (item)] || [];
		countMap[/** @type {string} */ (item)].push(idx);
		posMap[/** @type {string} */ (item)] = 0;
	}
	if (comparator) {
		for (const item of Object.keys(countMap)) {
			countMap[item].sort(comparator);
		}
	}
	return array.map((item, i) => {
		if (countMap[/** @type {string} */ (item)].length > 1) {
			if (comparator && countMap[/** @type {string} */ (item)][0] === i) {
				return item;
			}
			return fn(item, i, posMap[/** @type {string} */ (item)]++);
		}
		return item;
	});
};

/**
 * Tests if a string matches a RegExp or an array of RegExp.
 * @param {string} str string to test
 * @param {Matcher} test value which will be used to match against the string
 * @returns {boolean} true, when the RegExp matches
 * @example
 * ```js
 * ModuleFilenameHelpers.matchPart("foo.js", "foo"); // true
 * ModuleFilenameHelpers.matchPart("foo.js", "foo.js"); // true
 * ModuleFilenameHelpers.matchPart("foo.js", "foo."); // true
 * ModuleFilenameHelpers.matchPart("foo.js", "foo*"); // false
 * ModuleFilenameHelpers.matchPart("foo.js", "foo.*"); // false
 * ModuleFilenameHelpers.matchPart("foo.js", /^foo/); // true
 * ModuleFilenameHelpers.matchPart("foo.js", [/^foo/, "bar"]); // true
 * ModuleFilenameHelpers.matchPart("foo.js", [/^foo/, "bar"]); // true
 * ModuleFilenameHelpers.matchPart("foo.js", [/^foo/, /^bar/]); // true
 * ModuleFilenameHelpers.matchPart("foo.js", [/^baz/, /^bar/]); // false
 * ```
 */
const matchPart = (str, test) => {
	if (!test) return true;
	if (test instanceof RegExp) {
		if (test.global || test.sticky) test.lastIndex = 0;
		return test.test(str);
	} else if (typeof test === "string") {
		return str.startsWith(test);
	} else if (typeof test === "function") {
		return test(str);
	} else if (!Array.isArray(test)) {
		return getMatchGlobCondition()(test, str);
	}

	return test.some((test) => matchPart(str, test));
};

/**
 * Tests if a string matches a match object. The match object can have the following properties:
 * - `test`: a RegExp or an array of RegExp
 * - `include`: a RegExp or an array of RegExp
 * - `exclude`: a RegExp or an array of RegExp
 *
 * The `test` property is tested first, then `include` and then `exclude`.
 * @param {MatchObject} obj a match object to test against the string
 * @param {string} str string to test against the matching object
 * @returns {boolean} true, when the object matches
 * @example
 * ```js
 * ModuleFilenameHelpers.matchObject({ test: "foo.js" }, "foo.js"); // true
 * ModuleFilenameHelpers.matchObject({ test: /^foo/ }, "foo.js"); // true
 * ModuleFilenameHelpers.matchObject({ test: [/^foo/, "bar"] }, "foo.js"); // true
 * ModuleFilenameHelpers.matchObject({ test: [/^foo/, "bar"] }, "baz.js"); // false
 * ModuleFilenameHelpers.matchObject({ include: "foo.js" }, "foo.js"); // true
 * ModuleFilenameHelpers.matchObject({ include: "foo.js" }, "bar.js"); // false
 * ModuleFilenameHelpers.matchObject({ include: /^foo/ }, "foo.js"); // true
 * ModuleFilenameHelpers.matchObject({ include: [/^foo/, "bar"] }, "foo.js"); // true
 * ModuleFilenameHelpers.matchObject({ include: [/^foo/, "bar"] }, "baz.js"); // false
 * ModuleFilenameHelpers.matchObject({ exclude: "foo.js" }, "foo.js"); // false
 * ModuleFilenameHelpers.matchObject({ exclude: [/^foo/, "bar"] }, "foo.js"); // false
 * ```
 */
const matchObject = (obj, str) => {
	if (obj.test && !matchPart(str, obj.test)) {
		return false;
	}
	if (obj.include && !matchPart(str, obj.include)) {
		return false;
	}
	if (obj.exclude && matchPart(str, obj.exclude)) {
		return false;
	}
	return true;
};

module.exports.ABSOLUTE_RESOURCE_PATH = ABSOLUTE_RESOURCE_PATH;
module.exports.ALL_LOADERS = ALL_LOADERS;
module.exports.ALL_LOADERS_RESOURCE = ALL_LOADERS_RESOURCE;
module.exports.DEFAULT_FALLBACK_MODULE_FILENAME_TEMPLATE =
	DEFAULT_FALLBACK_MODULE_FILENAME_TEMPLATE;
module.exports.DEFAULT_MODULE_FILENAME_TEMPLATE =
	DEFAULT_MODULE_FILENAME_TEMPLATE;
module.exports.HASH = HASH;
module.exports.ID = ID;
module.exports.LOADERS = LOADERS;
module.exports.LOADERS_RESOURCE = LOADERS_RESOURCE;
module.exports.NAMESPACE = NAMESPACE;
module.exports.QUERY = QUERY;
module.exports.REGEXP_ABSOLUTE_RESOURCE_PATH = REGEXP_ABSOLUTE_RESOURCE_PATH;
module.exports.REGEXP_ALL_LOADERS = REGEXP_ALL_LOADERS;
module.exports.REGEXP_ALL_LOADERS_RESOURCE = REGEXP_ALL_LOADERS_RESOURCE;
module.exports.REGEXP_HASH = REGEXP_HASH;
module.exports.REGEXP_ID = REGEXP_ID;
module.exports.REGEXP_LOADERS = REGEXP_LOADERS;
module.exports.REGEXP_LOADERS_RESOURCE = REGEXP_LOADERS_RESOURCE;
module.exports.REGEXP_NAMESPACE = REGEXP_NAMESPACE;
module.exports.REGEXP_QUERY = REGEXP_QUERY;
module.exports.REGEXP_RESOURCE = REGEXP_RESOURCE;
module.exports.REGEXP_RESOURCE_PATH = REGEXP_RESOURCE_PATH;
module.exports.RESOURCE = RESOURCE;
module.exports.RESOURCE_PATH = RESOURCE_PATH;
module.exports.createFilename = createFilename;
module.exports.matchObject = matchObject;
module.exports.matchPart = matchPart;
module.exports.replaceDuplicates = replaceDuplicates;
