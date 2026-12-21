/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const FileSystemInfo = require("../fs/FileSystemInfo");
const ProgressPlugin = require("../logging/ProgressPlugin");
const { getReferencedFilenames } = require("../serialization/FileMiddleware");
const SerializerMiddleware = require("../serialization/SerializerMiddleware");
const LazySet = require("../util/LazySet");
const formatSize = require("../util/formatSize");
const makeSerializable = require("../util/makeSerializable");
const memoize = require("../util/memoize");
const {
	NOT_SERIALIZABLE,
	createFileSerializer
} = require("../util/serialization");

/** @import { SnapshotOptions } from "../../declarations/WebpackOptions.js" */
/** @import { FileSystemDependencies } from "../Compilation.js" */
/** @import { Data, Etag } from "./Cache.js" */
/** @import Compiler from "../Compiler.js" */
/**
 * @import {
 * 	ResolveBuildDependenciesResult,
 * 	ResolveResults
 * } from "../fs/FileSystemInfo.js"
 */
/** @typedef {InstanceType<typeof import("../fs/FileSystemInfo.js").Snapshot>} Snapshot */
/** @import { Logger } from "../logging/Logger.js" */
/**
 * @import {
 * 	ObjectDeserializerContext,
 * 	ObjectSerializerContext
 * } from "../serialization/ObjectMiddleware.js"
 */
/** @import { HashFunction } from "../util/Hash.js" */
/** @import { IntermediateFileSystem, IStats } from "../fs/fs.js" */
/** @import Serializer from "../serialization/Serializer.js" */
/** @import { Context } from "../serialization/FileMiddleware.js" */

/** @typedef {Set<string>} Items */
/**
 * What a pack writes, in order: the item identifiers up to a `null`, an etag and a
 * last access time per item, then per content slot its items and lazy content
 * (or `undefined` for an empty slot), ended by a `null`.
 * @typedef {string | null | undefined | number | Items | (() => Promise<PackContentItems>)} PackStreamValue
 */
/**
 * What pack content items write: `true` and the whole map, or `false` and
 * key/value pairs up to a `null`.
 * @typedef {boolean | string | null | Data | Content} PackContentItemsStreamValue
 */
/** @typedef {Set<string>} BuildDependencies */
/** @typedef {Map<string, PackItemInfo>} ItemInfo */
/** @typedef {{ firstSeen: number, size: number }} UnreferencedFile */
/** @typedef {Map<string, UnreferencedFile>} UnreferencedFiles */

// Unreferenced files are kept for this long to not race concurrent builds sharing the cache directory.
const CLEANUP_GRACE_PERIOD = 30 * 60 * 1000;
// Records when each unreferenced file was first seen. Aging by recorded time keeps
// orphans expiring across caches restored with refreshed modification times.
const UNREFERENCED_FILE = "unreferenced.json";
// A file written this recently may belong to a concurrent build that reused the name,
// in which case the recorded time describes the previous file and must not be trusted.
const CLEANUP_RECENT_WRITE_PERIOD = 60 * 1000;
// The names a pack can be written under: a pack file of any compression, its
// temporary `_` file and the `.old` index backup. The cache directory may hold
// other files, and cleanup leaves those alone.
const PACK_FILE_REGEXP =
	/.(\.pack(?:\.(?:gz|br|zst))?)(?:_(?:[0-9a-f]{6})?|\.old)?$/;

/**
 * The fields a pack container writes in order; its `data` follows them lazily.
 * @typedef {[PackContainer["version"], PackContainer["buildSnapshot"], PackContainer["buildDependencies"], PackContainer["resolveResults"], PackContainer["resolveBuildDependenciesSnapshot"]]} PackContainerFields
 */

class PackContainer {
	/**
	 * Creates an instance of PackContainer.
	 * @param {Pack} data stored data
	 * @param {string} version version identifier
	 * @param {Snapshot} buildSnapshot snapshot of all build dependencies
	 * @param {BuildDependencies} buildDependencies list of all unresolved build dependencies captured
	 * @param {ResolveResults} resolveResults result of the resolved build dependencies
	 * @param {Snapshot} resolveBuildDependenciesSnapshot snapshot of the dependencies of the build dependencies resolving
	 */
	constructor(
		data,
		version,
		buildSnapshot,
		buildDependencies,
		resolveResults,
		resolveBuildDependenciesSnapshot
	) {
		/** @type {Pack | (() => Pack)} */
		this.data = data;
		/** @type {string} */
		this.version = version;
		/** @type {Snapshot} */
		this.buildSnapshot = buildSnapshot;
		/** @type {BuildDependencies} */
		this.buildDependencies = buildDependencies;
		/** @type {ResolveResults} */
		this.resolveResults = resolveResults;
		/** @type {Snapshot} */
		this.resolveBuildDependenciesSnapshot = resolveBuildDependenciesSnapshot;
	}

	/**
	 * Serializes this instance into the provided serializer context.
	 * @param {ObjectSerializerContext<PackContainerFields>} context context
	 */
	serialize(context) {
		context
			.write(this.version)
			.write(this.buildSnapshot)
			.write(this.buildDependencies)
			.write(this.resolveResults)
			.write(this.resolveBuildDependenciesSnapshot);
		/** @type {NonNullable<ObjectSerializerContext["writeLazy"]>} */
		(context.writeLazy)(this.data);
	}

	/**
	 * Restores this instance from the provided deserializer context.
	 * @param {ObjectDeserializerContext<[...PackContainerFields, PackContainer["data"]]>} context context
	 */
	deserialize(context) {
		this.version = context.read();
		const c1 = context.rest;
		this.buildSnapshot = c1.read();
		const c2 = c1.rest;
		this.buildDependencies = c2.read();
		const c3 = c2.rest;
		this.resolveResults = c3.read();
		const c4 = c3.rest;
		this.resolveBuildDependenciesSnapshot = c4.read();
		this.data = c4.rest.read();
	}
}

makeSerializable(
	PackContainer,
	"webpack/lib/cache/PackFileCacheStrategy",
	"PackContainer"
);

const MIN_CONTENT_SIZE = 1024 * 1024; // 1 MB
const CONTENT_COUNT_TO_MERGE = 10;
const MIN_ITEMS_IN_FRESH_PACK = 100;
const MAX_ITEMS_IN_FRESH_PACK = 50000;
const MAX_TIME_IN_FRESH_PACK = 60 * 1000; // 1 min

class PackItemInfo {
	/**
	 * Creates an instance of PackItemInfo.
	 * @param {string} identifier identifier of item
	 * @param {string | null | undefined} etag etag of item
	 * @param {Data} value fresh value of item
	 */
	constructor(identifier, etag, value) {
		/** @type {string} */
		this.identifier = identifier;
		/** @type {string | null | undefined} */
		this.etag = etag;
		/** @type {number} */
		this.location = -1;
		/** @type {number} */
		this.lastAccess = Date.now();
		/** @type {Data} */
		this.freshValue = value;
	}
}

class Pack {
	/**
	 * Creates an instance of Pack.
	 * @param {Logger} logger a logger
	 * @param {number} maxAge max age of cache items
	 */
	constructor(logger, maxAge) {
		/** @type {ItemInfo} */
		this.itemInfo = new Map();
		/** @type {(string | undefined)[]} */
		this.requests = [];
		/** @type {undefined | NodeJS.Timeout} */
		this.requestsTimeout = undefined;
		/** @type {ItemInfo} */
		this.freshContent = new Map();
		/** @type {(undefined | PackContent)[]} */
		this.content = [];
		/** @type {boolean} */
		this.invalid = false;
		/** @type {Logger} */
		this.logger = logger;
		/** @type {number} */
		this.maxAge = maxAge;
	}

