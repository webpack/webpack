/*
	MIT License https://www.opensource.org/licenses/mit-license.php
*/

"use strict";

const createHash = require("../util/createHash");

/** @import Compilation from "../Compilation.js" */
/** @import Compiler from "../Compiler.js" */
/** @import { HashFunction } from "../../declarations/WebpackOptions.js" */
/** @import { validate } from "schema-utils" */

/** @typedef {Parameters<typeof validate>[0]} Schema */
/** @typedef {Schema | (() => Schema)} SchemaRef */

/**
 * @typedef {object} ValidatedKeys
 * @property {Set<string>} keys content keys of schema and options pairs that passed
 * @property {boolean} changed whether keys were added since the last store
 */

// Options built per module (e.g. a path in them) could grow the set without
// end, so past this many the set keeps what it has
const MAX_KEYS = 4096;
// Deeper or bigger options are rare and costly to key, so they are validated
const MAX_DEPTH = 32;
const MAX_NODES = 10000;

/** @type {WeakMap<Compiler, ValidatedKeys>} */
const compilerKeys = new WeakMap();
/** @type {WeakMap<Schema, Map<HashFunction, string | null>>} */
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
 * Serializes plain data. Anything else gives `undefined`, as JSON would drop
 * or change it and two different values could get one key: functions,
 * RegExps, class instances, cycles, accessors and non-enumerable or symbol
 * properties, array holes and extra array properties.
 * @template V
 * @param {V} value value
 * @returns {string | undefined} JSON, when the value is plain data
 */
const toJson = (value) => {
	let nodes = 0;
	/**
	 * @template W
	 * @param {W} value value
	 * @param {number} depth depth of the value, which also ends a cycle
	 * @returns {string | undefined} JSON
	 */
	const walk = (value, depth) => {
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
				if (depth >= MAX_DEPTH) return;
				const isArray = Array.isArray(value);
				const proto = Object.getPrototypeOf(value);
				if (
					proto !== null &&
					proto !== (isArray ? Array.prototype : Object.prototype)
				) {
					return;
				}
				const ownKeys = Reflect.ownKeys(value);
				// an array has its indexes and `length`, and is read by index, not
				// by an iterator it may replace
				if (isArray && ownKeys.length !== value.length + 1) return;
				const keys = isArray
					? Array.from({ length: value.length }, (_, i) => `${i}`)
					: ownKeys;
				/** @type {string[]} */
				const items = [];
				for (const key of keys) {
					if (typeof key !== "string") return;
					const descriptor = Object.getOwnPropertyDescriptor(value, key);
					// a getter may answer the validator differently
					if (
						!descriptor ||
						!descriptor.enumerable ||
						!("value" in descriptor)
					) {
						return;
					}
					const json = walk(
						/** @type {W[keyof W]} */ (descriptor.value),
						depth + 1
					);
					if (json === undefined) return;
					items.push(isArray ? json : `${JSON.stringify(key)}:${json}`);
				}
				return isArray ? `[${items}]` : `{${items}}`;
			}
		}
	};
	return walk(value, 0);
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
 * @param {Schema} value schema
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
 * @template O
 * @param {Schema} schema resolved schema
 * @param {O} options parsed options
 * @param {HashFunction} hashFunction `output.hashFunction`
 * @returns {string | undefined} key, when both are plain data
 */
const getValidationKey = (schema, options, hashFunction) => {
	const schemaDigest = digestObject(schema, hashFunction);
	if (schemaDigest === undefined) return;
	// options are keyed on every call, as a loader may change them, while a
	// loader's schema is digested once
	const json = toJson(options);
	if (json === undefined) return;
	const optionsDigest = hash(json, hashFunction);
	return `${schemaDigest}:${optionsDigest}`;
};

/**
 * Validates loader options once per distinct schema and options content in a
 * compiler and, with a persistent cache, across runs. Options are keyed on
 * every call, as a loader may change them between calls.
 * @template O
 * @param {Compilation} compilation compilation
 * @param {SchemaRef} schema schema as the loader passed it
 * @param {O} options parsed options
 * @param {(schema: Schema) => void} validate validates the options, throws when invalid
 * @returns {void}
 */
const validateLoaderOptions = (compilation, schema, options, validate) => {
	const resolvedSchema = typeof schema === "function" ? schema() : schema;
	const validated = getValidatedKeys(compilation.compiler);
	const key = getValidationKey(
		resolvedSchema,
		options,
		compilation.options.output.hashFunction
	);
	if (key !== undefined && validated.keys.has(key)) return;
	validate(resolvedSchema);
	if (key !== undefined && validated.keys.size < MAX_KEYS) {
		validated.keys.add(key);
		validated.changed = true;
	}
};

module.exports.MAX_KEYS = MAX_KEYS;
module.exports.getValidatedKeys = getValidatedKeys;
module.exports.getValidationKey = getValidationKey;
module.exports.validateLoaderOptions = validateLoaderOptions;
