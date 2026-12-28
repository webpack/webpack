/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { compareIds, compareNumbers } = require("../util/comparators");
const identifierUtils = require("../util/identifier");

/** @import Chunk from "../graph/Chunk.js" */
/** @import { ModuleId } from "../graph/ChunkGraph.js" */
/** @import Compiler from "../Compiler.js" */
/** @import Module from "../module/Module.js" */

/**
 * Defines the records chunks type used by this module.
 * @typedef {object} RecordsChunks
 * @property {Record<string, number>=} byName
 * @property {Record<string, number>=} bySource
 * @property {number[]=} usedIds
 */

/**
 * Defines the records modules type used by this module.
 * @typedef {object} RecordsModules
 * @property {Record<string, ModuleId>=} byIdentifier
 * @property {ModuleId[]=} usedIds
 */

/**
 * Defines the records type used by this module.
 * @typedef {object} Records
 * @property {RecordsChunks=} chunks
 * @property {RecordsModules=} modules
 */

/**
 * Defines the record ids plugin options type used by this module.
 * @typedef {object} RecordIdsPluginOptions
 * @property {boolean=} portableIds true, when ids need to be portable
 */

/** @typedef {Set<number>} UsedIds */

const PLUGIN_NAME = "RecordIdsPlugin";

const CC_DIGIT_ZERO = 48;
const CC_DIGIT_NINE = 57;
const CC_UPPER_A = 65;
const CC_UPPER_Z = 90;
const CC_LOWER_A = 97;
const CC_LOWER_Z = 122;
const CC_UNDERSCORE = 95;
const CC_DOLLAR = 36;

/**
 * Whether a string id is one deterministic ids hash to, made of letters,
 * digits, `_` and `$` and opening with no digit, unlike a module's path.
 * @param {string} id a module id
 * @returns {boolean} true for a hashed id
 */
const isHashedId = (id) => {
	if (id.length === 0) return false;
	for (let i = 0; i < id.length; i++) {
		const code = id.charCodeAt(i);
		const isLetter =
			(code >= CC_UPPER_A && code <= CC_UPPER_Z) ||
			(code >= CC_LOWER_A && code <= CC_LOWER_Z) ||
			code === CC_UNDERSCORE ||
			code === CC_DOLLAR;
		const isDigit = code >= CC_DIGIT_ZERO && code <= CC_DIGIT_NINE;
		if (!isLetter && (i === 0 || !isDigit)) return false;
	}
	return true;
};