	/**
	 * Adds the provided identifier to the pack.
	 * @param {string} identifier identifier
	 */
	_addRequest(identifier) {
		this.requests.push(identifier);
		if (this.requestsTimeout === undefined) {
			this.requestsTimeout = setTimeout(() => {
				this.requests.push(undefined);
				this.requestsTimeout = undefined;
			}, MAX_TIME_IN_FRESH_PACK);
			if (this.requestsTimeout.unref) this.requestsTimeout.unref();
		}
	}

	stopCapturingRequests() {
		if (this.requestsTimeout !== undefined) {
			clearTimeout(this.requestsTimeout);
			this.requestsTimeout = undefined;
		}
	}

	/**
	 * Returns cached content.
	 * @param {string} identifier unique name for the resource
	 * @param {string | null} etag etag of the resource
	 * @returns {Data} cached content
	 */
	get(identifier, etag) {
		const info = this.itemInfo.get(identifier);
		this._addRequest(identifier);
		if (info === undefined) {
			return;
		}
		if (info.etag !== etag) return null;
		info.lastAccess = Date.now();
		const loc = info.location;
		if (loc === -1) {
			return info.freshValue;
		}
		if (!this.content[loc]) {
			return;
		}
		return this.content[loc].get(identifier);
	}

	/**
	 * Updates value using the provided identifier.
	 * @param {string} identifier unique name for the resource
	 * @param {string | null} etag etag of the resource
	 * @param {Data} data cached content
	 * @returns {void}
	 */
	set(identifier, etag, data) {
		if (!this.invalid) {
			this.invalid = true;
			this.logger.log(`Pack got invalid because of write to: ${identifier}`);
		}
		const info = this.itemInfo.get(identifier);
		if (info === undefined) {
			const newInfo = new PackItemInfo(identifier, etag, data);
			this.itemInfo.set(identifier, newInfo);
			this._addRequest(identifier);
			this.freshContent.set(identifier, newInfo);
		} else {
			const loc = info.location;
			if (loc >= 0) {
				this._addRequest(identifier);
				this.freshContent.set(identifier, info);
				const content = /** @type {PackContent} */ (this.content[loc]);
				content.delete(identifier);
				if (content.items.size === 0) {
					this.content[loc] = undefined;
					this.logger.debug("Pack %d got empty and is removed", loc);
				}
			}
			info.freshValue = data;
			info.lastAccess = Date.now();
			info.etag = etag;
			info.location = -1;
		}
	}

	getContentStats() {
		let count = 0;
		let size = 0;
		for (const content of this.content) {
			if (content !== undefined) {
				count++;
				const s = content.getSize();
				if (s > 0) {
					size += s;
				}
			}
		}
		return { count, size };
	}

	/**
	 * Returns new location of data entries.
	 * @returns {number} new location of data entries
	 */
	_findLocation() {
		/** @type {number} */
		let i;
		for (i = 0; i < this.content.length && this.content[i] !== undefined; i++);
		return i;
	}

	/**
	 * Gc and update location.
	 * @private
	 * @param {Items} items items
	 * @param {Items} usedItems used items
	 * @param {number} newLoc new location
	 */
	_gcAndUpdateLocation(items, usedItems, newLoc) {
		let count = 0;
		/** @type {undefined | string} */
		let lastGC;
		const now = Date.now();
		for (const identifier of items) {
			const info = /** @type {PackItemInfo} */ (this.itemInfo.get(identifier));
			if (now - info.lastAccess > this.maxAge) {
				this.itemInfo.delete(identifier);
				items.delete(identifier);
				usedItems.delete(identifier);
				count++;
				lastGC = identifier;
			} else {
				info.location = newLoc;
			}
		}
		if (count > 0) {
			this.logger.log(
				"Garbage Collected %d old items at pack %d (%d items remaining) e. g. %s",
				count,
				newLoc,
				items.size,
				lastGC
			);
		}
	}

	_persistFreshContent() {
		/** @typedef {{ items: Items, map: Content, loc: number }} PackItem */
		const itemsCount = this.freshContent.size;
		if (itemsCount > 0) {
			const packCount = Math.ceil(itemsCount / MAX_ITEMS_IN_FRESH_PACK);
			const itemsPerPack = Math.ceil(itemsCount / packCount);
			/** @type {PackItem[]} */
			const packs = [];
			let i = 0;
			let ignoreNextTimeTick = false;
			const createNextPack = () => {
				const loc = this._findLocation();
				this.content[loc] = /** @type {PackContent} */ (
					/** @type {PackContent | null} */ (null)
				); // reserve
				/** @type {PackItem} */
				const pack = {
					items: new Set(),
					map: new Map(),
					loc
				};
				packs.push(pack);
				return pack;
			};
			let pack = createNextPack();
			if (this.requestsTimeout !== undefined) {
				clearTimeout(this.requestsTimeout);
			}
			for (const identifier of this.requests) {
				if (identifier === undefined) {
					if (ignoreNextTimeTick) {
						ignoreNextTimeTick = false;
					} else if (pack.items.size >= MIN_ITEMS_IN_FRESH_PACK) {
						i = 0;
						pack = createNextPack();
					}
					continue;
				}
				const info = this.freshContent.get(identifier);
				if (info === undefined) continue;
				pack.items.add(identifier);
				pack.map.set(identifier, info.freshValue);
				info.location = pack.loc;
				info.freshValue = undefined;
				this.freshContent.delete(identifier);
				if (++i > itemsPerPack) {
					i = 0;
					pack = createNextPack();
					ignoreNextTimeTick = true;
				}
			}
			this.requests.length = 0;
			for (const pack of packs) {
				this.content[pack.loc] = new PackContent(
					pack.items,
					new Set(pack.items),
					new PackContentItems(pack.map)
				);
			}
			this.logger.log(
				`${itemsCount} fresh items in cache put into pack ${
					packs.length > 1
						? packs
								.map((pack) => `${pack.loc} (${pack.items.size} items)`)
								.join(", ")
						: packs[0].loc
				}`
			);
		}
	}

	/**
	 * Merges small content files to a single content file
	 */
	_optimizeSmallContent() {
		// 1. Find all small content files
		// Treat unused content files separately to avoid
		// a merge-split cycle
		/** @type {number[]} */
		const smallUsedContents = [];
		/** @type {number} */
		let smallUsedContentSize = 0;
		/** @type {number[]} */
		const smallUnusedContents = [];
		/** @type {number} */
		let smallUnusedContentSize = 0;
		for (let i = 0; i < this.content.length; i++) {
			const content = this.content[i];
			if (content === undefined) continue;
			if (content.outdated) continue;
			const size = content.getSize();
			if (size < 0 || size > MIN_CONTENT_SIZE) continue;
			if (content.used.size > 0) {
				smallUsedContents.push(i);
				smallUsedContentSize += size;
			} else {
				smallUnusedContents.push(i);
				smallUnusedContentSize += size;
			}
		}

		// 2. Check if minimum number is reached
		/** @type {number[]} */
		let mergedIndices;
		if (
			smallUsedContents.length >= CONTENT_COUNT_TO_MERGE ||
			smallUsedContentSize > MIN_CONTENT_SIZE
		) {
			mergedIndices = smallUsedContents;
		} else if (
			smallUnusedContents.length >= CONTENT_COUNT_TO_MERGE ||
			smallUnusedContentSize > MIN_CONTENT_SIZE
		) {
			mergedIndices = smallUnusedContents;
		} else {
			return;
		}

		/** @type {PackContent[]} */
		const mergedContent = [];

		// 3. Remove old content entries
		for (const i of mergedIndices) {
			mergedContent.push(/** @type {PackContent} */ (this.content[i]));
			this.content[i] = undefined;
		}

		// 4. Determine merged items
		/** @type {Items} */
		const mergedItems = new Set();
		/** @type {Items} */
		const mergedUsedItems = new Set();
		/** @type {((map: Content) => Promise<void>)[]} */
		const addToMergedMap = [];
		for (const content of mergedContent) {
			for (const identifier of content.items) {
				mergedItems.add(identifier);
			}
			for (const identifier of content.used) {
				mergedUsedItems.add(identifier);
			}
			addToMergedMap.push(async (map) => {
				// unpack existing content
				// after that values are accessible in .content
				await content.unpack(
					"it should be merged with other small pack contents"
				);
				for (const [identifier, value] of /** @type {Content} */ (
					content.content
				)) {
					map.set(identifier, value);
				}
			});
		}

		// 5. GC and update location of merged items
		const newLoc = this._findLocation();
		this._gcAndUpdateLocation(mergedItems, mergedUsedItems, newLoc);

		// 6. If not empty, store content somewhere
		if (mergedItems.size > 0) {
			this.content[newLoc] = new PackContent(
				mergedItems,
				mergedUsedItems,
				memoize(async () => {
					/** @type {Content} */
					const map = new Map();
					await Promise.all(addToMergedMap.map((fn) => fn(map)));
					return new PackContentItems(map);
				})
			);
			this.logger.log(
				"Merged %d small files with %d cache items into pack %d",
				mergedContent.length,
				mergedItems.size,
				newLoc
			);
		}
	}

