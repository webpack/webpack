/*
	MIT License https://www.opensource.org/licenses/mit-license.php
*/

"use strict";

/** @import { TimeInfoEntries } from "../fs/fs.js" */

/**
 * @typedef {object} WatchTimeInfo
 * @property {TimeInfoEntries=} fileTimestamps file times
 * @property {TimeInfoEntries=} contextTimestamps directory times
 */

/** @type {WeakMap<WatchTimeInfo, WatchTimeInfo>} */
const internalTimeInfo = new WeakMap();

/**
 * Retrieves the original maps for webpack's internal lookups without filling
 * the lazy Watchpack snapshot.
 * @param {WatchTimeInfo} compiler compiler
 * @returns {WatchTimeInfo} time info
 */
const getWatchTimeInfo = (compiler) =>
	internalTimeInfo.get(compiler) || compiler;

/**
 * Publishes a new set of watch timestamps. Accessing a public map must fill
 * its native Map entries first: native methods and serializers do not invoke
 * the lazy view's overridden methods.
 * @param {WatchTimeInfo} compiler compiler
 * @param {TimeInfoEntries | undefined} fileTimestamps file times
 * @param {TimeInfoEntries | undefined} contextTimestamps directory times
 * @returns {void}
 */
const setWatchTimeInfo = (compiler, fileTimestamps, contextTimestamps) => {
	const previous = internalTimeInfo.get(compiler);
	if (previous) {
		previous.fileTimestamps = fileTimestamps;
		previous.contextTimestamps = contextTimestamps;
		return;
	}
	if (!fileTimestamps && !contextTimestamps) {
		compiler.fileTimestamps = fileTimestamps;
		compiler.contextTimestamps = contextTimestamps;
		return;
	}
	const timeInfo = { fileTimestamps, contextTimestamps };
	internalTimeInfo.set(compiler, timeInfo);
	for (const key of /** @type {const} */ ([
		"fileTimestamps",
		"contextTimestamps"
	])) {
		Object.defineProperty(compiler, key, {
			enumerable: true,
			configurable: true,
			get() {
				const map = timeInfo[key];
				// Reading size fills the snapshot in place. No extra map copy.
				if (map) Reflect.get(map, "size");
				return map;
			},
			set(/** @type {TimeInfoEntries | undefined} */ map) {
				timeInfo[key] = map;
			}
		});
	}
};

module.exports = { getWatchTimeInfo, setWatchTimeInfo };
