/*
	MIT License https://www.opensource.org/licenses/mit-license.php
*/

"use strict";

const createHash = require("../util/createHash");

/** @import Compilation from "../Compilation.js" */
/** @import Compiler from "../Compiler.js" */
/** @import { HashFunction } from "../../declarations/WebpackOptions.js" */

/** @typedef {EXPECTED_OBJECT | (() => EXPECTED_OBJECT)} SchemaRef */
/** @typedef {string | null | undefined | EXPECTED_OBJECT} RawOptions */

/**
 * @typedef {object} ValidatedKeys
 * @property {Set<string>} keys content keys of schema and options pairs that passed
 * @property {boolean} changed whether keys were added since the last store
 */

/**
 * @typedef {object} OptionsMemo
 * @property {WeakSet<EXPECTED_OBJECT>} objects option objects that passed
 * @property {Set<string | null | undefined>} primitives option strings (or none) that passed
 */

// Options built per module (e.g. a path in them) could grow the set without
// end, so past this many the set keeps what it has
const MAX_KEYS = 4096;
// Deeper or bigger options are rare and costly to key, so they are validated
const MAX_DEPTH = 32;
const MAX_NODES = 10000;

/** @type {WeakMap<Compiler, ValidatedKeys>} */
const compilerKeys = new WeakMap();
/** @type {WeakMap<Compilation, WeakMap<SchemaRef, OptionsMemo>>} */
const compilationMemos = new WeakMap();
/** @type {WeakMap<EXPECTED_OBJECT, Map<HashFunction, string | null>>} */
const schemaDigests = new WeakMap();

/**
 * Returns the content keys validated by a compiler, shared by its child compilers.
 * @param {Compiler} compiler compiler
 * @returns {ValidatedKeys} validated keys
 */
const getValidatedKeys = (compiler) => {
	const root = compiler.root;
	let entry = compilerKeys.get(root);
	if (entry === undefined) {
		entry = { keys: new Set(), changed: false };
		compilerKeys.set(root, entry);
	}
	return entry;
};

/**
 * Serializes plain JSON data; anything else (functions, RegExps, class
 * instances, cycles) gives `undefined` since JSON would drop or change it
 * and two different values could get one key.
 * @param {unknown} value value
 * @returns {string | undefined} JSON, when the value is plain data
 */
const toJson = (value) => {
	let nodes = 0;
	/** @type {unknown[]} */
	const path = [];
	/**
	 * @param {unknown} value value
	 * @returns {string | undefined} JSON
	 */
	const walk = (value) => {
		if (++nodes > MAX_NODES) return;
		switch (typeof value) {
			case "string":
			case "boolean":
				return JSON.stringify(value);
			// not JSON, but keys are only hashed, and a schema can tell a key
			// set to `undefined` from a missing one
			case "undefined":
				return "undefined";
			case "number":
				return Number.isFinite(value) ? JSON.stringify(value) : undefined;
			case "object": {
				if (value === null) return "null";
				if (path.length >= MAX_DEPTH || path.includes(value)) return;
				const isArray = Array.isArray(value);
				if (!isArray) {
					const proto = Object.getPrototypeOf(value);
					if (proto !== Object.prototype && proto !== null) return;
				}
				path.push(value);
				let result = isArray ? "[" : "{";
				let first = true;
				if (isArray) {
					for (const item of /** @type {unknown[]} */ (value)) {
						const json = walk(item);
						if (json === undefined) return;
						result += first ? json : `,${json}`;
						first = false;
					}
				} else {
					if (Object.getOwnPropertySymbols(value).length > 0) return;
					for (const key of Object.keys(value)) {
						const json = walk(
							/** @type {Record<string, unknown>} */ (value)[key]
						);
						if (json === undefined) return;
						result += `${first ? "" : ","}${JSON.stringify(key)}:${json}`;
						first = false;
					}
				}
				path.pop();
				return `${result}${isArray ? "]" : "}"}`;
			}
		}
	};
	return walk(value);
};