	/**
	 * Split large content files with used and unused items
	 * into two parts to separate used from unused items
	 */
	_optimizeUnusedContent() {
		// 1. Find a large content file with used and unused items
		for (let i = 0; i < this.content.length; i++) {
			const content = this.content[i];
			if (content === undefined) continue;
			const size = content.getSize();
			if (size < MIN_CONTENT_SIZE) continue;
			const used = content.used.size;
			const total = content.items.size;
			if (used > 0 && used < total) {
				// 2. Remove this content
				this.content[i] = undefined;

				// 3. Determine items for the used content file
				const usedItems = new Set(content.used);
				const newLoc = this._findLocation();
				this._gcAndUpdateLocation(usedItems, usedItems, newLoc);

				// 4. Create content file for used items
				if (usedItems.size > 0) {
					this.content[newLoc] = new PackContent(
						usedItems,
						new Set(usedItems),
						async () => {
							await content.unpack(
								"it should be splitted into used and unused items"
							);
							/** @type {Content} */
							const map = new Map();
							for (const identifier of usedItems) {
								map.set(
									identifier,
									/** @type {Content} */
									(content.content).get(identifier)
								);
							}
							return new PackContentItems(map);
						}
					);
				}

				// 5. Determine items for the unused content file
				const unusedItems = new Set(content.items);
				/** @type {Items} */
				const usedOfUnusedItems = new Set();
				for (const identifier of usedItems) {
					unusedItems.delete(identifier);
				}
				const newUnusedLoc = this._findLocation();
				this._gcAndUpdateLocation(unusedItems, usedOfUnusedItems, newUnusedLoc);

				// 6. Create content file for unused items
				if (unusedItems.size > 0) {
					this.content[newUnusedLoc] = new PackContent(
						unusedItems,
						usedOfUnusedItems,
						async () => {
							await content.unpack(
								"it should be splitted into used and unused items"
							);
							/** @type {Content} */
							const map = new Map();
							for (const identifier of unusedItems) {
								map.set(
									identifier,
									/** @type {Content} */
									(content.content).get(identifier)
								);
							}
							return new PackContentItems(map);
						}
					);
				}

				this.logger.log(
					"Split pack %d into pack %d with %d used items and pack %d with %d unused items",
					i,
					newLoc,
					usedItems.size,
					newUnusedLoc,
					unusedItems.size
				);

				// optimizing only one of them is good enough and
				// reduces the amount of serialization needed
				return;
			}
		}
	}

	/**
	 * Drops every content whose items all expired. Unlike a partial collection this
	 * never unpacks, so it is not limited to a single content per store and lets a
	 * long unused cache shrink in one go instead of one pack per build.
	 */
	_gcExpiredContent() {
		const now = Date.now();
		let packCount = 0;
		let itemCount = 0;
		for (let loc = 0; loc < this.content.length; loc++) {
			const content = this.content[loc];
			if (!content) continue;
			let expired = true;
			for (const identifier of content.items) {
				const info = this.itemInfo.get(identifier);
				if (info !== undefined && now - info.lastAccess <= this.maxAge) {
					expired = false;
					break;
				}
			}
			if (!expired) continue;
			for (const identifier of content.items) this.itemInfo.delete(identifier);
			this.content[loc] = undefined;
			packCount++;
			itemCount += content.items.size;
		}
		if (packCount > 0) {
			this.logger.log(
				"Garbage Collected %d completely expired packs with %d items",
				packCount,
				itemCount
			);
		}
	}

	/**
	 * Find the content with the oldest item and run GC on that.
	 * Only runs for one content to avoid large invalidation.
	 */
	_gcOldestContent() {
		/** @type {PackItemInfo | undefined} */
		let oldest;
		for (const info of this.itemInfo.values()) {
			if (oldest === undefined || info.lastAccess < oldest.lastAccess) {
				oldest = info;
			}
		}
		// collecting expired content may have left no items at all
		if (oldest === undefined) return;
		if (Date.now() - oldest.lastAccess > this.maxAge) {
			const loc = oldest.location;
			if (loc < 0) return;
			const content = /** @type {PackContent} */ (this.content[loc]);
			const items = new Set(content.items);
			const usedItems = new Set(content.used);
			this._gcAndUpdateLocation(items, usedItems, loc);

			this.content[loc] =
				items.size > 0
					? new PackContent(items, usedItems, async () => {
							await content.unpack(
								"it contains old items that should be garbage collected"
							);
							/** @type {Content} */
							const map = new Map();
							for (const identifier of items) {
								map.set(
									identifier,
									/** @type {Content} */
									(content.content).get(identifier)
								);
							}
							return new PackContentItems(map);
						})
					: undefined;
		}
	}

	/**
	 * Serializes this instance into the provided serializer context.
	 * @param {ObjectSerializerContext<readonly PackStreamValue[]>} context context
	 */
	serialize({ write, writeSeparate }) {
		this._persistFreshContent();
		this._optimizeSmallContent();
		this._optimizeUnusedContent();
		this._gcExpiredContent();
		this._gcOldestContent();
		for (const identifier of this.itemInfo.keys()) {
			write(identifier);
		}
		write(null); // null as marker of the end of keys
		for (const info of this.itemInfo.values()) {
			write(info.etag);
		}
		for (const info of this.itemInfo.values()) {
			write(info.lastAccess);
		}
		for (let i = 0; i < this.content.length; i++) {
			const content = this.content[i];
			if (content !== undefined) {
				write(content.items);
				content.writeLazy((lazy) =>
					/** @type {NonNullable<ObjectSerializerContext["writeSeparate"]>} */
					(writeSeparate)(lazy, { name: `${i}` })
				);
			} else {
				write(undefined); // undefined marks an empty content slot
			}
		}
		write(null); // null as marker of the end of items
	}

	/**
	 * Restores this instance from the provided deserializer context.
	 * @param {ObjectDeserializerContext<readonly PackStreamValue[]> & { logger: Logger }} context context
	 */
	deserialize({ read, logger }) {
		this.logger = logger;
		{
			/** @type {string[]} */
			const items = [];
			let item = /** @type {string | null} */ (read());
			while (item !== null) {
				items.push(item);
				item = /** @type {string | null} */ (read());
			}
			this.itemInfo.clear();
			const infoItems = items.map((identifier) => {
				const info = new PackItemInfo(identifier, undefined, undefined);
				this.itemInfo.set(identifier, info);
				return info;
			});
			for (const info of infoItems) {
				info.etag = /** @type {string | null | undefined} */ (read());
			}
			for (const info of infoItems) {
				info.lastAccess = /** @type {number} */ (read());
			}
		}
		this.content.length = 0;
		let items = /** @type {Items | undefined | null} */ (read());
		while (items !== null) {
			if (items === undefined) {
				this.content.push(items);
			} else {
				const idx = this.content.length;
				const lazy = /** @type {() => Promise<PackContentItems>} */ (read());
				this.content.push(
					new PackContent(
						items,
						new Set(),
						lazy,
						logger,
						`${this.content.length}`
					)
				);
				for (const identifier of items) {
					/** @type {PackItemInfo} */
					(this.itemInfo.get(identifier)).location = idx;
				}
			}
			items = /** @type {Items | undefined | null} */ (read());
		}
	}
}

