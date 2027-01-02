"use strict";

const {
	getWatchTimeInfo,
	setWatchTimeInfo
} = require("../../lib/watch/WatchTimeInfo");
const webpack = require("../..");

/** @import { TimeInfoEntries } from "../../lib/fs/fs.js" */

describe("WatchTimeInfo", () => {
	it("fills only the requested public map and preserves map identity", () => {
		const compiler = webpack({ mode: "none", context: __dirname });
		/** @extends {Map<string, null>} */
		class LazyMap extends Map {
			get size() {
				super.set("file", null);
				return super.size;
			}
		}
		const files = new LazyMap();
		const contexts = new LazyMap();
		setWatchTimeInfo(compiler, files, contexts);
		expect(getWatchTimeInfo(compiler).fileTimestamps).toBe(files);
		expect(getWatchTimeInfo(compiler).contextTimestamps).toBe(contexts);
		expect(Map.prototype.has.call(files, "file")).toBe(false);
		expect(Map.prototype.has.call(contexts, "file")).toBe(false);
		expect(compiler.fileTimestamps).toBe(files);
		expect(Map.prototype.has.call(files, "file")).toBe(true);
		expect(Map.prototype.has.call(contexts, "file")).toBe(false);
		expect(compiler.contextTimestamps).toBe(contexts);
		expect(Map.prototype.has.call(contexts, "file")).toBe(true);
		/** @type {TimeInfoEntries} */
		const replacement = new Map();
		compiler.fileTimestamps = replacement;
		expect(getWatchTimeInfo(compiler).fileTimestamps).toBe(replacement);
		setWatchTimeInfo(compiler, undefined, undefined);
		expect(compiler.fileTimestamps).toBeUndefined();
		expect(compiler.contextTimestamps).toBeUndefined();
		expect(Object.keys(compiler)).toContain("fileTimestamps");
		expect(Object.keys(compiler)).toContain("contextTimestamps");
	});
});