/**
 * @param {string} json JSON
 * @param {HashFunction} hashFunction `output.hashFunction`
 * @returns {string} digest
 */
const hash = (json, hashFunction) => {
	const h = createHash(hashFunction);
	h.update(json);
	return /** @type {string} */ (h.digest("hex"));
};

/**
 * @param {EXPECTED_OBJECT} value schema
 * @param {HashFunction} hashFunction `output.hashFunction`
 * @returns {string | undefined} digest of its content, when it is plain data
 */
const digestObject = (value, hashFunction) => {
	let digests = schemaDigests.get(value);
	if (digests === undefined) {
		digests = new Map();
		schemaDigests.set(value, digests);
	}
	let digest = digests.get(hashFunction);
	if (digest === undefined) {
		const json = toJson(value);
		digest = json === undefined ? null : hash(json, hashFunction);
		digests.set(hashFunction, digest);
	}
	return digest === null ? undefined : digest;
};

/**
 * Returns a key for the content of a schema and the options it validates, the
 * same in every run for the same data.
 * @param {EXPECTED_OBJECT} schema resolved schema
 * @param {EXPECTED_OBJECT} options parsed options
 * @param {HashFunction} hashFunction `output.hashFunction`
 * @returns {string | undefined} key, when both are plain data
 */
const getValidationKey = (schema, options, hashFunction) => {
	const schemaDigest = digestObject(schema, hashFunction);
	if (schemaDigest === undefined) return;
	// options are keyed once per compilation (then by identity), so a change to
	// them between compilations is seen, unlike for the schema of a loader
	const json = toJson(options);
	if (json === undefined) return;
	const optionsDigest = hash(json, hashFunction);
	return `${schemaDigest}:${optionsDigest}`;
};

/**
 * @param {Compilation} compilation compilation
 * @param {SchemaRef} schema schema as the loader passed it
 * @returns {OptionsMemo} options that passed this schema in the compilation
 */
const getOptionsMemo = (compilation, schema) => {
	let memos = compilationMemos.get(compilation);
	if (memos === undefined) {
		memos = new WeakMap();
		compilationMemos.set(compilation, memos);
	}
	let memo = memos.get(schema);
	if (memo === undefined) {
		memo = { objects: new WeakSet(), primitives: new Set() };
		memos.set(schema, memo);
	}
	return memo;
};

/**
 * Validates loader options once per distinct schema and options: within a
 * compilation by identity, across compilations and (with a persistent cache)
 * across runs by content.
 * @param {Compilation} compilation compilation
 * @param {SchemaRef} schema schema as the loader passed it
 * @param {RawOptions} rawOptions options as the loader was given them
 * @param {EXPECTED_OBJECT} options parsed options
 * @param {(schema: EXPECTED_OBJECT) => void} validate validates the options, throws when invalid
 * @returns {void}
 */
const validateLoaderOptions = (
	compilation,
	schema,
	rawOptions,
	options,
	validate
) => {
	const memo = getOptionsMemo(compilation, schema);
	if (
		typeof rawOptions === "object" && rawOptions !== null
			? memo.objects.has(rawOptions)
			: memo.primitives.has(rawOptions)
	) {
		return;
	}
	const resolvedSchema = typeof schema === "function" ? schema() : schema;
	const validated = getValidatedKeys(compilation.compiler);
	const key = getValidationKey(
		resolvedSchema,
		options,
		compilation.outputOptions.hashFunction
	);
	if (key === undefined || !validated.keys.has(key)) {
		validate(resolvedSchema);
		if (key !== undefined && validated.keys.size < MAX_KEYS) {
			validated.keys.add(key);
			validated.changed = true;
		}
	}
	if (typeof rawOptions === "object" && rawOptions !== null) {
		memo.objects.add(rawOptions);
	} else {
		memo.primitives.add(rawOptions);
	}
};

module.exports.MAX_KEYS = MAX_KEYS;
module.exports.getValidatedKeys = getValidatedKeys;
module.exports.getValidationKey = getValidationKey;
module.exports.validateLoaderOptions = validateLoaderOptions;