makeSerializable(Pack, "webpack/lib/cache/PackFileCacheStrategy", "Pack");

/** @typedef {Map<string, Data>} Content */

class PackContentItems {
	/**
	 * Creates an instance of PackContentItems.
	 * @param {Content} map items
	 */
	constructor(map) {
		/** @type {Content} */
		this.map = map;
	}

	/**
	 * Serializes this instance into the provided serializer context.
	 * @param {ObjectSerializerContext<readonly PackContentItemsStreamValue[]> & { logger: Logger, profile: boolean | undefined }} context context
	 */
	serialize({ write, snapshot, rollback, logger, profile }) {
		if (profile) {
			write(false);
			for (const [key, value] of this.map) {
				const s = snapshot();
				try {
					write(key);
					const start = process.hrtime();
					write(value);
					const durationHr = process.hrtime(start);
					const duration = durationHr[0] * 1000 + durationHr[1] / 1e6;
					if (duration > 1) {
						if (duration > 500) {
							logger.error(`Serialization of '${key}': ${duration} ms`);
						} else if (duration > 50) {
							logger.warn(`Serialization of '${key}': ${duration} ms`);
						} else if (duration > 10) {
							logger.info(`Serialization of '${key}': ${duration} ms`);
						} else if (duration > 5) {
							logger.log(`Serialization of '${key}': ${duration} ms`);
						} else {
							logger.debug(`Serialization of '${key}': ${duration} ms`);
						}
					}
				} catch (err) {
					rollback(s);
					if (err === NOT_SERIALIZABLE) continue;
					const msg = "Skipped not serializable cache item";
					const notSerializableErr = /** @type {Error} */ (err);
					if (notSerializableErr.message.includes("ModuleBuildError")) {
						logger.log(
							`${msg} (in build error): ${notSerializableErr.message}`
						);
						logger.debug(
							`${msg} '${key}' (in build error): ${notSerializableErr.stack}`
						);
					} else {
						logger.warn(`${msg}: ${notSerializableErr.message}`);
						logger.debug(`${msg} '${key}': ${notSerializableErr.stack}`);
					}
				}
			}
			write(null);
			return;
		}
		// Try to serialize all at once
		const s = snapshot();
		try {
			write(true);
			write(this.map);
		} catch (_err) {
			rollback(s);

			// Try to serialize each item on it's own
			write(false);
			for (const [key, value] of this.map) {
				const s = snapshot();
				try {
					write(key);
					write(value);
				} catch (err) {
					rollback(s);
					if (err === NOT_SERIALIZABLE) continue;
					const notSerializableErr = /** @type {Error} */ (err);
					logger.warn(
						`Skipped not serializable cache item '${key}': ${notSerializableErr.message}`
					);
					logger.debug(notSerializableErr.stack);
				}
			}
			write(null);
		}
	}

	/**
	 * Restores this instance from the provided deserializer context.
	 * @param {ObjectDeserializerContext<readonly PackContentItemsStreamValue[]> & { logger: Logger, profile: boolean | undefined }} context context
	 */
	deserialize({ read, logger, profile }) {
		if (read()) {
			this.map = /** @type {Content} */ (read());
		} else if (profile) {
			/** @type {Content} */
			const map = new Map();
			let key = /** @type {string | null} */ (read());
			while (key !== null) {
				const start = process.hrtime();
				/** @type {Data} */
				const value = read();
				const durationHr = process.hrtime(start);
				const duration = durationHr[0] * 1000 + durationHr[1] / 1e6;
				if (duration > 1) {
					if (duration > 100) {
						logger.error(`Deserialization of '${key}': ${duration} ms`);
					} else if (duration > 20) {
						logger.warn(`Deserialization of '${key}': ${duration} ms`);
					} else if (duration > 5) {
						logger.info(`Deserialization of '${key}': ${duration} ms`);
					} else if (duration > 2) {
						logger.log(`Deserialization of '${key}': ${duration} ms`);
					} else {
						logger.debug(`Deserialization of '${key}': ${duration} ms`);
					}
				}
				map.set(key, value);
				key = /** @type {string | null} */ (read());
			}
			this.map = map;
		} else {
			/** @type {Content} */
			const map = new Map();
			let key = /** @type {string | null} */ (read());
			while (key !== null) {
				map.set(key, read());
				key = /** @type {string | null} */ (read());
			}
			this.map = map;
		}
	}
}

makeSerializable(
	PackContentItems,
	"webpack/lib/cache/PackFileCacheStrategy",
	"PackContentItems"
);

/** @typedef {(() => Promise<PackContentItems> | PackContentItems) & Partial<{ options: { size?: number } }>} LazyFunction */

class PackContent {
	// `used` is a subset of `items`, itself a subset of the content's keys, and the
	// two coincide while `outdated` is false. `lazy` and `content` hold the same
	// data whenever both are set, and `get` takes only an item of `items`.

	/**
	 * Creates an instance of PackContent.
	 * @param {Items} items keys
	 * @param {Items} usedItems used keys
	 * @param {PackContentItems | (() => Promise<PackContentItems>)} dataOrFn sync or async content
	 * @param {Logger=} logger logger for logging
	 * @param {string=} lazyName name of dataOrFn for logging
	 */
	constructor(items, usedItems, dataOrFn, logger, lazyName) {
		/** @type {Items} */
		this.items = items;
		/** @type {LazyFunction | undefined} */
		this.lazy = typeof dataOrFn === "function" ? dataOrFn : undefined;
		/** @type {Content | undefined} */
		this.content = typeof dataOrFn === "function" ? undefined : dataOrFn.map;
		/** @type {boolean} */
		this.outdated = false;
		/** @type {Items} */
		this.used = usedItems;
		/** @type {Logger | undefined} */
		this.logger = logger;
		/** @type {string | undefined} */
		this.lazyName = lazyName;
	}

	/**
	 * Returns result.
	 * @param {string} identifier identifier
	 * @returns {Data | Promise<Data>} the item, or a promise of it while the content is lazy
	 */
	get(identifier) {
		this.used.add(identifier);
		if (this.content) {
			return this.content.get(identifier);
		}

		const logger = /** @type {Logger} */ (this.logger);
		// We are in state B
		const { lazyName } = this;
		/** @type {string | undefined} */
		let timeMessage;
		if (lazyName) {
			// only log once
			this.lazyName = undefined;
			timeMessage = `restore cache content ${lazyName} (${formatSize(
				this.getSize()
			)})`;
			logger.log(
				`starting to restore cache content ${lazyName} (${formatSize(
					this.getSize()
				)}) because of request to: ${identifier}`
			);
			logger.time(timeMessage);
		}
		const value = /** @type {LazyFunction} */ (this.lazy)();
		if ("then" in value) {
			return value.then((data) => {
				const map = data.map;
				if (timeMessage) {
					logger.timeEnd(timeMessage);
				}
				// Move to state C
				this.content = map;
				this.lazy = SerializerMiddleware.unMemoizeLazy(this.lazy);
				return map.get(identifier);
			});
		}

		const map = value.map;
		if (timeMessage) {
			logger.timeEnd(timeMessage);
		}
		// Move to state C
		this.content = map;
		this.lazy = SerializerMiddleware.unMemoizeLazy(this.lazy);
		return map.get(identifier);
	}

