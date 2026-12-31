"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");
const NodeWatchFileSystem = require("../../lib/node/NodeWatchFileSystem");

const fixtures = path.join(__dirname, "../helpers/compiler");
const file = path.join(fixtures, "a.js");

/** @typedef {InstanceType<typeof import("watchpack")>} Watchpack */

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

	it("leaves an unsupported ignored option to watchpack", () => {
		expect(() =>
			watch({
				aggregateTimeout: 20,
				// @ts-expect-error a number is no `ignored` option, which watchpack rejects
				ignored: 42
			})
		).toThrow("Invalid option for 'ignored'");
	});

	describe("between two builds", () => {
		/** @type {string} */
		let directory;
		/** @type {string[]} */
		let files;
		/** @type {NodeWatchFileSystem} */
		let wfs;

		beforeEach(() => {
			directory = fs.mkdtempSync(path.join(os.tmpdir(), "webpack-watch-"));
			files = ["a.js", "b.js", "c.js"].map((name) =>
				path.join(directory, name)
			);
			// old enough that a watcher reports none of them when it starts
			for (const name of files) {
				fs.writeFileSync(name, "0");
				fs.utimesSync(name, 1, 1);
			}
			wfs = new NodeWatchFileSystem(
				/** @type {import("../../lib/fs/fs").InputFileSystem} */ ({
					purge: () => {}
				})
			);
		});

		afterEach(() => {
			if (wfs.watcher) wfs.watcher.close();
			fs.rmSync(directory, { recursive: true, force: true });
		});

		/**
		 * Watches as a build that started now does.
		 * @param {string[]} watched the files
		 * @param {import("../../lib/fs/fs").WatchOptions=} options watch options
		 * @param {number=} startTime when the build started
		 * @param {string[]=} directories the directories
		 * @returns {{ watcher: Watchpack, handle: import("../../lib/fs/fs").Watcher, changed: Promise<string[]>, undelayed: string[] }} the watcher and what it reports
		 */
		const start = (
			watched,
			options = { aggregateTimeout: 5 },
			startTime = Date.now(),
			directories = []
		) => {
			/** @type {string[]} */
			const undelayed = [];
			/** @type {(changes: string[]) => void} */
			let resolve;
			/** @type {Promise<string[]>} */
			const changed = new Promise((_resolve) => {
				resolve = _resolve;
			});
			const handle = wfs.watch(
				watched,
				directories,
				[],
				startTime,
				options,
				(err, fileTimes, contextTimes, changes, removals) => {
					resolve([...(changes || []), ...(removals || [])]);
				},
				(name) => undelayed.push(name)
			);
			return {
				watcher: /** @type {Watchpack} */ (wfs.watcher),
				handle,
				changed,
				undelayed
			};
		};

		/**
		 * Waits until the watcher finished its first scan.
		 * @param {Watchpack} watcher the watcher
		 * @returns {Promise<void>} resolves when it did
		 */
		const ready = (watcher) =>
			new Promise((resolve) => {
				watcher.once("ready", () => resolve());
			});

		/**
		 * Waits for a time.
		 * @param {number} ms the time
		 * @returns {Promise<void>} resolves after it
		 */
		const wait = (ms) =>
			new Promise((resolve) => {
				setTimeout(resolve, ms);
			});

		it("keeps the watcher, and the watchers of the paths still watched", async () => {
			const [a, b, c] = files;
			const first = start([a, b]);
			const watcherOfA = first.watcher.fileWatchers.get(a);
			await ready(first.watcher);
			fs.writeFileSync(a, "1");
			expect(await first.changed).toEqual([a]);
			await wait(20);

			const second = start([a, c]);
			expect(second.watcher).toBe(first.watcher);
			expect(second.watcher.fileWatchers.get(a)).toBe(watcherOfA);
			expect([...second.watcher.fileWatchers.keys()]).toEqual([a, c]);
			await ready(second.watcher);
			fs.writeFileSync(c, "1");
			expect(await second.changed).toEqual([c]);
			// each call reports to its own callbacks
			expect(first.undelayed).toEqual([a]);
			expect(second.undelayed).toEqual([c]);
		});

		it("keeps the watcher after a change in a watched directory", async () => {
			const [a, b] = files;
			const first = start([], undefined, undefined, [directory]);
			await ready(first.watcher);
			fs.writeFileSync(a, "1");
			expect(await first.changed).toEqual([directory]);
			await wait(20);

			const second = start([], undefined, undefined, [directory]);
			expect(second.watcher).toBe(first.watcher);
			fs.writeFileSync(b, "1");
			expect(await second.changed).toEqual([directory]);
		});

		it("reports a file changed while the build ran", async () => {
			const [a, b] = files;
			const first = start([a, b]);
			await ready(first.watcher);
			fs.writeFileSync(a, "1");
			await first.changed;
			await wait(20);

			const startTime = Date.now();
			fs.writeFileSync(b, "1");
			while (first.watcher.aggregatedChanges.size === 0) await wait(5);
			const second = start([a, b], undefined, startTime);
			expect(second.watcher).not.toBe(first.watcher);
			expect(await second.changed).toEqual([b]);
		});

		it("reports a file removed while the build ran", async () => {
			const [a, b] = files;
			const first = start([a, b]);
			await ready(first.watcher);
			fs.writeFileSync(a, "1");
			await first.changed;
			await wait(20);

			const startTime = Date.now();
			fs.unlinkSync(b);
			while (first.watcher.aggregatedRemovals.size === 0) await wait(5);
			const second = start([a, b], undefined, startTime);
			expect(second.watcher).not.toBe(first.watcher);
			expect(await second.changed).toEqual([b]);
		});

		it("reports a file again whose change is too recent to trust", async () => {
			const [a] = files;
			const startTime = Date.now();
			const first = start([a], undefined, startTime);
			await ready(first.watcher);
			fs.writeFileSync(a, "1");
			await first.changed;

			const second = start([a], undefined, startTime);
			expect(second.watcher).not.toBe(first.watcher);
			expect(await second.changed).toEqual([a]);
		});

		it("creates a watcher when the options changed, or the last one runs or closed", () => {
			const first = start(files);
			const second = start(files);
			expect(second.watcher).not.toBe(first.watcher);
			second.handle.pause();
			const third = start(files, { aggregateTimeout: 6 });
			expect(third.watcher).not.toBe(second.watcher);
			third.handle.close();
			const fourth = start(files, { aggregateTimeout: 6 });
			expect(fourth.watcher).not.toBe(third.watcher);
		});
	});
});
