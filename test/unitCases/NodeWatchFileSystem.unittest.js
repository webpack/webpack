"use strict";

const path = require("path");
const NodeWatchFileSystem = require("../../lib/node/NodeWatchFileSystem");

const fixtures = path.join(__dirname, "../helpers/compiler");
const file = path.join(fixtures, "a.js");

/** @type {{ close: () => void }[]} */
let watchers;

/**
 * Starts a watcher over the same file with the given options.
 * @param {import("../../lib/fs/fs").WatchOptions} options watch options
 * @returns {InstanceType<typeof import("watchpack")>} the watchpack instance behind it
 */
const watch = (options) => {
	const wfs = new NodeWatchFileSystem(
		/** @type {import("../../lib/fs/fs").InputFileSystem} */ ({})
	);
	watchers.push(
		wfs.watch(
			[file],
			[],
			[],
			Date.now(),
			options,
			() => {},
			() => {}
		)
	);
	return /** @type {InstanceType<typeof import("watchpack")>} */ (wfs.watcher);
};

describe("NodeWatchFileSystem", () => {
	beforeEach(() => {
		watchers = [];
	});

	afterEach(() => {
		for (const watcher of watchers) watcher.close();
	});

	// Sharing the pool is what keeps a MultiCompiler from scanning every watched
	// directory once per child.
	it("shares one watcher pool between equal options", () => {
		const a = watch({ aggregateTimeout: 20 });
		const b = watch({ aggregateTimeout: 20 });

		expect(b.watcherManager).toBe(a.watcherManager);
		expect(a.watcherManager.directoryWatchers.size).toBe(1);
	});

	it("shares one pool between different aggregateTimeout, each keeping its own", () => {
		const a = watch({ aggregateTimeout: 20 });
		const b = watch({ aggregateTimeout: 300 });

		expect(b.watcherManager).toBe(a.watcherManager);
		expect(a.aggregateTimeout).toBe(20);
		expect(b.aggregateTimeout).toBe(300);
	});

	it("keeps separate pools for different ignored patterns", () => {
		const a = watch({ aggregateTimeout: 20, ignored: "**/a" });
		const b = watch({ aggregateTimeout: 20, ignored: "**/b" });
		const c = watch({ aggregateTimeout: 20, ignored: ["**/a"] });

		expect(b.watcherManager).not.toBe(a.watcherManager);
		expect(c.watcherManager).not.toBe(a.watcherManager);
	});

	it("shares equal ignored patterns given as arrays", () => {
		const a = watch({ aggregateTimeout: 20, ignored: ["**/a", "**/b"] });
		const b = watch({ aggregateTimeout: 20, ignored: ["**/a", "**/b"] });

		expect(b.watcherManager).toBe(a.watcherManager);
	});

	it("keeps separate pools for different poll and followSymlinks", () => {
		const a = watch({ aggregateTimeout: 20 });
		const b = watch({ aggregateTimeout: 20, poll: 100 });
		const c = watch({ aggregateTimeout: 20, followSymlinks: true });

		expect(b.watcherManager).not.toBe(a.watcherManager);
		expect(c.watcherManager).not.toBe(a.watcherManager);
	});

	it("shares equal ignored RegExps", () => {
		const a = watch({ aggregateTimeout: 20, ignored: /node_modules/ });
		const b = watch({ aggregateTimeout: 20, ignored: /node_modules/ });
		const c = watch({ aggregateTimeout: 20, ignored: /node_modules/i });

		expect(b.watcherManager).toBe(a.watcherManager);
		expect(c.watcherManager).not.toBe(a.watcherManager);
	});

	// A global RegExp keeps its `lastIndex` between tests, so it is no value.
	it("shares an ignored global RegExp only when it is the same reference", () => {
		const ignored = /node_modules/g;
		const a = watch({ aggregateTimeout: 20, ignored });
		const b = watch({ aggregateTimeout: 20, ignored });
		const c = watch({ aggregateTimeout: 20, ignored: /node_modules/g });

		expect(b.watcherManager).toBe(a.watcherManager);
		expect(c.watcherManager).not.toBe(a.watcherManager);
	});

	// The pool is keyed by value, so the entry must not stay attached to the
	// caller's object. Values are unique to this case: the map is module state.
	it("does not hand a later caller options mutated by an earlier one", () => {
		const mutated = { aggregateTimeout: 4321, ignored: ["**/mutated"] };
		watch(mutated);
		mutated.aggregateTimeout = 5000;
		mutated.ignored[0] = "**/other";

		const later = watch({ aggregateTimeout: 4321, ignored: ["**/mutated"] });

		expect(later.aggregateTimeout).toBe(4321);
		expect(later.options.ignored).toEqual(["**/mutated"]);
	});

	it("purges what a later call stops watching", () => {
		/** @type {Parameters<import("../../lib/fs/fs").Purge>[]} */
		const purges = [];
		const wfs = new NodeWatchFileSystem(
			/** @type {import("../../lib/fs/fs").InputFileSystem} */ ({
				purge: (items, options) => {
					purges.push([items, options]);
				}
			})
		);
		const [kept, moved, dropped, directory, missing] = [
			"a.js",
			"b.js",
			"c.js",
			"directory",
			"missing.js"
		].map((name) => path.join(fixtures, name));
		const start = (
			/** @type {string[]} */ files,
			/** @type {string[]} */ directories,
			/** @type {string[]} */ missingFiles
		) =>
			watchers.push(
				wfs.watch(
					files,
					directories,
					missingFiles,
					Date.now(),
					{},
					() => {},
					() => {}
				)
			);
		start([kept, moved, dropped], [directory], [missing]);
		expect(purges).toEqual([]);
		start([kept], [], [moved]);
		expect(purges).toEqual([[[dropped, directory, missing], { exact: true }]]);
		start([kept], [], [moved]);
		expect(purges).toHaveLength(1);
	});

	it("purges what an array held when watched, though its caller changes it", () => {
		/** @type {Parameters<import("../../lib/fs/fs").Purge>[]} */
		const purges = [];
		const wfs = new NodeWatchFileSystem(
			/** @type {import("../../lib/fs/fs").InputFileSystem} */ ({
				purge: (items, options) => {
					purges.push([items, options]);
				}
			})
		);
		const dropped = path.join(fixtures, "c.js");
		const files = [file, dropped];
		watchers.push(
			wfs.watch(
				files,
				[],
				[],
				Date.now(),
				{},
				() => {},
				() => {}
			)
		);
		files.pop();
		watchers.push(
			wfs.watch(
				[file],
				[],
				[],
				Date.now(),
				{},
				() => {},
				() => {}
			)
		);
		expect(purges).toEqual([[[dropped], { exact: true }]]);
	});

	it("hands watchpack a one-shot iterable it read itself", () => {
		const wfs = new NodeWatchFileSystem(
			/** @type {import("../../lib/fs/fs").InputFileSystem} */ ({
				purge: () => {}
			})
		);
		const start = (
			/** @type {Iterable<string>} */ files,
			/** @type {Iterable<string>} */ missing
		) =>
			watchers.push(
				wfs.watch(
					files,
					[],
					missing,
					Date.now(),
					{},
					() => {},
					() => {}
				)
			);
		start([file], []);
		// the second call compares against the first, reading these once
		start([file].values(), [].values());
		const watcher =
			/** @type {InstanceType<typeof import("watchpack")>} */
			(wfs.watcher);
		expect([...watcher.fileWatchers.keys()]).toEqual([file]);
	});

	it.each(["change", "replace", "rename", "paused"])(
		"purges a watched file correctly after %s",
		(scenario) => {
			/** @type {Parameters<import("../../lib/fs/fs").Purge>[]} */
			const purges = [];
			const wfs = new NodeWatchFileSystem(
				/** @type {import("../../lib/fs/fs").InputFileSystem} */ ({
					purge: (items, options) => {
						purges.push([items, options]);
					}
				})
			);
			const handle = wfs.watch(
				[file],
				[],
				[],
				Date.now(),
				{},
				() => {},
				() => {}
			);
			watchers.push(handle);
			const watcher = /** @type {InstanceType<typeof import("watchpack")>} */ (
				wfs.watcher
			);
			watcher.emit("change", file, 0, "change", "change");
			if (scenario === "rename") {
				// what watchpack emits when a symlink to a directory is renamed over the file
				watcher.emit("change", file, 0, "rename", "change");
			}
			if (scenario === "replace") {
				watcher.emit("remove", file, "rename");
				watcher.emit("change", file, 0, "rename", "add");
				// An edit after the replacement must not undo the prefix purge.
				watcher.emit("change", file, 0, "change", "change");
			}
			if (scenario === "paused") {
				handle.pause();
				watcher.aggregatedChanges.add(file);
				if (!handle.getInfo) throw new Error("Missing getInfo");
				handle.getInfo();
			} else {
				watcher.emit("aggregated", new Set([file]), new Set());
			}
			expect(purges).toEqual([
				[
					file,
					scenario === "change"
						? { exact: true, readdirPrefix: true }
						: undefined
				]
			]);
		}
	);

	it("leaves an unsupported ignored option to watchpack", () => {
		expect(() =>
			watch({
				aggregateTimeout: 20,
				// @ts-expect-error a number is no `ignored` option, which watchpack rejects
				ignored: 42
			})
		).toThrow("Invalid option for 'ignored'");
	});
});