	/**
	 * Returns maybe a promise if lazy.
	 * @param {string} reason explanation why unpack is necessary
	 * @returns {void | Promise<void>} maybe a promise if lazy
	 */
	unpack(reason) {
		if (this.content) return;

		const logger = /** @type {Logger} */ (this.logger);
		// Move from state B to C
		if (this.lazy) {
			const { lazyName } = this;
			/** @type {string | undefined} */
			let timeMessage;
			if (lazyName) {
				// only log once
				this.lazyName = undefined;
				timeMessage = `unpack cache content ${lazyName} (${formatSize(
					this.getSize()
				)})`;
				logger.log(
					`starting to unpack cache content ${lazyName} (${formatSize(
						this.getSize()
					)}) because ${reason}`
				);
				logger.time(timeMessage);
			}
			const value = this.lazy();
			if ("then" in value) {
				return value.then((data) => {
					if (timeMessage) {
						logger.timeEnd(timeMessage);
					}
					this.content = data.map;
					this.lazy = SerializerMiddleware.unMemoizeLazy(this.lazy);
				});
			}
			if (timeMessage) {
				logger.timeEnd(timeMessage);
			}
			this.content = value.map;
			this.lazy = SerializerMiddleware.unMemoizeLazy(this.lazy);
		}
	}

	/**
	 * Returns the estimated size for the requested source type.
	 * @returns {number} size of the content or -1 if not known
	 */
	getSize() {
		if (!this.lazy) return -1;
		const options =
			/** @type {{ options: { size?: number } }} */
			(this.lazy).options;
		if (!options) return -1;
		const size = options.size;
		if (typeof size !== "number") return -1;
		return size;
	}

	/**
	 * Processes the provided identifier.
	 * @param {string} identifier identifier
	 */
	delete(identifier) {
		this.items.delete(identifier);
		this.used.delete(identifier);
		this.outdated = true;
	}

	/**
	 * Processes the provided write.
	 * @param {(lazy: LazyFunction) => (() => PackContentItems | Promise<PackContentItems>)} write write function
	 * @returns {void}
	 */
	writeLazy(write) {
		if (!this.outdated && this.lazy) {
			// State B1 or C1
			// this.lazy is still the valid deserialized version
			write(this.lazy);
			return;
		}
		if (!this.outdated && this.content) {
			// State A1
			const map = new Map(this.content);
			// Move to state C1
			this.lazy = SerializerMiddleware.unMemoizeLazy(
				write(() => new PackContentItems(map))
			);
			return;
		}
		if (this.content) {
			// State A2 or C2
			/** @type {Content} */
			const map = new Map();
			for (const item of this.items) {
				map.set(item, this.content.get(item));
			}
			// Move to state C1
			this.outdated = false;
			this.content = map;
			this.lazy = SerializerMiddleware.unMemoizeLazy(
				write(() => new PackContentItems(map))
			);
			return;
		}
		const logger = /** @type {Logger} */ (this.logger);
		// State B2
		const { lazyName } = this;
		/** @type {string | undefined} */
		let timeMessage;
		if (lazyName) {
			// only log once
			this.lazyName = undefined;
			timeMessage = `unpack cache content ${lazyName} (${formatSize(
				this.getSize()
			)})`;
			logger.log(
				`starting to unpack cache content ${lazyName} (${formatSize(
					this.getSize()
				)}) because it's outdated and need to be serialized`
			);
			logger.time(timeMessage);
		}
		/**
		 * Drops the items of content that cannot be restored, so the rest of the
		 * pack can still be stored.
		 * @param {Error} err why restoring the content failed
		 * @returns {PackContentItems} the content without those items
		 */
		const dropUnrestorable = (err) => {
			logger.debug(
				`dropped ${this.items.size} cache items whose content could not be restored: ${err}`
			);
			this.items.clear();
			this.used.clear();
			/** @type {Content} */
			const map = new Map();
			this.content = map;
			return new PackContentItems(map);
		};
		/** @type {PackContentItems | Promise<PackContentItems>} */
		let value;
		try {
			value = /** @type {LazyFunction} */ (this.lazy)();
		} catch (err) {
			this.outdated = false;
			const items = dropUnrestorable(/** @type {Error} */ (err));
			this.lazy = write(() => items);
			return;
		}
		this.outdated = false;
		if ("then" in value) {
			// Move to state B1; handled at once, so a failed restore never goes unhandled
			const restored = value.then((data) => {
				if (timeMessage) {
					logger.timeEnd(timeMessage);
				}
				const oldMap = data.map;
				/** @type {Content} */
				const map = new Map();
				for (const item of this.items) {
					map.set(item, oldMap.get(item));
				}
				// Move to state C1 (or maybe C2)
				this.content = map;
				this.lazy = SerializerMiddleware.unMemoizeLazy(this.lazy);

				return new PackContentItems(map);
			}, dropUnrestorable);
			this.lazy = write(() => restored);
		} else {
			// Move to state C1
			if (timeMessage) {
				logger.timeEnd(timeMessage);
			}
			const oldMap = value.map;
			/** @type {Content} */
			const map = new Map();
			for (const item of this.items) {
				map.set(item, oldMap.get(item));
			}
			this.content = map;
			this.lazy = write(() => new PackContentItems(map));
		}
	}
}

/**
 * Allow collecting memory.
 * @param {Buffer} buf buffer
 * @returns {Buffer} buffer that can be collected
 */
const allowCollectingMemory = (buf) => {
	const wasted = buf.buffer.byteLength - buf.byteLength;
	if (wasted > 8192 && (wasted > 1048576 || wasted > buf.byteLength)) {
		return Buffer.from(buf);
	}
	return buf;
};

class PackFileCacheStrategy {
	/**
	 * Creates an instance of PackFileCacheStrategy.
	 * @param {object} options options
	 * @param {Compiler} options.compiler the compiler
	 * @param {IntermediateFileSystem} options.fs the filesystem
	 * @param {string} options.context the context directory
	 * @param {string} options.cacheLocation the location of the cache data
	 * @param {string} options.version version identifier
	 * @param {Logger} options.logger a logger
	 * @param {SnapshotOptions} options.snapshot options regarding snapshotting
	 * @param {number} options.maxAge max age of cache items
	 * @param {boolean=} options.profile track and log detailed timing information for individual cache items
	 * @param {boolean=} options.allowCollectingMemory allow to collect unused memory created during deserialization
	 * @param {false | "gzip" | "brotli" | "zstd"=} options.compression compression used
	 * @param {boolean=} options.readonly disable storing cache into filesystem
	 */
	constructor({
		compiler,
		fs,
		context,
		cacheLocation,
		version,
		logger,
		snapshot,
		maxAge,
		profile,
		allowCollectingMemory,
		compression,
		readonly
	}) {
		/** @type {Serializer<PackContainer, null, Context>} */
		this.fileSerializer = createFileSerializer(
			fs,
			/** @type {HashFunction} */
			(compiler.options.output.hashFunction)
		);
		/** @type {FileSystemInfo} */
		this.fileSystemInfo = new FileSystemInfo(fs, {
			unmanagedPaths: snapshot.unmanagedPaths,
			managedPaths: snapshot.managedPaths,
			immutablePaths: snapshot.immutablePaths,
			logger: logger.getChildLogger("webpack.FileSystemInfo"),
			hashFunction: /** @type {HashFunction} */ (
				compiler.options.output.hashFunction
			)
		});
		/** @type {Compiler} */
		this.compiler = compiler;
		/** @type {IntermediateFileSystem} */
		this.fs = fs;
		/** @type {string} */
		this.context = context;
		/** @type {string} */
		this.cacheLocation = cacheLocation;
		/** @type {string} */
		this.version = version;
		/** @type {Logger} */
		this.logger = logger;
		/** @type {number} */
		this.maxAge = maxAge;
		/** @type {boolean | undefined} */
		this.profile = profile;
		/** @type {boolean | undefined} */
		this.readonly = readonly;
		/** @type {boolean | undefined} */
		this.allowCollectingMemory = allowCollectingMemory;
		// referenced names per on-disk file, versioned by mtime since concurrent
		// processes may rewrite packs in place under the same name
		/** @type {Map<string, { mtimeMs: number, referenced: string[] }>} */
		this._referencedFilesCache = new Map();
		/** @type {false | "gzip" | "brotli" | "zstd" | undefined} */
		this.compression = compression;
		// eslint-disable-next-line n/no-unsupported-features/node-builtins
		if (compression === "zstd" && !require("zlib").createZstdCompress) {
			throw new Error("cache.compression: 'zstd' requires Node.js >= 22.15.0");
		}
		/** @type {string} */
		this._extension =
			compression === "brotli"
				? ".pack.br"
				: compression === "gzip"
					? ".pack.gz"
					: compression === "zstd"
						? ".pack.zst"
						: ".pack";
		/** @type {SnapshotOptions} */
		this.snapshot = snapshot;
		/** @type {BuildDependencies} */
		this.buildDependencies = new Set();
		/** @type {FileSystemDependencies} */
		this.newBuildDependencies = new LazySet();
		/** @type {FileSystemDependencies} */
		this.newOptionalBuildDependencies = new LazySet();
		/** @type {Snapshot | undefined} */
		this.resolveBuildDependenciesSnapshot = undefined;
		/** @type {ResolveResults | undefined} */
		this.resolveResults = undefined;
		/** @type {Snapshot | undefined} */
		this.buildSnapshot = undefined;
		/** @type {Promise<Pack> | undefined} */
		this.packPromise = this._openPack();
		/** @type {Promise<void>} */
		this.storePromise = Promise.resolve();
	}