class RecordIdsPlugin {
	/**
	 * Creates an instance of RecordIdsPlugin.
	 * @param {RecordIdsPluginOptions=} options object
	 */
	constructor(options) {
		/** @type {RecordIdsPluginOptions} */
		this.options = options || {};
	}

	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Compiler} compiler the Compiler
	 * @returns {void}
	 */
	apply(compiler) {
		const portableIds = this.options.portableIds;

		const makePathsRelative =
			identifierUtils.makePathsRelative.bindContextCache(
				compiler.context,
				compiler.root
			);

		/**
		 * Gets module identifier.
		 * @param {Module} module the module
		 * @returns {string} the (portable) identifier
		 */
		const getModuleIdentifier = (module) => {
			if (portableIds) {
				return makePathsRelative(module.identifier());
			}
			return module.identifier();
		};

		compiler.hooks.compilation.tap(PLUGIN_NAME, (compilation) => {
			compilation.hooks.recordModules.tap(PLUGIN_NAME, (modules, records) => {
				const chunkGraph = compilation.chunkGraph;
				if (!records.modules) records.modules = {};
				if (!records.modules.byIdentifier) records.modules.byIdentifier = {};
				/** @type {Set<ModuleId>} */
				const usedIds = new Set();
				for (const module of modules) {
					const moduleId = chunkGraph.getModuleId(module);
					// A named id follows its module's path, so it needs no record.
					if (
						typeof moduleId !== "number" &&
						(typeof moduleId !== "string" || !isHashedId(moduleId))
					) {
						continue;
					}
					const identifier = getModuleIdentifier(module);
					records.modules.byIdentifier[identifier] = moduleId;
					usedIds.add(moduleId);
				}
				records.modules.usedIds = [...usedIds].sort(compareIds);
			});
			compilation.hooks.reviveModules.tap(PLUGIN_NAME, (modules, records) => {
				if (!records.modules) return;
				// Named ids record nothing: skip the lookup of every module.
				if (
					records.modules.byIdentifier &&
					Object.keys(records.modules.byIdentifier).length > 0
				) {
					const chunkGraph = compilation.chunkGraph;
					/** @type {Set<ModuleId>} */
					const usedIds = new Set();
					for (const module of modules) {
						const moduleId = chunkGraph.getModuleId(module);
						if (moduleId !== null) continue;
						const identifier = getModuleIdentifier(module);
						const id = records.modules.byIdentifier[identifier];
						if (id === undefined) continue;
						if (usedIds.has(id)) continue;
						usedIds.add(id);
						chunkGraph.setModuleId(module, id);
					}
				}
				if (Array.isArray(records.modules.usedIds)) {
					compilation.usedModuleIds = new Set(records.modules.usedIds);
				}
			});

			/** @typedef {string[]} ChunkSources */

			/**
			 * Gets chunk sources.
			 * @param {Chunk} chunk the chunk
			 * @returns {ChunkSources} sources of the chunk
			 */
			const getChunkSources = (chunk) => {
				/** @type {ChunkSources} */
				const sources = [];
				for (const chunkGroup of chunk.groupsIterable) {
					const index = chunkGroup.chunks.indexOf(chunk);
					if (chunkGroup.name) {
						sources.push(`${index} ${chunkGroup.name}`);
					} else {
						for (const origin of chunkGroup.origins) {
							if (origin.module) {
								if (origin.request) {
									sources.push(
										`${index} ${getModuleIdentifier(origin.module)} ${
											origin.request
										}`
									);
								} else if (typeof origin.loc === "string") {
									sources.push(
										`${index} ${getModuleIdentifier(origin.module)} ${
											origin.loc
										}`
									);
								} else if (
									origin.loc &&
									typeof origin.loc === "object" &&
									"start" in origin.loc
								) {
									sources.push(
										`${index} ${getModuleIdentifier(
											origin.module
										)} ${JSON.stringify(origin.loc.start)}`
									);
								} else {
									// e.g. the block of a shared or `lazy-once` context module
									sources.push(
										`${index} ${getModuleIdentifier(origin.module)}`
									);
								}
							}
						}
					}
				}
				return sources;
			};

			compilation.hooks.recordChunks.tap(PLUGIN_NAME, (chunks, records) => {
				if (!records.chunks) records.chunks = {};
				if (!records.chunks.byName) records.chunks.byName = {};
				if (!records.chunks.bySource) records.chunks.bySource = {};
				/** @type {UsedIds} */
				const usedIds = new Set();
				for (const chunk of chunks) {
					if (typeof chunk.id !== "number") continue;
					const name = chunk.name;
					if (name) records.chunks.byName[name] = chunk.id;
					const sources = getChunkSources(chunk);
					for (const source of sources) {
						records.chunks.bySource[source] = chunk.id;
					}
					usedIds.add(chunk.id);
				}
				records.chunks.usedIds = [...usedIds].sort(compareNumbers);
			});
			compilation.hooks.reviveChunks.tap(PLUGIN_NAME, (chunks, records) => {
				if (!records.chunks) return;
				/** @type {UsedIds} */
				const usedIds = new Set();
				if (records.chunks.byName) {
					for (const chunk of chunks) {
						if (chunk.id !== null) continue;
						if (!chunk.name) continue;
						const id = records.chunks.byName[chunk.name];
						if (id === undefined) continue;
						if (usedIds.has(id)) continue;
						usedIds.add(id);
						chunk.id = id;
						chunk.ids = [id];
					}
				}
				if (records.chunks.bySource) {
					for (const chunk of chunks) {
						if (chunk.id !== null) continue;
						const sources = getChunkSources(chunk);
						for (const source of sources) {
							const id = records.chunks.bySource[source];
							if (id === undefined) continue;
							if (usedIds.has(id)) continue;
							usedIds.add(id);
							chunk.id = id;
							chunk.ids = [id];
							break;
						}
					}
				}
				if (Array.isArray(records.chunks.usedIds)) {
					compilation.usedChunkIds = new Set(records.chunks.usedIds);
				}
			});
		});
	}
}

module.exports = RecordIdsPlugin;