	/**
	 * Returns pack.
	 * @returns {Promise<Pack>} pack
	 */
	_getPack() {
		if (this.packPromise === undefined) {
			this.packPromise = this.storePromise.then(() => this._openPack());
		}
		return this.packPromise;
	}

	/**
	 * Returns the pack.
	 * @returns {Promise<Pack>} the pack
	 */
	_openPack() {
		const { logger, profile, cacheLocation, version } = this;
		/** @type {Snapshot} */
		let buildSnapshot;
		/** @type {BuildDependencies} */
		let buildDependencies;
		/** @type {BuildDependencies} */
		let newBuildDependencies;
		/** @type {Snapshot} */
		let resolveBuildDependenciesSnapshot;
		/** @type {ResolveResults | undefined} */
		let resolveResults;
		logger.time("restore cache container");
		return this.fileSerializer
			.deserialize(null, {
				filename: `${cacheLocation}/index${this._extension}`,
				extension: `${this._extension}`,
				logger,
				profile,
				retainedBuffer: this.allowCollectingMemory
					? allowCollectingMemory
					: undefined
			})
			.catch((/** @type {NodeJS.ErrnoException} */ err) => {
				if (err.code !== "ENOENT") {
					logger.warn(
						`Restoring pack failed from ${cacheLocation}${this._extension}: ${err}`
					);
					logger.debug(err.stack);
				} else {
					logger.debug(
						`No pack exists at ${cacheLocation}${this._extension}: ${err}`
					);
				}
				return undefined;
			})
			.then((packContainer) => {
				logger.timeEnd("restore cache container");
				if (!packContainer) return;
				if (!(packContainer instanceof PackContainer)) {
					logger.warn(
						`Restored pack from ${cacheLocation}${this._extension}, but contained content is unexpected.`,
						packContainer
					);
					return;
				}
				if (packContainer.version !== version) {
					logger.log(
						`Restored pack from ${cacheLocation}${this._extension}, but version doesn't match.`
					);
					return;
				}
				logger.time("check build dependencies");
				return Promise.all([
					/** @type {Promise<boolean>} */ (
						new Promise((resolve, _reject) => {
							this.fileSystemInfo.checkSnapshotValid(
								packContainer.buildSnapshot,
								(err, valid) => {
									if (err) {
										logger.log(
											`Restored pack from ${cacheLocation}${this._extension}, but checking snapshot of build dependencies errored: ${err}.`
										);
										logger.debug(err.stack);
										return resolve(false);
									}
									if (!valid) {
										logger.log(
											`Restored pack from ${cacheLocation}${this._extension}, but build dependencies have changed.`
										);
										return resolve(false);
									}
									buildSnapshot = packContainer.buildSnapshot;
									return resolve(true);
								}
							);
						})
					),
					/** @type {Promise<boolean>} */ (
						new Promise((resolve, _reject) => {
							this.fileSystemInfo.checkSnapshotValid(
								packContainer.resolveBuildDependenciesSnapshot,
								(err, valid) => {
									if (err) {
										logger.log(
											`Restored pack from ${cacheLocation}${this._extension}, but checking snapshot of resolving of build dependencies errored: ${err}.`
										);
										logger.debug(err.stack);
										return resolve(false);
									}
									if (valid) {
										resolveBuildDependenciesSnapshot =
											packContainer.resolveBuildDependenciesSnapshot;
										buildDependencies = packContainer.buildDependencies;
										resolveResults = packContainer.resolveResults;
										return resolve(true);
									}
									logger.log(
										"resolving of build dependencies is invalid, will re-resolve build dependencies"
									);
									this.fileSystemInfo.checkResolveResultsValid(
										packContainer.resolveResults,
										(err, valid) => {
											if (err) {
												logger.log(
													`Restored pack from ${cacheLocation}${this._extension}, but resolving of build dependencies errored: ${err}.`
												);
												logger.debug(err.stack);
												return resolve(false);
											}
											if (valid) {
												newBuildDependencies = packContainer.buildDependencies;
												resolveResults = packContainer.resolveResults;
												return resolve(true);
											}
											logger.log(
												`Restored pack from ${cacheLocation}${this._extension}, but build dependencies resolve to different locations.`
											);
											return resolve(false);
										}
									);
								}
							);
						})
					)
				])
					.catch((/** @type {Error} */ err) => {
						logger.timeEnd("check build dependencies");
						throw err;
					})
					.then(([buildSnapshotValid, resolveValid]) => {
						logger.timeEnd("check build dependencies");
						if (buildSnapshotValid && resolveValid) {
							logger.time("restore cache content metadata");
							const d =
								/** @type {() => Pack} */
								(packContainer.data)();
							logger.timeEnd("restore cache content metadata");
							return d;
						}
						return undefined;
					});
			})
			.then((pack) => {
				if (pack) {
					pack.maxAge = this.maxAge;
					this.buildSnapshot = buildSnapshot;
					if (buildDependencies) this.buildDependencies = buildDependencies;
					if (newBuildDependencies) {
						this.newBuildDependencies.addAll(newBuildDependencies);
					}
					this.resolveResults = resolveResults;
					this.resolveBuildDependenciesSnapshot =
						resolveBuildDependenciesSnapshot;
					return pack;
				}
				return new Pack(logger, this.maxAge);
			})
			.catch((/** @type {Error} */ err) => {
				this.logger.warn(
					`Restoring pack from ${cacheLocation}${this._extension} failed: ${err}`
				);
				this.logger.debug(err.stack);
				return new Pack(logger, this.maxAge);
			});
	}

	/**
	 * Returns promise.
	 * @param {string} identifier unique name for the resource
	 * @param {Etag | null} etag etag of the resource
	 * @param {Data} data cached content
	 * @returns {Promise<void>} promise
	 */
	store(identifier, etag, data) {
		if (this.readonly) return Promise.resolve();

		return this._getPack().then((pack) => {
			pack.set(identifier, etag === null ? null : etag.toString(), data);
		});
	}

	/**
	 * Returns promise to the cached content.
	 * @param {string} identifier unique name for the resource
	 * @param {Etag | null} etag etag of the resource
	 * @returns {Promise<Data | void>} promise to the cached content, nothing where restoring it failed
	 */
	restore(identifier, etag) {
		// A failed build may finish cache reads after shutdown clears the pack.
		// Only a later run may open it again.
		if (this.compiler._closed || this.compiler._closeCallbacks !== undefined) {
			return Promise.resolve();
		}
		return this._getPack()
			.then((pack) => {
				if (
					this.compiler._closed ||
					this.compiler._closeCallbacks !== undefined
				) {
					return;
				}
				return pack.get(identifier, etag === null ? null : etag.toString());
			})
			.catch((/** @type {NodeJS.ErrnoException | null | undefined} */ err) => {
				if (err && err.code !== "ENOENT") {
					this.logger.warn(
						`Restoring failed for ${identifier} from pack: ${err}`
					);
					this.logger.debug(err.stack);
				}
			});
	}

	/**
	 * Stores build dependencies.
	 * @param {FileSystemDependencies | Iterable<string>} dependencies dependencies to store
	 * @param {FileSystemDependencies | Iterable<string>} optionalDependencies optional dependencies to store
	 * @returns {void}
	 */
	storeBuildDependencies(dependencies, optionalDependencies) {
		if (this.readonly) return;
		this.newBuildDependencies.addAll(dependencies);
		this.newOptionalBuildDependencies.addAll(optionalDependencies);
	}

	/**
	 * Stores the pack if it changed.
	 * @param {() => boolean=} canSerialize asked once the build dependencies are captured, as serializing blocks for long; false keeps the pack in memory, not stored
	 * @returns {Promise<boolean>} false when serializing was postponed, so the pack is still to be stored
	 */
	afterAllStored(canSerialize) {
		const packPromise = this.packPromise;
		if (packPromise === undefined) return Promise.resolve(true);
		const reportProgress = ProgressPlugin.getReporter(this.compiler);
		let postponed = false;
		this.storePromise = packPromise
			.then((pack) => {
				pack.stopCapturingRequests();
				if (!pack.invalid) return;
				this.logger.log("Storing pack...");
				/** @type {undefined | Promise<void>} */
				let promise;
				/** @type {Set<string>} */
				const newBuildDependencies = new Set();
				/** @type {Set<string>} */
				const optionalBuildDependencies = new Set();
				// a build may report more while this store runs; those stay queued
				const capturedBuildDependencies = [...this.newBuildDependencies];
				for (const dep of capturedBuildDependencies) {
					if (!this.buildDependencies.has(dep)) {
						newBuildDependencies.add(dep);
						if (this.newOptionalBuildDependencies.has(dep)) {
							optionalBuildDependencies.add(dep);
						}
					}
				}
				if (newBuildDependencies.size > 0 || !this.buildSnapshot) {
					if (reportProgress) reportProgress(0.5, "resolve build dependencies");
					this.logger.debug(
						`Capturing build dependencies... (${[...newBuildDependencies].join(", ")})`
					);
					promise = new Promise(
						/**
						 * Handles the callback logic for this hook.
						 * @param {(value?: undefined) => void} resolve resolve
						 * @param {(reason?: Error) => void} reject reject
						 */
						(resolve, reject) => {
							this.logger.time("resolve build dependencies");
							this.fileSystemInfo.resolveBuildDependencies(
								this.context,
								newBuildDependencies,
								optionalBuildDependencies,
								(err, result) => {
									this.logger.timeEnd("resolve build dependencies");
									if (err) return reject(err);

									this.logger.time("snapshot build dependencies");
									const {
										files,
										directories,
										missing,
										resolveResults,
										resolveDependencies
									} = /** @type {ResolveBuildDependenciesResult} */ (result);
									if (this.resolveResults) {
										for (const [key, value] of resolveResults) {
											this.resolveResults.set(key, value);
										}
									} else {
										this.resolveResults = resolveResults;
									}
									if (reportProgress) {
										reportProgress(
											0.6,
											"snapshot build dependencies",
											"resolving"
										);
									}
									this.fileSystemInfo.createSnapshot(
										undefined,
										resolveDependencies.files,
										resolveDependencies.directories,
										resolveDependencies.missing,
										this.snapshot.resolveBuildDependencies,
										(err, snapshot) => {
											if (err) {
												this.logger.timeEnd("snapshot build dependencies");
												return reject(err);
											}
											if (!snapshot) {
												this.logger.timeEnd("snapshot build dependencies");
												return reject(
													new Error("Unable to snapshot resolve dependencies")
												);
											}
											if (this.resolveBuildDependenciesSnapshot) {
												this.resolveBuildDependenciesSnapshot =
													this.fileSystemInfo.mergeSnapshots(
														this.resolveBuildDependenciesSnapshot,
														snapshot
													);
											} else {
												this.resolveBuildDependenciesSnapshot = snapshot;
											}
											if (reportProgress) {
												reportProgress(
													0.7,
													"snapshot build dependencies",
													"modules"
												);
											}
											this.fileSystemInfo.createSnapshot(
												undefined,
												files,
												directories,
												missing,
												this.snapshot.buildDependencies,
												(err, snapshot) => {
													this.logger.timeEnd("snapshot build dependencies");
													if (err) return reject(err);
													if (!snapshot) {
														return reject(
															new Error("Unable to snapshot build dependencies")
														);
													}
													this.logger.debug("Captured build dependencies");

													if (this.buildSnapshot) {
														this.buildSnapshot =
															this.fileSystemInfo.mergeSnapshots(
																this.buildSnapshot,
																snapshot
															);
													} else {
														this.buildSnapshot = snapshot;
													}

													resolve();
												}
											);
										}
									);
								}
							);
						}
					);
				} else {
					promise = Promise.resolve();
				}
				return promise.then(() => {
					if (canSerialize !== undefined && !canSerialize()) {
						postponed = true;
						this.logger.log("Storing pack postponed, as a build started");
						return;
					}
					// The pack is written as it is now; later reads open the stored one.
					this.packPromise = undefined;
					if (reportProgress) reportProgress(0.8, "serialize pack");
					this.logger.time("store pack");
					const updatedBuildDependencies = new Set(this.buildDependencies);
					for (const dep of newBuildDependencies) {
						updatedBuildDependencies.add(dep);
					}
					const content = new PackContainer(
						pack,
						this.version,
						/** @type {Snapshot} */
						(this.buildSnapshot),
						updatedBuildDependencies,
						/** @type {ResolveResults} */
						(this.resolveResults),
						/** @type {Snapshot} */
						(this.resolveBuildDependenciesSnapshot)
					);
					const cleanup = this.fs.unlink !== undefined;
					/** @type {Set<string> | undefined} */
					const writtenFiles = cleanup ? new Set() : undefined;
					/** @type {Set<string> | undefined} */
					const retainedFiles = cleanup ? new Set() : undefined;
					return this.fileSerializer
						.serialize(content, {
							filename: `${this.cacheLocation}/index${this._extension}`,
							extension: `${this._extension}`,
							writtenFiles,
							retainedFiles,
							logger: this.logger,
							profile: this.profile
						})
						.then(() => {
							for (const dep of newBuildDependencies) {
								this.buildDependencies.add(dep);
							}
							for (const dep of capturedBuildDependencies) {
								this.newBuildDependencies.delete(dep);
							}
							for (const dep of this.newOptionalBuildDependencies) {
								if (!this.newBuildDependencies.has(dep)) {
									this.newOptionalBuildDependencies.delete(dep);
								}
							}
							this.logger.timeEnd("store pack");
							const stats = pack.getContentStats();
							this.logger.log(
								"Stored pack (%d items, %d files, %d MiB)",
								pack.itemInfo.size,
								stats.count,
								Math.round(stats.size / 1024 / 1024)
							);
							if (writtenFiles !== undefined) {
								return this._cleanupUnusedFiles(
									writtenFiles,
									/** @type {Set<string>} */ (retainedFiles)
								);
							}
						})
						.catch((/** @type {Error} */ err) => {
							this.logger.timeEnd("store pack");
							// files may be in an unknown state after a failed store
							this._referencedFilesCache.clear();
							this.logger.warn(`Caching failed for pack: ${err}`);
							this.logger.debug(err.stack);
						});
				});
			})
			.catch((/** @type {Error} */ err) => {
				this.logger.warn(`Caching failed for pack: ${err}`);
				this.logger.debug(err.stack);
			});
		return this.storePromise.then(() => !postponed);
	}

	/**
	 * Reads when the currently unreferenced files were first seen. A missing or
	 * unreadable file just restarts the grace period for every orphan.
	 * @returns {Promise<UnreferencedFiles>} first seen time and size per file name
	 */
	_readUnreferencedFiles() {
		return new Promise((resolve) => {
			this.fs.readFile(
				`${this.cacheLocation}/${UNREFERENCED_FILE}`,
				(err, content) => {
					/** @type {UnreferencedFiles} */
					const result = new Map();
					if (err) return resolve(result);
					try {
						// written by `_writeUnreferencedFiles`, though a field may be missing from an older or damaged file
						/** @type {Record<string, Partial<UnreferencedFile>>} */
						const data = JSON.parse(
							/** @type {Buffer} */ (content).toString("utf8")
						);
						for (const [file, { firstSeen, size }] of Object.entries(data)) {
							if (typeof firstSeen === "number" && typeof size === "number") {
								result.set(file, { firstSeen, size });
							}
						}
					} catch (_err) {
						result.clear();
					}
					resolve(result);
				}
			);
		});
	}

	/**
	 * Persists when the still unreferenced files were first seen. Failing to write
	 * only costs the orphans another grace period, so errors are ignored.
	 * @param {UnreferencedFiles} unreferenced first seen time and size per file name
	 * @param {boolean} hadEntries whether a previous state exists that must be replaced
	 * @returns {Promise<void>} promise
	 */
	_writeUnreferencedFiles(unreferenced, hadEntries) {
		if (unreferenced.size === 0 && !hadEntries) return Promise.resolve();
		/** @type {Record<string, UnreferencedFile>} */
		const data = {};
		for (const [file, entry] of unreferenced) data[file] = entry;
		return new Promise((resolve) => {
			this.fs.writeFile(
				`${this.cacheLocation}/${UNREFERENCED_FILE}`,
				JSON.stringify(data),
				() => resolve()
			);
		});
	}

	/**
	 * Deletes files from the cache directory that are no longer referenced by the
	 * stored pack. Retained files are walked on disk since nested lazy segments
	 * reference files not visible during serialization. Errors only log a warning.
	 * @param {Set<string>} writtenNames names (without extension) written by this store
	 * @param {Set<string>} retainedNames names (without extension) referenced but not rewritten
	 * @returns {Promise<void>} promise
	 */
	async _cleanupUnusedFiles(writtenNames, retainedNames) {
		this.logger.time("cleanup unused cache files");
		const fs = this.fs;
		const extension = this._extension;
		const cacheLocation = this.cacheLocation;
		const referencedFilesCache = this._referencedFilesCache;
		try {
			// rewritten files may reference different names now
			for (const name of writtenNames) referencedFilesCache.delete(name);
			/** @type {Set<string>} */
			const liveFiles = new Set([`index${extension}`, UNREFERENCED_FILE]);
			for (const name of writtenNames) liveFiles.add(`${name}${extension}`);
			/** @type {string[]} */
			const queue = [];
			/**
			 * Marks a file live and queues it for walking its references.
			 * @param {string} name file name without extension
			 */
			const enqueue = (name) => {
				const file = `${name}${extension}`;
				if (liveFiles.has(file)) return;
				liveFiles.add(file);
				queue.push(name);
			};
			for (const name of retainedNames) enqueue(name);
			while (queue.length > 0) {
				const name = /** @type {string} */ (queue.pop());
				const file = `${cacheLocation}/${name}${extension}`;
				// an unchanged mtime proves the memo entry still matches the disk
				/** @type {number} */
				const mtimeMs = await new Promise((resolve, reject) => {
					fs.stat(file, (err, stats) => {
						if (err) return reject(err);
						resolve(/** @type {IStats} */ (stats).mtimeMs);
					});
				});
				const entry = referencedFilesCache.get(name);
				let referenced;
				if (entry !== undefined && entry.mtimeMs === mtimeMs) {
					referenced = entry.referenced;
				} else {
					referenced = await getReferencedFilenames(fs, file);
					referencedFilesCache.set(name, { mtimeMs, referenced });
				}
				for (const referencedName of referenced) enqueue(referencedName);
			}
			/** @type {string[]} */
			const files = await new Promise((resolve, reject) => {
				fs.readdir(cacheLocation, (err, files) => {
					if (err) return reject(err);
					resolve(/** @type {string[]} */ (files));
				});
			});
			const seenFiles = await this._readUnreferencedFiles();
			const now = Date.now();
			// every store rewrites the index backup, so a recorded time would age a file
			// that is in fact new; renaming carries the previous index mtime onto it
			const indexBackup = `index${extension}.old`;
			/** @type {UnreferencedFiles} */
			const stillUnreferenced = new Map();
			let deletedCount = 0;
			const fileSet = new Set(files);
			for (const file of files) {
				if (typeof file !== "string" || liveFiles.has(file)) continue;
				const match = PACK_FILE_REGEXP.exec(file);
				if (match === null) continue;
				// a pack of another compression is left over from an earlier setting,
				// unless its index exists: then another cache shares this directory
				if (match[1] !== extension && fileSet.has(`index${match[1]}`)) {
					continue;
				}
				const path = `${cacheLocation}/${file}`;
				/** @type {IStats | undefined} */
				const stats = await new Promise((resolve) => {
					fs.stat(path, (err, stats) => {
						resolve(err ? undefined : /** @type {IStats} */ (stats));
					});
				});
				if (stats === undefined || !stats.isFile()) continue;
				/** @type {number} */
				const size = stats.size;
				const seen = seenFiles.get(file);
				// a differing size means the name was rewritten, so it is a new orphan
				const firstSeen =
					seen !== undefined && seen.size === size ? seen.firstSeen : now;
				const expireTime = now - CLEANUP_GRACE_PERIOD;
				/** @type {number} */
				const mtimeMs = stats.mtimeMs;
				// either signal is enough: modification times are lost when a cache is
				// restored, and recorded times are lost when the cache directory is new
				const expired =
					mtimeMs <= expireTime ||
					(file !== indexBackup &&
						firstSeen <= expireTime &&
						mtimeMs <= now - CLEANUP_RECENT_WRITE_PERIOD);
				if (expired) {
					/** @type {boolean} */
					const deleted = await new Promise((resolve) => {
						/** @type {NonNullable<IntermediateFileSystem["unlink"]>} */
						(fs.unlink)(path, (err) => resolve(!err));
					});
					if (deleted) {
						deletedCount++;
						continue;
					}
				}
				if (file !== indexBackup) {
					stillUnreferenced.set(file, { firstSeen, size });
				}
			}
			await this._writeUnreferencedFiles(stillUnreferenced, seenFiles.size > 0);
			// drop entries of files that are no longer alive
			for (const name of referencedFilesCache.keys()) {
				if (!liveFiles.has(`${name}${extension}`)) {
					referencedFilesCache.delete(name);
				}
			}
			if (deletedCount > 0) {
				this.logger.log("Deleted %d unused cache files", deletedCount);
			}
		} catch (err) {
			this.logger.warn(
				`Cleanup of unused cache files failed: ${/** @type {Error} */ (err)}`
			);
			this.logger.debug(/** @type {Error} */ (err).stack);
		}
		this.logger.timeEnd("cleanup unused cache files");
	}

	clear() {
		this.fileSystemInfo.clear();
		this.buildDependencies.clear();
		this.newBuildDependencies.clear();
		this.newOptionalBuildDependencies.clear();
		this.resolveBuildDependenciesSnapshot = undefined;
		this.resolveResults = undefined;
		this.buildSnapshot = undefined;
		this.packPromise = undefined;
	}
}

module.exports = PackFileCacheStrategy;
