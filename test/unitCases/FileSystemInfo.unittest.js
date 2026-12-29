"use strict";

/** @import { FileSystemInfoEntry, ResolveBuildDependenciesResult, SnapshotOptions } from "../../lib/fs/FileSystemInfo" */
/** @typedef {InstanceType<typeof import("../../lib/fs/FileSystemInfo").Snapshot>} Snapshot */
/** @import WebpackError from "../../lib/errors/WebpackError" */
/** @import { IFs } from "memfs" */
/** @import { InputFileSystem } from "../../lib/fs/fs" */
/** @import { Logger } from "../../lib/logging/Logger" */
/** @import { ComplexSerializableType } from "../../lib/serialization/types" */

const nodeFs = require("fs");
const os = require("os");
const path = require("path");
const util = require("util");
const { CachedInputFileSystem } = require("enhanced-resolve");
const { Volume, createFsFromVolume } = require("memfs");
const FileSystemInfo = require("../../lib/fs/FileSystemInfo");
const { fixture } = require("../helpers/fixture");
const { buffersSerializer } = require("../../lib/util/serialization");

/** @typedef {"warn" | "info" | "log" | "debug"} LogMethod */
/** @typedef {FileSystemInfo & { logs: string[] } & Record<LogMethod, string[]>} TestFsInfo */
/** @typedef {Snapshot & { name?: string }} NamedSnapshot */
/** @typedef {NonNullable<Snapshot["contextTimestamps"]>} ContextTimestamps */
/** @typedef {Parameters<IFs["readlink"]>[2]} ReadlinkCallback */
/** @typedef {Parameters<IFs["lstat"]>[2]} LstatCallback */

/** @type {LogMethod[]} */
const logMethods = ["warn", "info", "log", "debug"];

/**
 * @returns {Logger} a logger that throws on errors, tests set its other methods
 */
const createThrowingLogger = () => {
	/** @type {Pick<Logger, "error">} */
	const logger = {
		error: (...args) => {
			throw new Error(util.format(...args));
		}
	};
	return /** @type {Logger} */ (logger);
};

describe("FileSystemInfo", () => {
	afterEach(() => {
		// restore the spy created with spyOn
		jest.restoreAllMocks();
	});

	const files = [
		"/path/file.txt",
		"/path/nested/deep/file.txt",
		"/path/nested/deep/ignored.txt",
		"/path/context+files/file.txt",
		"/path/context+files/sub/file.txt",
		"/path/context+files/sub/ignored.txt",
		"/path/node_modules/package/file.txt",
		"/path/cache/package-1234/file.txt",
		"/path/circular/circular/file2.txt",
		"/path/nested/deep/symlink/file.txt",
		"/path/context+files/sub/symlink/file.txt",
		"/path/context/sub/symlink/file.txt",
		"/path/missing.txt",
		"/path/node_modules/@foo/package1/index.js",
		"/path/node_modules/@foo/package2/index.js",
		"/path/node_modules/bar-package3/index.js"
	];
	const directories = [
		"/path/context+files",
		"/path/context",
		"/path/missing",
		"/path/node_modules/package",
		"/path/node_modules/missing",
		"/path/node_modules/@foo",
		"/path/node_modules/@foo/package1",
		"/path/node_modules/@foo/package2",
		"/path/node_modules/bar-package3",
		"/path/cache/package-1234",
		"/path/cache/package-missing"
	];
	const missing = [
		"/path/package.json",
		"/path/file2.txt",
		"/path/context+files/file2.txt",
		"/path/node_modules/package.txt",
		"/path/node_modules/package/missing.txt",
		"/path/cache/package-2345",
		"/path/cache/package-1234/missing.txt",
		"/path/ignored.txt"
	];
	const ignored = [
		"/path/nested/deep/ignored.txt",
		"/path/context+files/sub/ignored.txt",
		"/path/context/sub/ignored.txt",
		"/path/ignored.txt",
		"/path/node_modules/package/ignored.txt",
		"/path/cache/package-1234/ignored.txt"
	];
	const unmanagedPaths = [
		"/path/node_modules/@foo/package1",
		"/path/node_modules/@foo/package2",
		"/path/node_modules/bar-package3"
	];
	const managedPaths = ["/path/node_modules"];
	const immutablePaths = ["/path/cache"];
	const createFs = () => {
		const fs = createFsFromVolume(new Volume());
		fs.mkdirSync("/path/context+files/sub", { recursive: true });
		fs.mkdirSync("/path/context/sub", { recursive: true });
		fs.mkdirSync("/path/nested/deep", { recursive: true });
		fs.mkdirSync("/path/node_modules/package", { recursive: true });
		fs.mkdirSync("/path/node_modules/@foo", { recursive: true });
		fs.mkdirSync("/path/node_modules/@foo/package1", { recursive: true });
		fs.mkdirSync("/path/node_modules/@foo/package2", { recursive: true });
		fs.mkdirSync("/path/node_modules/bar-package3", { recursive: true });
		fs.mkdirSync("/path/cache/package-1234", { recursive: true });
		fs.mkdirSync("/path/folder/context", { recursive: true });
		fs.mkdirSync("/path/folder/context+files", { recursive: true });
		fs.mkdirSync("/path/folder/nested", { recursive: true });
		fs.writeFileSync("/path/file.txt", "Hello World");
		fs.writeFileSync("/path/file2.txt", "Hello World2");
		fs.writeFileSync("/path/nested/deep/file.txt", "Hello World");
		fs.writeFileSync("/path/nested/deep/ignored.txt", "Ignored");
		fs.writeFileSync("/path/context+files/file.txt", "Hello World");
		fs.writeFileSync("/path/context+files/file2.txt", "Hello World2");
		fs.writeFileSync("/path/context+files/sub/file.txt", "Hello World");
		fs.writeFileSync("/path/context+files/sub/file2.txt", "Hello World2");
		fs.writeFileSync("/path/context+files/sub/file3.txt", "Hello World3");
		fs.writeFileSync("/path/context+files/sub/ignored.txt", "Ignored");
		fs.writeFileSync("/path/context/file.txt", "Hello World");
		fs.writeFileSync("/path/context/file2.txt", "Hello World2");
		fs.writeFileSync("/path/context/sub/file.txt", "Hello World");
		fs.writeFileSync("/path/context/sub/file2.txt", "Hello World2");
		fs.writeFileSync("/path/context/sub/file3.txt", "Hello World3");
		fs.writeFileSync("/path/context/sub/ignored.txt", "Ignored");
		fs.writeFileSync(
			"/path/node_modules/package/package.json",
			JSON.stringify({ name: "package", version: "1.0.0" })
		);
		fs.writeFileSync("/path/node_modules/package/file.txt", "Hello World");
		fs.writeFileSync("/path/node_modules/package/ignored.txt", "Ignored");
		fs.writeFileSync(
			"/path/cache/package-1234/package.json",
			JSON.stringify({ name: "package", version: "1.0.0" })
		);
		fs.writeFileSync("/path/cache/package-1234/file.txt", "Hello World");
		fs.writeFileSync("/path/cache/package-1234/ignored.txt", "Ignored");
		fs.symlinkSync("/path", "/path/circular", "dir");
		fs.writeFileSync("/path/folder/context/file.txt", "Hello World");
		fs.writeFileSync("/path/folder/context+files/file.txt", "Hello World");
		fs.writeFileSync("/path/folder/nested/file.txt", "Hello World");
		fs.writeFileSync(
			"/path/node_modules/@foo/package1/index.js",
			"Hello World"
		);
		fs.writeFileSync(
			"/path/node_modules/@foo/package2/index.js",
			"Hello World"
		);
		fs.writeFileSync("/path/node_modules/bar-package3/index.js", "Hello World");
		fs.symlinkSync("/path/folder/context", "/path/context/sub/symlink", "dir");
		fs.symlinkSync(
			"/path/folder/context+files",
			"/path/context+files/sub/symlink",
			"dir"
		);
		fs.symlinkSync("/path/folder/nested", "/path/nested/deep/symlink", "dir");
		return fs;
	};

	const createFsInfo = (
		/** @type {IFs | InstanceType<typeof CachedInputFileSystem>} */ fs
	) => {
		const logger = createThrowingLogger();
		const fsInfo = /** @type {TestFsInfo} */ (
			new FileSystemInfo(/** @type {InputFileSystem & IFs} */ (fs), {
				logger,
				unmanagedPaths,
				managedPaths,
				immutablePaths,
				hashFunction: "sha256"
			})
		);
		for (const method of logMethods) {
			fsInfo.logs = [];
			fsInfo[method] = [];
			logger[method] = (...args) => {
				const msg = util.format(...args);
				/** @type {string[]} */ (fsInfo[method]).push(msg);
				/** @type {string[]} */ (fsInfo.logs).push(`[${method}] ${msg}`);
			};
		}
		fsInfo.addFileTimestamps(new Map(ignored.map((i) => [i, "ignore"])));
		return fsInfo;
	};

	const createSnapshot = (
		/** @type {IFs} */ fs,
		/** @type {SnapshotOptions} */ options,
		/** @type {(err?: Error | null, snapshot?: Snapshot | null, snapshot2?: Snapshot | null) => void} */ callback
	) => {
		const fsInfo = createFsInfo(fs);
		fsInfo.createSnapshot(
			Date.now() + 10000,
			files,
			directories,
			missing,
			options,
			(err, snapshot) => {
				if (err) return callback(err);
				/** @type {NamedSnapshot} */ (snapshot).name = "initial snapshot";
				// create another one to test the caching
				fsInfo.createSnapshot(
					Date.now() + 10000,
					files,
					directories,
					missing,
					options,
					(err, snapshot2) => {
						if (err) return callback(err);
						/** @type {NamedSnapshot} */ (snapshot2).name = "cached snapshot";
						callback(null, snapshot, snapshot2);
					}
				);
			}
		);
	};

	/**
	 * @param {ComplexSerializableType} object what to copy
	 * @returns {ComplexSerializableType} the copy, as the buffers serializer reads it back
	 */
	const clone = (object) => {
		const serialized = buffersSerializer.serialize(object, {});
		// typed async, but its middlewares all run synchronously
		return /** @type {ComplexSerializableType} */ (
			buffersSerializer.deserialize(serialized, {})
		);
	};

	const expectSnapshotsState = (
		/** @type {IFs} */ fs,
		/** @type {Snapshot | null | undefined} */ snapshot,
		/** @type {Snapshot | null | undefined} */ snapshot2,
		/** @type {boolean} */ expected,
		/** @type {(err?: Error | null) => void} */ callback
	) => {
		expectSnapshotState(fs, snapshot, expected, (err) => {
			if (err) return callback(err);
			if (!snapshot2) return callback();
			expectSnapshotState(fs, snapshot2, expected, callback);
		});
	};

	const expectSnapshotState = (
		/** @type {IFs} */ fs,
		/** @type {Snapshot | null | undefined} */ snapshot,
		/** @type {boolean} */ expected,
		/** @type {(err?: Error | null) => void} */ callback
	) => {
		const fsInfo = createFsInfo(fs);
		const details = (
			/** @type {Snapshot | null | undefined} */ snapshot
		) => `${fsInfo.logs.join("\n")}
${util.inspect(snapshot, false, Infinity, true)}`;
		fsInfo.checkSnapshotValid(
			/** @type {Snapshot} */ (snapshot),
			(err, valid) => {
				if (err) return callback(err);
				if (valid !== expected) {
					return callback(
						new Error(`Expected snapshot to be ${
							expected ? "valid" : "invalid"
						} but it is ${valid ? "valid" : "invalid"}:
${details(snapshot)}`)
					);
				}
				// Another try to check if direct caching works
				fsInfo.checkSnapshotValid(
					/** @type {Snapshot} */ (snapshot),
					(err, valid) => {
						if (err) return callback(err);
						if (valid !== expected) {
							return callback(
								new Error(`Expected snapshot lead to the same result when directly cached:
${details(snapshot)}`)
							);
						}
						// Another try to check if indirect caching works
						fsInfo.checkSnapshotValid(
							/** @type {Snapshot} */ (clone(snapshot)),
							(err, valid) => {
								if (err) return callback(err);
								if (valid !== expected) {
									return callback(
										new Error(`Expected snapshot lead to the same result when indirectly cached:
${details(snapshot)}`)
									);
								}
								callback();
							}
						);
					}
				);
			}
		);
	};

	const updateFile = (
		/** @type {IFs} */ fs,
		/** @type {string} */ filename
	) => {
		const oldContent = /** @type {string} */ (
			fs.readFileSync(filename, "utf8")
		);
		const before = fs.statSync(filename);
		if (filename.endsWith(".json")) {
			const data = JSON.parse(oldContent);
			fs.writeFileSync(
				filename,
				JSON.stringify({
					...data,
					version: `${data.version}.1`
				})
			);
		} else {
			fs.writeFileSync(filename, `${oldContent}!`);
		}
		// `tsh` mode reads a context's hash only once its timestamps differ, so a
		// write that lands in the same clock tick hides the change.
		const mtime = new Date(
			Math.max(before.mtime.getTime(), fs.statSync(filename).mtime.getTime()) +
				1
		);
		fs.utimesSync(filename, before.atime, mtime);
	};

	for (const [name, options] of /** @type {[string, SnapshotOptions][]} */ ([
		["timestamp", { timestamp: true }],
		["hash", { hash: true }],
		["tsh", { timestamp: true, hash: true }]
	])) {
		describe(`${name} mode`, () => {
			it("should always accept an empty snapshot", (done) => {
				const fs = createFs();
				const fsInfo = createFsInfo(fs);
				fsInfo.createSnapshot(
					Date.now() + 10000,
					[],
					[],
					[],
					options,
					(err, snapshot) => {
						if (err) return done(err);
						const fs = createFs();
						expectSnapshotState(fs, snapshot, true, done);
					}
				);
			});

			it("should accept a snapshot when fs is unchanged", (done) => {
				const fs = createFs();
				createSnapshot(fs, options, (err, snapshot, snapshot2) => {
					if (err) return done(err);
					expectSnapshotsState(fs, snapshot, snapshot2, true, done);
				});
			});

			const ignoredFileChanges = [
				"/path/nested/deep/ignored.txt",
				"/path/context+files/sub/ignored.txt"
			];

			for (const fileChange of [
				"/path/file.txt",
				"/path/file2.txt",
				"/path/nested/deep/file.txt",
				"/path/context+files/file.txt",
				"/path/context+files/file2.txt",
				"/path/context+files/sub/file.txt",
				"/path/context+files/sub/file2.txt",
				"/path/context+files/sub/file3.txt",
				"/path/context/file.txt",
				"/path/context/file2.txt",
				"/path/context/sub/file.txt",
				"/path/context/sub/file2.txt",
				"/path/context/sub/file3.txt",
				"/path/node_modules/package/package.json",
				"/path/folder/context/file.txt",
				"/path/folder/context+files/file.txt",
				"/path/folder/nested/file.txt",
				"/path/node_modules/@foo/package1/index.js",
				"/path/node_modules/@foo/package2/index.js",
				"/path/node_modules/bar-package3/index.js",
				...(name !== "timestamp" ? ignoredFileChanges : []),
				...(name === "hash" ? ["/path/context/sub/ignored.txt"] : [])
			]) {
				it(`should invalidate the snapshot when ${fileChange} is changed`, (done) => {
					const fs = createFs();
					createSnapshot(fs, options, (err, snapshot, snapshot2) => {
						if (err) return done(err);
						updateFile(fs, fileChange);
						expectSnapshotsState(fs, snapshot, snapshot2, false, done);
					});
				});
			}

			for (const fileChange of [
				"/path/node_modules/package/file.txt",
				"/path/node_modules/package/ignored.txt",
				"/path/cache/package-1234/package.json",
				"/path/cache/package-1234/file.txt",
				"/path/cache/package-1234/ignored.txt",
				...(name === "timestamp" ? ignoredFileChanges : []),
				...(name !== "hash" ? ["/path/context/sub/ignored.txt"] : [])
			]) {
				it(`should not invalidate the snapshot when ${fileChange} is changed`, (done) => {
					const fs = createFs();
					createSnapshot(fs, options, (err, snapshot, snapshot2) => {
						if (err) return done(err);
						updateFile(fs, fileChange);
						expectSnapshotsState(fs, snapshot, snapshot2, true, done);
					});
				});
			}

			for (const newFile of [
				"/path/package.json",
				"/path/file2.txt",
				"/path/context+files/file2.txt",
				"/path/node_modules/package.txt"
			]) {
				it(`should invalidate the snapshot when ${newFile} is created`, (done) => {
					const fs = createFs();
					createSnapshot(fs, options, (err, snapshot, snapshot2) => {
						if (err) return done(err);
						fs.writeFileSync(newFile, "New file");
						expectSnapshotsState(fs, snapshot, snapshot2, false, done);
					});
				});
			}

			for (const newFile of [
				"/path/node_modules/package/missing.txt",
				"/path/cache/package-1234/missing.txt",
				"/path/cache/package-2345",
				"/path/ignored.txt"
			]) {
				it(`should not invalidate the snapshot when ${newFile} is created`, (done) => {
					const fs = createFs();
					createSnapshot(fs, options, (err, snapshot, snapshot2) => {
						if (err) return done(err);
						fs.writeFileSync(newFile, "New file");
						expectSnapshotsState(fs, snapshot, snapshot2, true, done);
					});
				});
			}

			if (name !== "timestamp") {
				it("should not invalidate snapshot when only timestamps have changed", (done) => {
					const fs = createFs();
					createSnapshot(fs, options, (err, snapshot, snapshot2) => {
						if (err) return done(err);
						const fs = createFs();
						expectSnapshotsState(fs, snapshot, snapshot2, true, done);
					});
				});
			}
		});
	}

	describe("stable iterables identity", () => {
		const options = { timestamp: true };

		/**
		 * @param {(err?: WebpackError | null, snapshot?: Snapshot | null) => void} callback callback function
		 */
		function getSnapshot(callback) {
			const fs = createFs();
			const fsInfo = createFsInfo(fs);
			fsInfo.createSnapshot(
				Date.now() + 10000,
				files,
				directories,
				missing,
				options,
				callback
			);
		}

		it("should return same iterable for getFileIterable()", (done) => {
			getSnapshot((err, snapshot) => {
				if (err) done(err);
				expect(/** @type {Snapshot} */ (snapshot).getFileIterable()).toEqual(
					/** @type {Snapshot} */ (snapshot).getFileIterable()
				);
				done();
			});
		});

		it("should return same iterable for getContextIterable()", (done) => {
			getSnapshot((err, snapshot) => {
				if (err) done(err);
				expect(/** @type {Snapshot} */ (snapshot).getContextIterable()).toEqual(
					/** @type {Snapshot} */ (snapshot).getContextIterable()
				);
				done();
			});
		});

		it("should return same iterable for getMissingIterable()", (done) => {
			getSnapshot((err, snapshot) => {
				if (err) done(err);
				expect(/** @type {Snapshot} */ (snapshot).getFileIterable()).toEqual(
					/** @type {Snapshot} */ (snapshot).getFileIterable()
				);
				done();
			});
		});
	});

	describe("hasAnyPath", () => {
		const tracked = "/path/tracked";
		const alsoTracked = "/path/also-tracked";
		const unrelated = Array.from({ length: 10 }, (_, i) => `/path/other-${i}`);

		/** @type {[string, (snapshot: Snapshot) => void][]} */
		const kinds = [
			[
				"file timestamps",
				(s) =>
					s.setFileTimestamps(
						new Map([
							[tracked, null],
							[alsoTracked, null]
						])
					)
			],
			[
				"file hashes",
				(s) =>
					s.setFileHashes(
						new Map([
							[tracked, null],
							[alsoTracked, null]
						])
					)
			],
			[
				"file tshs",
				(s) =>
					s.setFileTshs(
						new Map([
							[tracked, null],
							[alsoTracked, null]
						])
					)
			],
			[
				"managed files",
				(s) => s.setManagedFiles(new Set([tracked, alsoTracked]))
			],
			[
				"context timestamps",
				(s) =>
					s.setContextTimestamps(
						new Map([
							[tracked, null],
							[alsoTracked, null]
						])
					)
			],
			[
				"context hashes",
				(s) =>
					s.setContextHashes(
						new Map([
							[tracked, null],
							[alsoTracked, null]
						])
					)
			],
			[
				"context tshs",
				(s) =>
					s.setContextTshs(
						new Map([
							[tracked, null],
							[alsoTracked, null]
						])
					)
			],
			[
				"managed contexts",
				(s) => s.setManagedContexts(new Set([tracked, alsoTracked]))
			],
			[
				"missing existence",
				(s) =>
					s.setMissingExistence(
						new Map([
							[tracked, false],
							[alsoTracked, false]
						])
					)
			],
			[
				"managed missing",
				(s) => s.setManagedMissing(new Set([tracked, alsoTracked]))
			]
		];

		for (const [kind, track] of kinds) {
			it(`should find a path tracked as ${kind}`, () => {
				const snapshot = new FileSystemInfo.Snapshot();
				track(snapshot);
				// fewer paths than tracked items are looked up one by one
				expect(snapshot.hasAnyPath(new Set([tracked]))).toBe(true);
				expect(snapshot.hasAnyPath(new Set(["/path/other"]))).toBe(false);
				// more paths than tracked items walk the tracked items instead
				expect(snapshot.hasAnyPath(new Set([...unrelated, tracked]))).toBe(
					true
				);
				expect(snapshot.hasAnyPath(new Set(unrelated))).toBe(false);
			});
		}

		it("should ignore the managed item info, like the iterables do", () => {
			const snapshot = new FileSystemInfo.Snapshot();
			snapshot.setManagedItemInfo(new Map([[tracked, "info"]]));
			expect(snapshot.hasAnyPath(new Set([tracked]))).toBe(false);
			expect(new FileSystemInfo.Snapshot().hasAnyPath(new Set([tracked]))).toBe(
				false
			);
		});

		it("should look through the children", () => {
			const leaf = new FileSystemInfo.Snapshot();
			leaf.setFileHashes(
				new Map([
					[tracked, null],
					[alsoTracked, null]
				])
			);
			const chain = new FileSystemInfo.Snapshot();
			chain.setChildren(new Set([leaf]));
			const root = new FileSystemInfo.Snapshot();
			root.setChildren(new Set([chain]));
			expect(root.hasAnyPath(new Set([tracked]))).toBe(true);
			expect(root.hasAnyPath(new Set(["/path/other"]))).toBe(false);

			const siblings = new FileSystemInfo.Snapshot();
			siblings.setChildren(
				new Set([new FileSystemInfo.Snapshot(), chain, leaf])
			);
			expect(siblings.hasAnyPath(new Set([tracked]))).toBe(true);
			expect(siblings.hasAnyPath(new Set(["/path/other"]))).toBe(false);
		});
	});

	describe("path classification cache", () => {
		const options = { timestamp: true };

		/** @type {Pick<Logger, "error" | LogMethod>} */
		const noopLoggerMethods = {
			error: () => {},
			warn: () => {},
			info: () => {},
			log: () => {},
			debug: () => {}
		};
		const noopLogger = /** @type {Logger} */ (noopLoggerMethods);

		const createRegExpFsInfo = (/** @type {IFs} */ fs) =>
			/** @type {TestFsInfo} */ (
				new FileSystemInfo(/** @type {InputFileSystem & IFs} */ (fs), {
					logger: noopLogger,
					unmanagedPaths: [
						/^\/path\/node_modules\/@foo\/package1\//,
						/^\/path\/node_modules\/@foo\/package2\//,
						/^\/path\/node_modules\/bar-package3\//
					],
					managedPaths: [/^(\/path\/node_modules\/)/],
					immutablePaths: [/^\/path\/cache\//],
					hashFunction: "sha256"
				})
			);

		it("should memoize RegExp path classification across snapshots", (done) => {
			const fs = createFs();
			const fsInfo = createRegExpFsInfo(fs);
			fsInfo.createSnapshot(
				Date.now() + 10000,
				files,
				directories,
				missing,
				options,
				(err, snapshot) => {
					if (err) return done(err);
					const s1 = /** @type {Snapshot} */ (snapshot);
					const cache = /** @type {Map<string, 0 | 1 | string>} */ (
						fsInfo._pathClassificationCache
					);
					expect(cache.get("/path/file.txt")).toBe(0);
					expect(cache.get("/path/node_modules/@foo/package1/index.js")).toBe(
						0
					);
					expect(cache.get("/path/cache/package-1234/file.txt")).toBe(1);
					expect(cache.get("/path/node_modules/package/file.txt")).toBe(
						"/path/node_modules/package"
					);
					expect(s1.managedFiles).toContain(
						"/path/node_modules/package/file.txt"
					);
					expect(s1.managedFiles).toContain(
						"/path/cache/package-1234/file.txt"
					);
					fsInfo.createSnapshot(
						Date.now() + 10000,
						files,
						directories,
						missing,
						options,
						(err, snapshot2) => {
							if (err) return done(err);
							const s2 = /** @type {Snapshot} */ (snapshot2);
							// cached classification must capture the same input paths
							const fileSet = new Set(s2.getFileIterable());
							for (const path of files) expect(fileSet).toContain(path);
							const contextSet = new Set(s2.getContextIterable());
							for (const path of directories) {
								expect(contextSet).toContain(path);
							}
							const missingSet = new Set(s2.getMissingIterable());
							for (const path of missing) expect(missingSet).toContain(path);
							fsInfo.clear();
							expect(cache.size).toBe(0);
							done();
						}
					);
				}
			);
		});
	});

	describe("global and sticky path regexps", () => {
		const noopLogger = /** @type {Logger} */ (
			/** @type {Pick<Logger, "error" | LogMethod>} */ ({
				error: () => {},
				warn: () => {},
				info: () => {},
				log: () => {},
				debug: () => {}
			})
		);

		it("should classify a path with a frozen managed regexp", (done) => {
			const fs = createFs();
			const fsInfo = /** @type {TestFsInfo} */ (
				new FileSystemInfo(/** @type {InputFileSystem & IFs} */ (fs), {
					logger: noopLogger,
					managedPaths: [Object.freeze(/^(\/path\/node_modules\/)/)],
					hashFunction: "sha256"
				})
			);
			const path = "/path/node_modules/package/file.txt";
			fsInfo.createSnapshot(
				Date.now() + 10000,
				[path],
				[],
				[],
				{ timestamp: true },
				(err) => {
					if (err) return done(err);
					expect(fsInfo._pathClassificationCache.get(path)).toBe(
						"/path/node_modules/package"
					);
					done();
				}
			);
		});

		/** @type {[string, { managedPaths?: (string | RegExp)[], immutablePaths?: (string | RegExp)[] }][]} */
		const trustedPathOptions = [
			["managed regexp", { managedPaths: [/^(\/path\/node_modules\/)/] }],
			[
				"managed global regexp",
				{ managedPaths: [/^(\/path\/node_modules\/)/g] }
			],
			["managed string", { managedPaths: ["/path/node_modules"] }],
			["immutable regexp", { immutablePaths: [/^\/path\/node_modules\//] }],
			["immutable string", { immutablePaths: ["/path/node_modules"] }]
		];
		for (const [kind, trustedOptions] of trustedPathOptions) {
			for (const context of [
				"/path/node_modules/package/sub/dir",
				"/path/node_modules/package/sub",
				"/path/node_modules/package"
			]) {
				it(`should read an unmanaged directory in ${context} under a ${kind} path by its files`, (done) => {
					const fs = createFs();
					fs.mkdirSync("/path/node_modules/package/sub/dir", {
						recursive: true
					});
					fs.writeFileSync("/path/node_modules/package/sub/dir/a.js", "a");
					fs.writeFileSync("/path/node_modules/package/sub/dir/b.js", "b");
					const createInfo = () =>
						/** @type {TestFsInfo} */ (
							new FileSystemInfo(/** @type {InputFileSystem & IFs} */ (fs), {
								logger: noopLogger,
								unmanagedPaths: ["/path/node_modules/package/sub"],
								...trustedOptions,
								hashFunction: "sha256"
							})
						);
					createInfo().createSnapshot(
						Date.now() + 10000,
						[],
						[context],
						[],
						{ hash: true },
						(err, snapshot) => {
							if (err) return done(err);
							// the package's name and version stay the same
							fs.writeFileSync(
								"/path/node_modules/package/sub/dir/b.js",
								"changed"
							);
							createInfo().checkSnapshotValid(
								/** @type {Snapshot} */ (snapshot),
								(err, valid) => {
									if (err) return done(err);
									expect(valid).toBe(false);
									done();
								}
							);
						}
					);
				});
			}
		}

		for (const flags of ["g", "y"]) {
			it(`should classify every path a regexp with the ${flags} flag matches`, (done) => {
				const fs = createFs();
				const fsInfo = /** @type {TestFsInfo} */ (
					new FileSystemInfo(/** @type {InputFileSystem & IFs} */ (fs), {
						logger: noopLogger,
						unmanagedPaths: [new RegExp("^/path/node_modules/@foo/", flags)],
						managedPaths: [new RegExp("^(/path/node_modules/)", flags)],
						immutablePaths: [new RegExp("^/path/cache/", flags)],
						hashFunction: "sha256"
					})
				);
				const paths = [
					"/path/node_modules/@foo/package1/index.js",
					"/path/node_modules/@foo/package2/index.js",
					"/path/cache/package-1234/file.txt",
					"/path/cache/package-1234/ignored.txt",
					"/path/node_modules/package/file.txt",
					"/path/node_modules/package/ignored.txt"
				];
				fsInfo.createSnapshot(
					Date.now() + 10000,
					paths,
					[],
					[],
					{ timestamp: true },
					(err) => {
						if (err) return done(err);
						const cache = /** @type {Map<string, 0 | 1 | string>} */ (
							fsInfo._pathClassificationCache
						);
						expect(paths.map((path) => cache.get(path))).toEqual([
							0,
							0,
							1,
							1,
							"/path/node_modules/package",
							"/path/node_modules/package"
						]);
						done();
					}
				);
			});
		}
	});

	describe("per-path cache reuse", () => {
		for (const [name, options] of /** @type {[string, SnapshotOptions][]} */ ([
			["timestamp", { timestamp: true }],
			["hash", { hash: true }],
			["tsh", { timestamp: true, hash: true }]
		])) {
			it(`should reuse cached file info in ${name} mode below the sharing threshold`, (done) => {
				const fs = createFs();
				const fsInfo = createFsInfo(fs);
				// 2 files < MIN_COMMON_SNAPSHOT_SIZE, so the second snapshot
				// reads them from the per-path caches instead of a shared child
				const twoFiles = ["/path/file.txt", "/path/nested/deep/file.txt"];
				fsInfo.createSnapshot(
					Date.now() + 10000,
					twoFiles,
					[],
					[],
					options,
					(err) => {
						if (err) return done(err);
						fsInfo.createSnapshot(
							Date.now() + 10000,
							twoFiles,
							[],
							[],
							options,
							(err, snapshot2) => {
								if (err) return done(err);
								const s2 = /** @type {Snapshot} */ (snapshot2);
								expect(new Set(s2.getFileIterable())).toEqual(
									new Set(twoFiles)
								);
								expectSnapshotState(fs, s2, true, done);
							}
						);
					}
				);
			});
		}
	});

	describe("symlinks", () => {
		it("should work with symlinks with errors", (done) => {
			const fs = createFs();

			fs.symlinkSync(
				"/path/folder/context",
				"/path/context/sub/symlink-error",
				"dir"
			);

			const originalReadlink = fs.readlink;

			let i = 0;

			jest.spyOn(fs, "readlink").mockImplementation((path, callback) => {
				if (path === "/path/context/sub/symlink-error" && i < 2) {
					i += 1;
					/** @type {ReadlinkCallback} */ (callback)(new Error("test"));
					return;
				}

				originalReadlink(path, /** @type {ReadlinkCallback} */ (callback));
			});

			createSnapshot(fs, { timestamp: true }, (err, snapshot, snapshot2) => {
				if (err) return done(err);
				expectSnapshotsState(fs, snapshot, snapshot2, true, done);
			});
		});

		it("should work with symlinks with errors #1", (done) => {
			const fs = createFs();

			fs.symlinkSync(
				"/path/folder/context",
				"/path/context/sub/symlink-error",
				"dir"
			);

			jest.spyOn(fs, "readlink").mockImplementation((path, callback) => {
				/** @type {(err: Error) => void} */ (callback)(new Error("test"));
			});

			const fsInfo = createFsInfo(fs);
			fsInfo.createSnapshot(
				Date.now() + 10000,
				files,
				directories,
				missing,
				{ timestamp: true },
				(err, snapshot) => {
					expect(snapshot).toBeNull();
					done();
				}
			);
		});

		// #21084: a cyclic symlink graph (e.g. pnpm peer-variant back-edges) used
		// to re-push already-visited targets forever, overflowing the context
		// queue. The walk must visit each target once and terminate.
		it("should terminate on a cyclic symlink graph", (done) => {
			const fs = createFs();
			fs.mkdirSync("/path/cycle/a", { recursive: true });
			fs.mkdirSync("/path/cycle/b", { recursive: true });
			fs.writeFileSync("/path/cycle/a/file.txt", "Hello A");
			fs.writeFileSync("/path/cycle/b/file.txt", "Hello B");
			// Relative targets, matching pnpm's symlink layout, so they resolve
			// back into the cycle instead of being mangled by `join`.
			fs.symlinkSync("../b", "/path/cycle/a/link", "dir");
			fs.symlinkSync("../a", "/path/cycle/b/link", "dir");

			const fsInfo = createFsInfo(fs);
			fsInfo.getContextHash("/path/cycle/a", (err, hash) => {
				if (err) return done(err);
				expect(typeof hash).toBe("string");
				done();
			});
		});

		// #21636: joining an absolute target onto the link's directory produced a
		// path that does not exist, so the snapshot never went invalid.
		it("should invalidate a snapshot when a file behind an absolute symlink target changes", (done) => {
			const fs = createFs();
			const fsInfo = createFsInfo(fs);
			fsInfo.createSnapshot(
				Date.now() + 10000,
				[],
				["/path/context/sub"],
				[],
				{ hash: true },
				(err, snapshot) => {
					if (err) return done(err);
					fs.writeFileSync("/path/folder/context/file.txt", "Changed");
					expectSnapshotState(fs, snapshot, false, done);
				}
			);
		});

		// #21636: a target read as `null` for both timestamp and hash merged to
		// `{}`, whose missing hash reached `hash.update(undefined)`.
		it("should not crash on a symlink whose target directory is missing", (done) => {
			const fs = createFs();
			fs.symlinkSync("/path/missing", "/path/context/sub/dangling", "dir");
			const fsInfo = createFsInfo(fs);
			fsInfo.getContextTimestamp("/path/missing", (err) => {
				if (err) return done(err);
				fsInfo.getContextHash("/path/missing", (err) => {
					if (err) return done(err);
					fsInfo.getContextTsh("/path/context/sub", (err, tsh) => {
						if (err) return done(err);
						expect(typeof (/** @type {{ hash: string }} */ (tsh).hash)).toBe(
							"string"
						);
						done();
					});
				});
			});
		});

		// #21636: the same `{}` is truthy, so a missing directory was snapshotted
		// as existing and creating it no longer counted as a change.
		it("should invalidate a snapshot when a missing directory is created", (done) => {
			const fs = createFs();
			const fsInfo = createFsInfo(fs);
			fsInfo.getContextTimestamp("/path/missing", (err) => {
				if (err) return done(err);
				fsInfo.getContextHash("/path/missing", (err) => {
					if (err) return done(err);
					fsInfo.createSnapshot(
						Date.now() + 10000,
						[],
						["/path/missing"],
						[],
						{ timestamp: true, hash: true },
						(err, snapshot) => {
							if (err) return done(err);
							fs.mkdirSync("/path/missing", { recursive: true });
							fs.writeFileSync("/path/missing/file.txt", "Hello World");
							expectSnapshotState(fs, snapshot, false, done);
						}
					);
				});
			});
		});
	});

	// `{ hash: null }`, as a missing file was, reads as one that exists, so a
	// file created with an old modification time went unnoticed.
	it("should invalidate a snapshot when a missing file is created", (done) => {
		const fs = createFs();
		createFsInfo(fs).createSnapshot(
			Date.now() + 10000,
			["/path/created.txt"],
			[],
			[],
			{ timestamp: true, hash: true },
			(err, snapshot) => {
				if (err) return done(err);
				expectSnapshotState(fs, snapshot, true, (err) => {
					if (err) return done(err);
					fs.writeFileSync("/path/created.txt", "Hello World");
					expectSnapshotState(fs, snapshot, false, done);
				});
			}
		);
	});

	describe("missing paths", () => {
		/**
		 * Snapshots the paths as missing ones and checks the snapshot, recording the paths `lstat` read.
		 * @param {IFs} fs file system
		 * @param {string[]} missing paths the snapshot expects to be missing
		 * @param {(snapshot: Snapshot, lstatPaths: string[]) => void} callback called with the valid snapshot
		 * @param {(err?: Error | null) => void} done test callback
		 */
		const snapshotMissing = (fs, missing, callback, done) => {
			/** @type {string[]} */
			const lstatPaths = [];
			const originalLstat = fs.lstat.bind(fs);
			jest.spyOn(fs, "lstat").mockImplementation((path, callback) => {
				lstatPaths.push(String(path));
				originalLstat(path, /** @type {LstatCallback} */ (callback));
			});
			createFsInfo(fs).createSnapshot(
				Date.now() + 10000,
				[],
				[],
				missing,
				{ timestamp: true },
				(err, snapshot) => {
					if (err) return done(err);
					expectSnapshotState(fs, snapshot, true, (err) => {
						if (err) return done(err);
						callback(/** @type {Snapshot} */ (snapshot), lstatPaths);
					});
				}
			);
		};

		it("should not lstat a path stat can't follow", (done) => {
			const fs = createFs();
			snapshotMissing(
				fs,
				["/path/missing.js", "/path/file.txt/below.js"],
				(snapshot, lstatPaths) => {
					expect(lstatPaths).toEqual([]);
					fs.writeFileSync("/path/missing.js", "");
					expectSnapshotState(fs, snapshot, false, done);
				},
				done
			);
		});

		it("should read a path that exists as before", (done) => {
			const fs = createFs();
			snapshotMissing(
				fs,
				["/path/file.txt"],
				(snapshot, lstatPaths) => {
					expect(lstatPaths).toContain("/path/file.txt");
					fs.unlinkSync("/path/file.txt");
					expectSnapshotState(fs, snapshot, false, done);
				},
				done
			);
		});

		// a workspace package linked by path, as `resolve.symlinks: false` keeps it
		it("should not lstat a path missing below a linked workspace package", (done) => {
			const fs = createFs();
			fs.mkdirSync("/path/packages/pkg", { recursive: true });
			fs.symlinkSync("/path/packages/pkg", "/path/linked");
			snapshotMissing(
				fs,
				["/path/linked/missing.js"],
				(snapshot, lstatPaths) => {
					expect(lstatPaths).toEqual([]);
					fs.writeFileSync("/path/packages/pkg/missing.js", "");
					expectSnapshotState(fs, snapshot, false, done);
				},
				done
			);
		});

		// a managed package.json without a name is snapshotted path by path
		it("should not lstat a path missing in a package without a name", (done) => {
			const fs = createFs();
			fs.mkdirSync("/path/node_modules/unversioned", { recursive: true });
			fs.writeFileSync("/path/node_modules/unversioned/package.json", "{}");
			snapshotMissing(
				fs,
				["/path/node_modules/unversioned/missing.js"],
				(snapshot, lstatPaths) => {
					expect(lstatPaths).toEqual([]);
					fs.writeFileSync("/path/node_modules/unversioned/missing.js", "");
					expectSnapshotState(fs, snapshot, false, done);
				},
				done
			);
		});

		// as another package's build writes its output while webpack resolves
		it("should record the existence resolving saw when the path appears later", (done) => {
			const fs = createFs();
			const cachedFs = new CachedInputFileSystem(
				/** @type {ConstructorParameters<typeof CachedInputFileSystem>[0]} */ (
					fs
				),
				60000
			);
			cachedFs.stat("/path/packages/built/index.js", (err) => {
				expect(err && err.code).toBe("ENOENT");
				fs.mkdirSync("/path/packages/built", { recursive: true });
				fs.writeFileSync("/path/packages/built/index.js", "");
				createFsInfo(cachedFs).createSnapshot(
					Date.now() + 10000,
					[],
					[],
					["/path/packages/built/index.js"],
					{ timestamp: true },
					(err, snapshot) => {
						if (err) return done(err);
						// the next build must resolve again, as it finds the file
						expectSnapshotState(fs, snapshot, false, done);
					}
				);
			});
		});

		it("should read a path that is a file and a missing path once", (done) => {
			const fs = createFs();
			const cachedFs = new CachedInputFileSystem(
				/** @type {ConstructorParameters<typeof CachedInputFileSystem>[0]} */ (
					fs
				),
				60000
			);
			const file = "/path/packages/built/index.js";
			cachedFs.stat(file, (err) => {
				expect(err && err.code).toBe("ENOENT");
				fs.mkdirSync("/path/packages/built", { recursive: true });
				fs.writeFileSync(file, "");
				createFsInfo(cachedFs).createSnapshot(
					Date.now() + 10000,
					[file],
					[],
					[file],
					{ timestamp: true },
					(err, snapshot) => {
						if (err) return done(err);
						const { fileTimestamps, missingExistence } =
							/** @type {Snapshot} */ (snapshot);
						// one read of the path, so both agree that the file exists
						expect(
							/** @type {NonNullable<Snapshot["fileTimestamps"]>} */ (
								fileTimestamps
							).get(file)
						).toBeTruthy();
						expect(
							/** @type {NonNullable<Snapshot["missingExistence"]>} */ (
								missingExistence
							).get(file)
						).toBe(true);
						expectSnapshotState(fs, snapshot, true, done);
					}
				);
			});
		});

		it("should treat a dangling symlink as missing", (done) => {
			const fs = createFs();
			fs.symlinkSync("/path/nowhere.js", "/path/dangling.js");
			snapshotMissing(
				fs,
				["/path/dangling.js"],
				(snapshot, lstatPaths) => {
					expect(lstatPaths).toEqual([]);
					fs.writeFileSync("/path/nowhere.js", "");
					expectSnapshotState(fs, snapshot, false, done);
				},
				done
			);
		});
	});

	describe("paths below a file", () => {
		const below = "/path/file.txt/below";

		/** @type {[string, SnapshotOptions][]} */
		const modes = [
			["timestamp", { timestamp: true }],
			["hash", { hash: true }],
			["timestamp and hash", { timestamp: true, hash: true }]
		];
		/** @type {[string, [string[], string[], string[]]][]} */
		const kinds = [
			["file", [[below], [], []]],
			["directory", [[], [below], []]],
			["missing", [[], [], [below]]]
		];
		for (const [mode, options] of modes) {
			for (const [kind, [files, directories, missing]] of kinds) {
				it(`should track one as a ${kind} dependency in ${mode} mode`, (done) => {
					const fs = createFs();
					createFsInfo(fs).createSnapshot(
						Date.now() + 10000,
						files,
						directories,
						missing,
						options,
						(err, snapshot) => {
							if (err) return done(err);
							expectSnapshotState(fs, snapshot, true, (err) => {
								if (err) return done(err);
								fs.unlinkSync("/path/file.txt");
								fs.mkdirSync(below, { recursive: true });
								fs.writeFileSync(`${below}/file.txt`, "Hello World");
								expectSnapshotState(fs, snapshot, false, done);
							});
						}
					);
				});
			}

			// Its content would go untracked were it taken for a missing directory.
			it(`should not snapshot a file as a directory in ${mode} mode`, (done) => {
				const fs = createFs();
				const fsInfo = createFsInfo(fs);
				fsInfo.logger = /** @type {Logger} */ (
					/** @type {Partial<Logger>} */ ({ error: () => {}, debug: () => {} })
				);
				fsInfo.createSnapshot(
					Date.now() + 10000,
					[],
					["/path/file.txt"],
					[],
					options,
					(err, snapshot) => {
						if (err) return done(err);
						expect(snapshot).toBeNull();
						done();
					}
				);
			});
		}
	});

	describe("unsupported directory entries", () => {
		// #21482: entries that are neither file, dir nor symlink (FIFO, socket)
		// reduce to `null`; the hash reduce must skip them like the tsh reduce.
		const createFsWithSpecialFile = () => {
			const fs = createFs();
			fs.mkdirSync("/path/special");
			fs.writeFileSync("/path/special/file.txt", "Hello World");
			fs.writeFileSync("/path/special/socket", "");
			const originalLstat = fs.lstat.bind(fs);
			jest.spyOn(fs, "lstat").mockImplementation((path, callback) => {
				originalLstat(path, (err, stats) => {
					if (!err && stats && path === "/path/special/socket") {
						stats.isFile = () => false;
						stats.isDirectory = () => false;
					}
					/** @type {LstatCallback} */ (callback)(err, stats);
				});
			});
			return fs;
		};

		it("should hash a context containing an unsupported entry", (done) => {
			const fs = createFsWithSpecialFile();
			createFsInfo(fs).getContextHash("/path/special", (err, hash) => {
				if (err) return done(err);
				expect(typeof hash).toBe("string");
				// must equal the tsh reduce's hash, which skips the null entry
				createFsInfo(fs).getContextTsh("/path/special", (err2, tsh) => {
					if (err2) return done(err2);
					expect(/** @type {NonNullable<typeof tsh>} */ (tsh).hash).toBe(hash);
					done();
				});
			});
		});
	});

	// Reproduces the type-lie in #16886: the timestamp setters accept watchpack-style
	// existence-only `{}` values, but cached entries used to be compared against
	// snapshots holding a `timestamp`. A lookup now treats those as a miss.
	describe("existence-only watchpack entries", () => {
		const buildFsInfoWithSnapshot = (
			/** @type {(err?: Error | null, fs?: IFs, snapshot?: Snapshot | null) => void} */ callback
		) => {
			const fs = createFs();
			const fsInfo = createFsInfo(fs);
			fsInfo.createSnapshot(
				Date.now() + 10000,
				files,
				directories,
				missing,
				{ timestamp: true },
				(err, snapshot) => {
					if (err) return callback(err);
					callback(null, fs, snapshot);
				}
			);
		};

		const onlyNonIgnored = (/** @type {string[]} */ paths) =>
			paths.filter((/** @type {string} */ p) => !ignored.includes(p));

		it("keeps the snapshot valid when watchpack reports `{}` for context dirs", (done) => {
			buildFsInfoWithSnapshot((err, fs, snapshot) => {
				if (err) return done(err);
				const fsInfo = createFsInfo(/** @type {IFs} */ (fs));
				const map = new Map(directories.map((d) => [d, {}]));
				fsInfo.addContextTimestamps(map, true);
				fsInfo.checkSnapshotValid(
					/** @type {Snapshot} */ (snapshot),
					(err, valid) => {
						if (err) return done(err);
						expect(valid).toBe(true);
						done();
					}
				);
			});
		});

		it("keeps the snapshot valid when watchpack reports `{}` for files", (done) => {
			buildFsInfoWithSnapshot((err, fs, snapshot) => {
				if (err) return done(err);
				const fsInfo = createFsInfo(/** @type {IFs} */ (fs));
				const map = new Map(onlyNonIgnored(files).map((f) => [f, {}]));
				fsInfo.addFileTimestamps(map, true);
				fsInfo.checkSnapshotValid(
					/** @type {Snapshot} */ (snapshot),
					(err, valid) => {
						if (err) return done(err);
						expect(valid).toBe(true);
						done();
					}
				);
			});
		});

		it("keeps the snapshot valid when watchpack reports `{ safeTime }` (no timestampHash) for an existing context dir", (done) => {
			buildFsInfoWithSnapshot((err, fs, snapshot) => {
				if (err) return done(err);
				const fsInfo = createFsInfo(/** @type {IFs} */ (fs));
				// Only target existing directories — for missing ones the cache
				// would claim the dir exists while the snapshot says it doesn't.
				fsInfo.addContextTimestamps(
					new Map([["/path/context+files", { safeTime: 1 }]]),
					true
				);
				fsInfo.checkSnapshotValid(
					/** @type {Snapshot} */ (snapshot),
					(err, valid) => {
						if (err) return done(err);
						expect(valid).toBe(true);
						done();
					}
				);
			});
		});

		it("invalidates the snapshot when watchpack `safeTime` is newer than snapshot start", (done) => {
			const fs = createFs();
			const fsInfo = createFsInfo(fs);
			const startTime = Date.now() - 1000;
			fsInfo.createSnapshot(
				startTime,
				files,
				directories,
				missing,
				{ timestamp: true },
				(err, snapshot) => {
					if (err) return done(err);
					const fsInfo2 = createFsInfo(fs);
					fsInfo2.addContextTimestamps(
						new Map([["/path/context+files", { safeTime: startTime + 5000 }]]),
						true
					);
					fsInfo2.checkSnapshotValid(
						/** @type {Snapshot} */ (snapshot),
						(err, valid) => {
							if (err) return done(err);
							expect(valid).toBe(false);
							done();
						}
					);
				}
			);
		});

		it("getContextTimestamp falls back to disk read when cache is `{}`", (done) => {
			const fs = createFs();
			const fsInfo = createFsInfo(fs);
			const dir = "/path/context+files";
			fsInfo.addContextTimestamps(new Map([[dir, {}]]), true);
			fsInfo.getContextTimestamp(dir, (err, entry) => {
				if (err) return done(err);
				expect(entry).toBeTruthy();
				expect(entry).not.toBe("ignore");
				expect(entry).toHaveProperty("timestampHash");
				done();
			});
		});

		it("getFileTimestamp falls back to disk read when cache is `{}`", (done) => {
			const fs = createFs();
			const fsInfo = createFsInfo(fs);
			const file = "/path/file.txt";
			fsInfo.addFileTimestamps(new Map([[file, {}]]), true);
			fsInfo.getFileTimestamp(file, (err, entry) => {
				if (err) return done(err);
				expect(entry).toBeTruthy();
				expect(entry).not.toBe("ignore");
				expect(entry).toHaveProperty("timestamp");
				done();
			});
		});

		it("keeps the snapshot valid when watchpack reports `{}` for a missing dependency that is still missing", (done) => {
			const fs = createFs();
			const fsInfo = createFsInfo(fs);
			fsInfo.createSnapshot(
				Date.now() + 10000,
				files,
				directories,
				missing,
				{ timestamp: true },
				(err, snapshot) => {
					if (err) return done(err);
					const fsInfo2 = createFsInfo(fs);
					// Pretend watchpack reports an existence-only entry for a
					// missing dep. The fix must treat this as "no info" and
					// re-stat the file, observing that it still doesn't exist.
					fsInfo2.addFileTimestamps(
						new Map([["/path/package.json", {}]]),
						true
					);
					fsInfo2.checkSnapshotValid(
						/** @type {Snapshot} */ (snapshot),
						(err, valid) => {
							if (err) return done(err);
							expect(valid).toBe(true);
							done();
						}
					);
				}
			);
		});

		it("invalidates the snapshot when a previously-missing dep now exists", (done) => {
			const fs = createFs();
			const fsInfo = createFsInfo(fs);
			fsInfo.createSnapshot(
				Date.now() + 10000,
				files,
				directories,
				missing,
				{ timestamp: true },
				(err, snapshot) => {
					if (err) return done(err);
					// Create the missing file and re-check.
					fs.writeFileSync("/path/package.json", "{}");
					const fsInfo2 = createFsInfo(fs);
					fsInfo2.checkSnapshotValid(
						/** @type {Snapshot} */ (snapshot),
						(err, valid) => {
							if (err) return done(err);
							expect(valid).toBe(false);
							done();
						}
					);
				}
			);
		});

		it("getContextTimestamp returns `ignore` for an ignored context dir", (done) => {
			const fs = createFs();
			const fsInfo = createFsInfo(fs);
			const dir = "/path/context+files";
			fsInfo.addContextTimestamps(new Map([[dir, "ignore"]]), true);
			fsInfo.getContextTimestamp(dir, (err, entry) => {
				if (err) return done(err);
				expect(entry).toBe("ignore");
				done();
			});
		});

		it("snapshot creation re-reads disk when cache for a context dir lacks `timestampHash`", (done) => {
			const fs = createFs();
			const fsInfo = createFsInfo(fs);
			// Pre-populate the cache with a watchpack-style `{ safeTime }` entry carrying no
			// `timestampHash`. Without re-reading disk during snapshot creation the snapshot
			// is stored without one and can miss directory-change detection later.
			fsInfo.addContextTimestamps(
				new Map([["/path/context+files", { safeTime: 1 }]]),
				true
			);
			fsInfo.createSnapshot(
				Date.now() + 10000,
				files,
				directories,
				missing,
				{ timestamp: true },
				(err, snapshot) => {
					if (err) return done(err);
					const stored = /** @type {ContextTimestamps} */ (
						/** @type {Snapshot} */ (snapshot).contextTimestamps
					).get("/path/context+files");
					expect(stored).toBeTruthy();
					expect(stored).toHaveProperty("timestampHash");
					done();
				}
			);
		});

		// #21378: `_resolveContextTimestamp` walks symlink targets, and watchpack rebuild
		// entries carry `{ safeTime, timestamp }` but never `timestampHash`, so returning
		// one for a symlink target crashes the hash walk.
		it("checkSnapshotValid resolves context dirs with symlinks when watchpack reports `{ safeTime, timestamp }` for the symlink target (#21378)", (done) => {
			const fs = createFsFromVolume(new Volume());
			const ctxDir = "/root/ctx";
			const realDir = "/root/real";
			const realSubDir = "/root/real/sub";
			fs.mkdirSync(`${ctxDir}/sub`, { recursive: true });
			fs.mkdirSync(realSubDir, { recursive: true });
			fs.writeFileSync(`${realSubDir}/a.txt`, "hello");
			fs.writeFileSync(`${ctxDir}/index.txt`, "x");
			fs.symlinkSync("../real", `${ctxDir}/link`, "dir");
			const contextDirs = [ctxDir, realDir, realSubDir];
			const fsInfo = createFsInfo(fs);
			fsInfo.createSnapshot(
				Date.now() + 10000,
				[],
				contextDirs,
				[],
				{ timestamp: true },
				(err, snapshot) => {
					if (err) return done(err);
					const ctxSnap =
						/** @type {NonNullable<ReturnType<ContextTimestamps["get"]>>} */ (
							/** @type {ContextTimestamps} */ (
								/** @type {Snapshot} */ (snapshot).contextTimestamps
							).get(ctxDir)
						);
					const fsInfo2 = createFsInfo(fs);
					// Rebuild: watchpack supplies `{ safeTime, timestamp }` for
					// context dirs but never `timestampHash`.
					fsInfo2.addContextTimestamps(
						new Map([
							[ctxDir, { safeTime: ctxSnap.safeTime }],
							[
								realDir,
								{ safeTime: ctxSnap.safeTime, timestamp: ctxSnap.safeTime }
							],
							[
								realSubDir,
								{ safeTime: ctxSnap.safeTime, timestamp: ctxSnap.safeTime }
							]
						]),
						true
					);
					fsInfo2.checkSnapshotValid(
						/** @type {Snapshot} */ (snapshot),
						(err, valid) => {
							if (err) return done(err);
							expect(valid).toBe(true);
							done();
						}
					);
				}
			);
		});
	});

	// A context directory tracked when the snapshot was created can become ignored
	// later. The `cache === "ignore"` branches must then both skip it while creating a
	// snapshot and keep an existing snapshot valid when its contents changed.
	describe("ignored context entries", () => {
		const ignoredDir = "/path/context+files";
		// Only this captured directory hashes the file below, so changing it
		// isolates the context check from the per-file checks.
		const changedFile = "/path/context+files/sub/file3.txt";

		for (const [name, options] of /** @type {[string, SnapshotOptions][]} */ ([
			["timestamp", { timestamp: true }],
			["tsh", { timestamp: true, hash: true }]
		])) {
			it(`keeps the snapshot valid when a tracked context dir becomes ignored (${name})`, (done) => {
				const fs = createFs();
				const fsInfo = createFsInfo(fs);
				fsInfo.createSnapshot(
					Date.now() + 10000,
					files,
					directories,
					missing,
					options,
					(err, snapshot) => {
						if (err) return done(err);
						updateFile(fs, changedFile);
						// Sanity: without ignoring, the change invalidates the snapshot.
						const control = createFsInfo(fs);
						control.checkSnapshotValid(
							/** @type {Snapshot} */ (snapshot),
							(err, valid) => {
								if (err) return done(err);
								expect(valid).toBe(false);
								// Mark the directory ignored: the snapshot stays valid.
								const fsInfo2 = createFsInfo(fs);
								fsInfo2.addContextTimestamps(
									new Map([[ignoredDir, "ignore"]]),
									true
								);
								fsInfo2.checkSnapshotValid(
									/** @type {Snapshot} */ (snapshot),
									(err, valid) => {
										if (err) return done(err);
										expect(valid).toBe(true);
										done();
									}
								);
							}
						);
					}
				);
			});
		}

		it("omits ignored context dirs from a fresh snapshot", (done) => {
			const fs = createFs();
			const fsInfo = createFsInfo(fs);
			fsInfo.addContextTimestamps(new Map([[ignoredDir, "ignore"]]), true);
			fsInfo.createSnapshot(
				Date.now() + 10000,
				files,
				directories,
				missing,
				{ timestamp: true },
				(err, snapshot) => {
					if (err) return done(err);
					const ts = /** @type {Snapshot} */ (snapshot).contextTimestamps;
					expect(ts === undefined || !ts.has(ignoredDir)).toBe(true);
					done();
				}
			);
		});
	});

	describe("cache maintenance", () => {
		/**
		 * @typedef {TestFsInfo} FsInfoExt
		 * @param {(err: Error | null | undefined, fsInfo?: FsInfoExt) => void} callback result callback
		 */
		const buildWithStats = (
			/** @type {(err: Error | null | undefined, fsInfo?: FsInfoExt) => void} */ callback
		) => {
			const fs = createFs();
			const fsInfo = createFsInfo(fs);
			// Two overlapping snapshots populate the optimization statistics so
			// `logStatistics` exercises its `logWhenMessage` branches.
			fsInfo.createSnapshot(
				Date.now() + 10000,
				files,
				directories,
				missing,
				{ timestamp: true, hash: true },
				(err) => {
					if (err) return callback(err);
					fsInfo.createSnapshot(
						Date.now() + 10000,
						files,
						directories,
						missing,
						{ timestamp: true, hash: true },
						(err) => {
							if (err) return callback(err);
							callback(null, fsInfo);
						}
					);
				}
			);
		};

		it("logStatistics() logs cache and optimization stats", (done) => {
			buildWithStats((err, fsInfo_) => {
				if (err) return done(err);
				const fsInfo = /** @type {FsInfoExt} */ (fsInfo_);
				expect(() => fsInfo.logStatistics()).not.toThrow();
				expect(
					/** @type {string[]} */ (fsInfo.log).some((/** @type {string} */ m) =>
						/new snapshots created/.test(m)
					)
				).toBe(true);
				done();
			});
		});

		it("clear() empties caches and resets stats", (done) => {
			buildWithStats((err, fsInfo_) => {
				if (err) return done(err);
				const fsInfo = /** @type {FsInfoExt} */ (fsInfo_);
				expect(fsInfo._fileTimestamps.size).toBeGreaterThan(0);
				expect(fsInfo._statCreatedSnapshots).toBeGreaterThan(0);
				fsInfo.clear();
				expect(fsInfo._fileTimestamps.size).toBe(0);
				expect(fsInfo._contextTimestamps.size).toBe(0);
				expect(fsInfo._managedItems.size).toBe(0);
				expect(fsInfo._statCreatedSnapshots).toBe(0);
				// stats are empty now, so logStatistics still must not throw
				expect(() => fsInfo.logStatistics()).not.toThrow();
				done();
			});
		});

		it("getDeprecatedFileTimestamps reflects the cache and is memoized", (done) => {
			const fs = createFs();
			const fsInfo = createFsInfo(fs);
			fsInfo.addFileTimestamps(
				new Map([
					["/path/skip.txt", null],
					["/path/ignored.txt", "ignore"]
				])
			);
			fsInfo.getFileTimestamp("/path/file.txt", (err) => {
				if (err) return done(err);
				const map = fsInfo.getDeprecatedFileTimestamps();
				expect(typeof map.get("/path/file.txt")).toBe("number");
				expect(map.get("/path/ignored.txt")).toBeNull();
				expect(map.has("/path/skip.txt")).toBe(false);
				// memoized: same identity on the second call
				expect(fsInfo.getDeprecatedFileTimestamps()).toBe(map);
				done();
			});
		});

		it("getDeprecatedContextTimestamps reflects the cache and is memoized", (done) => {
			const fs = createFs();
			const fsInfo = createFsInfo(fs);
			fsInfo.getContextTimestamp("/path/context", (err) => {
				if (err) return done(err);
				const map = fsInfo.getDeprecatedContextTimestamps();
				expect(map.has("/path/context")).toBe(true);
				expect(fsInfo.getDeprecatedContextTimestamps()).toBe(map);
				done();
			});
		});
	});

	describe("mergeSnapshots", () => {
		it("merges two cached snapshots into a valid cached snapshot", (done) => {
			const fs = createFs();
			const fsInfo = createFsInfo(fs);
			const options = { timestamp: true, hash: true };
			fsInfo.createSnapshot(
				Date.now() + 10000,
				files,
				directories,
				missing,
				options,
				(err, s1) => {
					if (err) return done(err);
					fsInfo.createSnapshot(
						Date.now() + 20000,
						files,
						directories,
						missing,
						options,
						(err, s2) => {
							if (err) return done(err);
							const merged = fsInfo.mergeSnapshots(
								/** @type {Snapshot} */ (s1),
								/** @type {Snapshot} */ (s2)
							);
							expect(merged.startTime).toBe(
								Math.min(
									/** @type {number} */ (
										/** @type {Snapshot} */ (s1).startTime
									),
									/** @type {number} */ (/** @type {Snapshot} */ (s2).startTime)
								)
							);
							// both inputs are cached as valid → so is the merge
							expect(fsInfo._snapshotCache.get(merged)).toBe(true);
							fsInfo.checkSnapshotValid(merged, (err, valid) => {
								if (err) return done(err);
								expect(valid).toBe(true);
								done();
							});
						}
					);
				}
			);
		});

		it("resolves the start time when only one snapshot has one", (done) => {
			const fs = createFs();
			const fsInfo = createFsInfo(fs);
			fsInfo.createSnapshot(
				undefined,
				files,
				[],
				[],
				{ timestamp: true },
				(err, noStart) => {
					if (err) return done(err);
					fsInfo.createSnapshot(
						Date.now() + 10000,
						[],
						directories,
						[],
						{ timestamp: true },
						(err, withStart) => {
							if (err) return done(err);
							expect(/** @type {Snapshot} */ (noStart).hasStartTime()).toBe(
								false
							);
							expect(
								fsInfo.mergeSnapshots(
									/** @type {Snapshot} */ (noStart),
									/** @type {Snapshot} */ (withStart)
								).startTime
							).toBe(/** @type {Snapshot} */ (withStart).startTime);
							expect(
								fsInfo.mergeSnapshots(
									/** @type {Snapshot} */ (withStart),
									/** @type {Snapshot} */ (noStart)
								).startTime
							).toBe(/** @type {Snapshot} */ (withStart).startTime);
							expect(
								fsInfo
									.mergeSnapshots(
										/** @type {Snapshot} */ (noStart),
										/** @type {Snapshot} */ (noStart)
									)
									.hasStartTime()
							).toBe(false);
							done();
						}
					);
				}
			);
		});
	});

	it("reads only the files of a managed item without a package.json, not of one whose name it starts", (done) => {
		const fs = createFsFromVolume(new Volume());
		fs.mkdirSync("/path/node_modules/foo", { recursive: true });
		fs.mkdirSync("/path/node_modules/foo-bar", { recursive: true });
		fs.writeFileSync("/path/node_modules/foo/index.js", "foo");
		fs.writeFileSync("/path/node_modules/foo-bar/index.js", "foo-bar");
		fs.writeFileSync(
			"/path/node_modules/foo-bar/package.json",
			JSON.stringify({ name: "foo-bar", version: "1.0.0" })
		);
		createFsInfo(fs).createSnapshot(
			Date.now() + 10000,
			[
				"/path/node_modules/foo/index.js",
				"/path/node_modules/foo-bar/index.js"
			],
			[],
			[],
			{ timestamp: true },
			(err, snapshot) => {
				if (err) return done(err);
				try {
					const { fileTimestamps, managedItemInfo } = /** @type {Snapshot} */ (
						snapshot
					);
					expect([
						.../** @type {NonNullable<Snapshot["fileTimestamps"]>} */ (
							fileTimestamps
						).keys()
					]).toEqual(["/path/node_modules/foo/index.js"]);
					expect(managedItemInfo).toEqual(
						new Map([["/path/node_modules/foo-bar", "foo-bar@1.0.0"]])
					);
				} catch (assertionError) {
					return done(assertionError);
				}
				done();
			}
		);
	});

	describe("snapshot optimization", () => {
		it("reuses a whole shared snapshot and splits it on partial overlap", (done) => {
			const fs = createFs();
			const fsInfo = createFsInfo(fs);
			// Fixed start time so the shared-snapshot start-time guard always passes.
			const startTime = Date.now() + 10000;
			const make = (
				/** @type {string[]} */ fileList,
				/** @type {(err?: Error | null, snapshot?: Snapshot | null) => void} */ cb
			) =>
				fsInfo.createSnapshot(
					startTime,
					fileList,
					[],
					[],
					{ timestamp: true },
					cb
				);
			// 1st + 2nd identical snapshots create a shared common snapshot.
			make(files, (/** @type {Error | null | undefined} */ err) => {
				if (err) return done(err);
				make(files, (/** @type {Error | null | undefined} */ err) => {
					if (err) return done(err);
					// 3rd identical snapshot reuses the shared snapshot as a whole.
					make(files, (/** @type {Error | null | undefined} */ err) => {
						if (err) return done(err);
						const opt = fsInfo._fileTimestampsOptimization;
						expect(opt._statReusedSharedSnapshots).toBeGreaterThan(0);
						// 4th snapshot shares only part → the shared snapshot is split.
						make(files.slice(0, -2), (err, snapshot) => {
							if (err) return done(err);
							expect(opt._statSharedSnapshots).toBeGreaterThan(0);
							expectSnapshotState(fs, snapshot, true, done);
						});
					});
				});
			});
		});
	});

	describe("resolveBuildDependencies", () => {
		const createProjectFs = () => {
			const fs = createFsFromVolume(new Volume());
			fs.mkdirSync("/proj/node_modules/dep", { recursive: true });
			fs.writeFileSync(
				"/proj/package.json",
				JSON.stringify({
					name: "proj",
					version: "1.0.0",
					dependencies: { dep: "1.0.0" },
					optionalDependencies: { "missing-dep": "1.0.0" }
				})
			);
			fs.mkdirSync("/proj/empty-dir", { recursive: true });
			fs.writeFileSync(
				"/proj/entry.js",
				'import "./lib.mjs";\nimport "dep";\nimport("./dyn.mjs");\n'
			);
			fs.writeFileSync("/proj/lib.mjs", "export const a = 1;\n");
			fs.writeFileSync("/proj/dyn.mjs", "export const b = 2;\n");
			fs.writeFileSync(
				"/proj/node_modules/dep/package.json",
				JSON.stringify({ name: "dep", version: "1.0.0", main: "index.js" })
			);
			fs.writeFileSync(
				"/proj/node_modules/dep/index.js",
				"module.exports = 1;"
			);
			return fs;
		};

		const createProjectFsInfo = (/** @type {IFs} */ fs) => {
			const logger = createThrowingLogger();
			for (const method of logMethods) {
				logger[method] = () => {};
			}
			return new FileSystemInfo(/** @type {InputFileSystem & IFs} */ (fs), {
				logger,
				hashFunction: "sha256"
			});
		};

		it("scans TypeScript files missing from the require cache as ES modules", (done) => {
			const fs = createProjectFs();
			fs.writeFileSync(
				"/proj/config.mts",
				'import type { T } from "./types";\nimport { a } from "./lib.ts";\n'
			);
			// no types, then a parse error: both scanned as they are
			fs.writeFileSync(
				"/proj/lib.ts",
				'import "./enum.ts";\nexport const a = 1;\n'
			);
			fs.writeFileSync("/proj/enum.ts", 'import "./after.ts";\nenum E { A }\n');
			fs.writeFileSync("/proj/after.ts", "export {};\n");
			const fsInfo = createProjectFsInfo(fs);
			fsInfo.resolveBuildDependencies(
				"/proj",
				["/proj/config.mts"],
				undefined,
				(err, result_) => {
					if (err) return done(err);
					const result =
						/** @type {import("../../lib/fs/FileSystemInfo").ResolveBuildDependenciesResult} */ (
							result_
						);
					try {
						expect(result.files).toContain("/proj/config.mts");
						expect(result.files).toContain("/proj/lib.ts");
						expect(result.files).toContain("/proj/enum.ts");
						expect(result.files).toContain("/proj/after.ts");
					} catch (error) {
						return done(error);
					}
					done();
				}
			);
		});

		it("scans a required .mts file as an ES module", (done) => {
			// `require()` of an ES module caches it with no children
			const project = nodeFs.mkdtempSync(path.join(os.tmpdir(), "webpack-"));
			const required = path.join(project, "required.mts");
			nodeFs.writeFileSync(required, "module.exports = {};\n");
			require(required);
			nodeFs.unlinkSync(required);
			nodeFs.rmdirSync(project);
			const fs = createFsFromVolume(new Volume());
			fs.mkdirSync(project, { recursive: true });
			fs.writeFileSync(required, 'import { a } from "./lib.ts";\n');
			fs.writeFileSync(path.join(project, "lib.ts"), "export const a = 1;\n");
			const fsInfo = createProjectFsInfo(fs);
			fsInfo.resolveBuildDependencies(
				project,
				[required],
				undefined,
				(err, result_) => {
					if (err) return done(err);
					try {
						expect(
							/** @type {import("../../lib/fs/FileSystemInfo").ResolveBuildDependenciesResult} */ (
								result_
							).files
						).toContain(path.join(project, "lib.ts"));
					} catch (error) {
						return done(error);
					}
					done();
				}
			);
		});

		it("scans a required ES module .ts file as an ES module", async () => {
			const project = nodeFs.mkdtempSync(path.join(os.tmpdir(), "webpack-"));
			const esm = path.join(project, "esm.mjs");
			const required = path.join(project, "required.ts");
			nodeFs.writeFileSync(esm, "export const a = 1;\n");
			// `require()` of an ES module caches its namespace as the exports
			Reflect.set(globalThis, "namespace", await import(esm));
			nodeFs.writeFileSync(
				required,
				"module.exports = globalThis.namespace;\n"
			);
			require(required);
			nodeFs.unlinkSync(esm);
			nodeFs.unlinkSync(required);
			nodeFs.rmdirSync(project);
			const fs = createFsFromVolume(new Volume());
			fs.mkdirSync(project, { recursive: true });
			fs.writeFileSync(required, 'import { a } from "./lib.ts";\n');
			fs.writeFileSync(path.join(project, "lib.ts"), "export const a = 1;\n");
			const fsInfo = createProjectFsInfo(fs);
			/** @type {ResolveBuildDependenciesResult} */
			const result = await new Promise((resolve, reject) => {
				fsInfo.resolveBuildDependencies(
					project,
					[required],
					undefined,
					(err, result) =>
						err
							? reject(err)
							: // without an error the resolve hands its result
								resolve(/** @type {ResolveBuildDependenciesResult} */ (result))
				);
			});
			expect(result.files).toContain(path.join(project, "lib.ts"));
		});

		it("walks the children of a CommonJS module exporting a namespace", async () => {
			const project = nodeFs.mkdtempSync(path.join(os.tmpdir(), "webpack-"));
			const esm = path.join(project, "esm.mjs");
			const bridge = path.join(project, "bridge.cjs");
			const child = path.join(project, "child.cjs");
			nodeFs.writeFileSync(esm, "export const a = 1;\n");
			Reflect.set(globalThis, "namespace", await import(esm));
			nodeFs.writeFileSync(child, "module.exports = 1;\n");
			nodeFs.writeFileSync(
				bridge,
				'require("./child.cjs");\nmodule.exports = globalThis.namespace;\n'
			);
			require(bridge);
			for (const file of [esm, bridge, child]) nodeFs.unlinkSync(file);
			nodeFs.rmdirSync(project);
			const fs = createFsFromVolume(new Volume());
			fs.mkdirSync(project, { recursive: true });
			fs.writeFileSync(bridge, 'require("./child.cjs");\n');
			fs.writeFileSync(child, "module.exports = 1;\n");
			const fsInfo = createProjectFsInfo(fs);
			/** @type {ResolveBuildDependenciesResult} */
			const result = await new Promise((resolve, reject) => {
				fsInfo.resolveBuildDependencies(
					project,
					[bridge],
					undefined,
					(err, result) =>
						err
							? reject(err)
							: // without an error the resolve hands its result
								resolve(/** @type {ResolveBuildDependenciesResult} */ (result))
				);
			});
			expect(result.files).toContain(child);
		});

		it("reports a scan that throws through the callback", (done) => {
			const fs = createProjectFs();
			// nested template literal types recurse once per level
			fs.writeFileSync("/proj/deep.mts", `type T = ${"`${".repeat(100000)}`);
			const fsInfo = createProjectFsInfo(fs);
			fsInfo.resolveBuildDependencies(
				"/proj",
				["/proj/deep.mts"],
				undefined,
				(err) => {
					try {
						expect(err).toBeInstanceOf(RangeError);
					} catch (error) {
						return done(error);
					}
					done();
				}
			);
		});

		// what Node.js's type stripping loads of each fixture, every file it names written
		for (const [name, loaded] of /** @type {[string, string[]][]} */ ([
			["build-dependency-type-only-imports", ["type-default", "inline-type"]],
			["build-dependency-optional-methods", ["v1", "v2", "v3"]],
			[
				"build-dependency-expression-edges",
				Array.from({ length: 14 }, (_, index) => `v${index + 1}`)
			],
			[
				"build-dependency-import-types",
				[
					"v1",
					"v2",
					"v3",
					"v4",
					"v5",
					"v6",
					"v7",
					"v8",
					"v9",
					"v10",
					"v11",
					"v12",
					"v13",
					"v14",
					"v15",
					"v16",
					"v17"
				]
			]
		])) {
			it(`tracks what Node.js loads of ${name}`, (done) => {
				const fs = createProjectFs();
				const source = fixture("typescript", name);
				/** @type {string[]} */
				const named = [];
				for (const [, file] of source.matchAll(/"\.\/([\w-]+)\.ts"/g)) {
					named.push(file);
					fs.writeFileSync(`/proj/${file}.ts`, "export {};\n");
				}
				fs.writeFileSync("/proj/entry.mts", source);
				const fsInfo = createProjectFsInfo(fs);
				fsInfo.resolveBuildDependencies(
					"/proj",
					["/proj/entry.mts"],
					undefined,
					(err, result_) => {
						if (err) return done(err);
						const { files } =
							/** @type {import("../../lib/fs/FileSystemInfo").ResolveBuildDependenciesResult} */ (
								result_
							);
						try {
							expect(
								named.filter((file) => files.has(`/proj/${file}.ts`))
							).toEqual(loaded);
						} catch (error) {
							return done(error);
						}
						done();
					}
				);
			});
		}

		it("collects files, directories and resolve results across cjs/esm", (done) => {
			const fs = createProjectFs();
			const fsInfo = createProjectFsInfo(fs);
			fsInfo.resolveBuildDependencies(
				"/proj",
				["/proj/entry.js", "/proj/", "/proj/empty-dir/"],
				undefined,
				(err, result_) => {
					if (err) return done(err);
					const result =
						/** @type {import("../../lib/fs/FileSystemInfo").ResolveBuildDependenciesResult} */ (
							result_
						);
					expect(result.files).toContain("/proj/entry.js");
					expect(result.files).toContain("/proj/lib.mjs");
					expect(result.files).toContain("/proj/node_modules/dep/index.js");
					// the package.json of the dir without one is recorded as missing
					expect(result.resolveDependencies.missing).toContain(
						"/proj/empty-dir/package.json"
					);
					expect(result.resolveResults.size).toBeGreaterThan(0);
					// the optional dependency that fails to resolve is recorded as `false`
					expect([...result.resolveResults.values()]).toContain(false);
					// the resolved set still validates unchanged
					fsInfo.checkResolveResultsValid(
						result.resolveResults,
						(err, valid) => {
							if (err) return done(err);
							expect(valid).toBe(true);
							done();
						}
					);
				}
			);
		});

		it("checkResolveResultsValid reports invalid when an expected-missing dep appears", (done) => {
			const fs = createProjectFs();
			const fsInfo = createProjectFsInfo(fs);
			fsInfo.resolveBuildDependencies(
				"/proj",
				["/proj/"],
				undefined,
				(err, result_) => {
					if (err) return done(err);
					const result =
						/** @type {import("../../lib/fs/FileSystemInfo").ResolveBuildDependenciesResult} */ (
							result_
						);
					// Create the previously-missing optional dependency.
					fs.mkdirSync("/proj/node_modules/missing-dep", { recursive: true });
					fs.writeFileSync(
						"/proj/node_modules/missing-dep/package.json",
						JSON.stringify({ name: "missing-dep", version: "1.0.0" })
					);
					const fsInfo2 = createProjectFsInfo(fs);
					fsInfo2.checkResolveResultsValid(
						result.resolveResults,
						(err, valid) => {
							if (err) return done(err);
							expect(valid).toBe(false);
							done();
						}
					);
				}
			);
		});

		it("checkResolveResultsValid errors on an unexpected key type", (done) => {
			const fs = createProjectFs();
			const fsInfo = createProjectFsInfo(fs);
			fsInfo.checkResolveResultsValid(
				new Map([["x\n/proj\n./entry", "/proj/entry.js"]]),
				(err) => {
					expect(err).toBeInstanceOf(Error);
					done();
				}
			);
		});

		it("skips Node.js built-ins and tracks a dynamic import that doesn't resolve", (done) => {
			const fs = createFsFromVolume(new Volume());
			fs.mkdirSync("/proj", { recursive: true });
			fs.writeFileSync(
				"/proj/entry.mjs",
				[
					'import fs from "node:fs";',
					'import path from "path";',
					'import("./lib.mjs");',
					'import "./lib.mjs";',
					'import("./optional.mjs");'
				].join("\n")
			);
			fs.writeFileSync("/proj/lib.mjs", "export const a = 1;\n");
			const fsInfo = createProjectFsInfo(fs);
			fsInfo.resolveBuildDependencies(
				"/proj",
				["/proj/entry.mjs"],
				undefined,
				(err, result_) => {
					if (err) return done(err);
					const result =
						/** @type {import("../../lib/fs/FileSystemInfo").ResolveBuildDependenciesResult} */ (
							result_
						);
					expect(result.files).toContain("/proj/lib.mjs");
					expect(
						[...result.resolveResults]
							.filter(([key]) => key.startsWith("e\n"))
							.sort()
					).toEqual([
						["e\n/proj\n./lib.mjs", "/proj/lib.mjs"],
						["e\n/proj\n./optional.mjs", false]
					]);
					done();
				}
			);
		});

		it("fails on a static import that doesn't resolve, even when import() names it too", (done) => {
			const fs = createFsFromVolume(new Volume());
			fs.mkdirSync("/proj", { recursive: true });
			fs.writeFileSync(
				"/proj/entry.mjs",
				'import("./missing.mjs");\nimport "./missing.mjs";\n'
			);
			const fsInfo = createProjectFsInfo(fs);
			fsInfo.resolveBuildDependencies(
				"/proj",
				["/proj/entry.mjs"],
				undefined,
				(err) => {
					expect(err).toBeInstanceOf(Error);
					expect(/** @type {Error} */ (err).message).toContain("./missing.mjs");
					done();
				}
			);
		});

		it("parses ESM specifiers covering every string-escape form", (done) => {
			const fs = createFsFromVolume(new Volume());
			fs.mkdirSync("/proj", { recursive: true });
			const CR = "\r";
			const LF = "\n";
			const LS = "\u2028";
			const PS = "\u2029";
			// Each template is cooked as the engine would; one with a malformed or
			// octal escape, and an argument that isn't a literal, name nothing.
			const source = `${[
				"import(``);",
				"import(`./plain.mjs`);",
				"import(`./hex\\x41.mjs`);",
				"import(`./unicode\\u0041.mjs`);",
				"import(`./codepoint\\u{1F600}.mjs`);",
				"import(`./named\\n\\t\\r\\b\\f\\v.mjs`);",
				"import(`./nul\\0.mjs`);",
				"import(`./other-\\q\\$.mjs`);",
				`import(\`./cont-\\${LF}lf.mjs\`);`,
				`import(\`./cont-\\${CR}cr.mjs\`);`,
				`import(\`./cont-\\${CR}${LF}crlf.mjs\`);`,
				`import(\`./cont-\\${LS}ls.mjs\`);`,
				`import(\`./cont-\\${PS}ps.mjs\`);`,
				`import(\`./raw${CR}cr.mjs\`);`,
				"import(`./bad-hex\\xZZ.mjs`);",
				"import(`./bad-unicode\\uZZZZ.mjs`);",
				"import(`./bad-codepoint\\u{110000}.mjs`);",
				"import(`./empty-codepoint\\u{}.mjs`);",
				"import(`./octal\\101.mjs`);",
				"import(`./decimal\\8.mjs`);",
				'import("\\101" + x);',
				'import("\\8" + x);',
				'import(x + "\\u0041");'
			].join("\n")}\n`;
			fs.writeFileSync("/proj/entry.mjs", source);
			const fsInfo = createProjectFsInfo(fs);
			fsInfo.resolveBuildDependencies(
				"/proj",
				["/proj/entry.mjs"],
				undefined,
				(err, result_) => {
					if (err) return done(err);
					const result =
						/** @type {import("../../lib/fs/FileSystemInfo").ResolveBuildDependenciesResult} */ (
							result_
						);
					/** @type {string[]} */
					const requests = [];
					for (const [key, resolved] of result.resolveResults) {
						if (!key.startsWith("e\n/proj\n")) continue;
						// a dynamic import is tracked even where it doesn't resolve
						expect(resolved).toBe(false);
						requests.push(key.slice("e\n/proj\n".length));
					}
					expect(requests.sort()).toEqual(
						[
							"./plain.mjs",
							"./hexA.mjs",
							"./unicodeA.mjs",
							"./codepoint\u{1F600}.mjs",
							"./named\n\t\r\b\f\v.mjs",
							"./nul\0.mjs",
							"./other-q$.mjs",
							"./cont-lf.mjs",
							"./cont-cr.mjs",
							"./cont-crlf.mjs",
							"./cont-ls.mjs",
							"./cont-ps.mjs",
							"./raw\ncr.mjs"
						].sort()
					);
					done();
				}
			);
		});
	});

	describe("managed item info", () => {
		const setupManaged = (/** @type {(fs: IFs) => void} */ extra) => {
			const fs = createFsFromVolume(new Volume());
			fs.mkdirSync("/root/node_modules/normal", { recursive: true });
			fs.writeFileSync(
				"/root/node_modules/normal/package.json",
				JSON.stringify({ name: "normal", version: "1.0.0" })
			);
			extra(fs);
			const logger = createThrowingLogger();
			/** @type {string[]} */
			const warnings = [];
			for (const method of logMethods) {
				logger[method] = (...args) => {
					if (method === "warn") warnings.push(util.format(...args));
				};
			}
			const fsInfo = new FileSystemInfo(
				/** @type {InputFileSystem & IFs} */ (fs),
				{
					logger,
					managedPaths: ["/root/node_modules"],
					hashFunction: "sha256"
				}
			);
			return { fs, fsInfo, warnings };
		};

		const snapshotFiles = (
			/** @type {import("../../lib/fs/FileSystemInfo")} */ fsInfo,
			/** @type {string[]} */ fileList,
			/** @type {(err?: Error | null, snapshot?: Snapshot | null) => void} */ callback
		) => {
			fsInfo.createSnapshot(
				Date.now() + 10000,
				fileList,
				[],
				[],
				{ timestamp: true },
				callback
			);
		};

		it("captures a normal package and a `*nested` grouping folder", (done) => {
			const { fsInfo } = setupManaged((fs) => {
				// grouping folder containing only `node_modules` → "*nested"
				fs.mkdirSync("/root/node_modules/group/node_modules", {
					recursive: true
				});
			});
			snapshotFiles(
				fsInfo,
				[
					"/root/node_modules/normal/index.js",
					"/root/node_modules/group/index.js"
				],
				(err, snapshot) => {
					if (err) return done(err);
					const info = /** @type {Map<string, string>} */ (
						/** @type {Snapshot} */ (snapshot).managedItemInfo
					);
					expect(info.get("/root/node_modules/normal")).toBe("normal@1.0.0");
					expect(info.get("/root/node_modules/group")).toBe("*nested");
					done();
				}
			);
		});

		it("treats a nested `node_modules` directory as `*node_modules`", (done) => {
			const { fsInfo } = setupManaged((fs) => {
				fs.mkdirSync("/root/node_modules/sub/node_modules", {
					recursive: true
				});
			});
			snapshotFiles(
				fsInfo,
				["/root/node_modules/sub/node_modules"],
				(err, snapshot) => {
					if (err) return done(err);
					expect(
						/** @type {Map<string, string>} */ (
							/** @type {Snapshot} */ (snapshot).managedItemInfo
						).get("/root/node_modules/sub/node_modules")
					).toBe("*node_modules");
					done();
				}
			);
		});

		it("warns on a package.json without a name and on a non-package folder", (done) => {
			const { fsInfo, warnings } = setupManaged((fs) => {
				fs.mkdirSync("/root/node_modules/noname", { recursive: true });
				fs.writeFileSync(
					"/root/node_modules/noname/package.json",
					JSON.stringify({ version: "1.0.0" })
				);
				fs.mkdirSync("/root/node_modules/bare", { recursive: true });
				fs.writeFileSync("/root/node_modules/bare/file.txt", "x");
			});
			snapshotFiles(
				fsInfo,
				[
					"/root/node_modules/noname/index.js",
					"/root/node_modules/bare/index.js"
				],
				(err) => {
					if (err) return done(err);
					expect(warnings.some((w) => /doesn't contain a "name"/.test(w))).toBe(
						true
					);
					expect(
						warnings.some((w) =>
							/isn't a directory or doesn't contain a package\.json/.test(w)
						)
					).toBe(true);
					done();
				}
			);
		});

		it("propagates a package.json JSON parse error", (done) => {
			const { fsInfo } = setupManaged((fs) => {
				fs.mkdirSync("/root/node_modules/broken", { recursive: true });
				fs.writeFileSync(
					"/root/node_modules/broken/package.json",
					"{ not json"
				);
			});
			fsInfo.createSnapshot(
				Date.now() + 10000,
				["/root/node_modules/broken/index.js"],
				[],
				[],
				{ timestamp: true },
				(err, snapshot) => {
					// A parse error aborts the snapshot with a null result.
					expect(snapshot).toBeNull();
					done();
				}
			);
		});
	});

	describe("cached getters", () => {
		it("serve resolved values from the cache", (done) => {
			const fs = createFs();
			const fsInfo = createFsInfo(fs);
			const t = Date.now() + 10000;
			const file = "/path/file.txt";
			const dir = "/path/context";
			// Populate the timestamp, hash and tsh caches for files and contexts.
			fsInfo.createSnapshot(
				t,
				files,
				directories,
				missing,
				{ timestamp: true },
				(err) => {
					if (err) return done(err);
					fsInfo.createSnapshot(
						t,
						files,
						directories,
						missing,
						{ hash: true },
						(err) => {
							if (err) return done(err);
							fsInfo.createSnapshot(
								t,
								files,
								directories,
								missing,
								{ timestamp: true, hash: true },
								(err) => {
									if (err) return done(err);
									fsInfo.getFileTimestamp(file, (err, ts) => {
										if (err) return done(err);
										expect(ts).toBeTruthy();
										fsInfo.getFileHash(file, (err, h) => {
											if (err) return done(err);
											expect(typeof h).toBe("string");
											fsInfo.getContextTimestamp(dir, (err, cts) => {
												if (err) return done(err);
												expect(cts).toBeTruthy();
												fsInfo.getContextHash(dir, (err, ch) => {
													if (err) return done(err);
													expect(typeof ch).toBe("string");
													fsInfo.getContextTsh(dir, (err, tsh) => {
														if (err) return done(err);
														expect(tsh).toBeTruthy();
														done();
													});
												});
											});
										});
									});
								}
							);
						}
					);
				}
			);
		});
	});

	describe("serialization and iteration", () => {
		it("round-trips every snapshot field and iterates across children", (done) => {
			const fs = createFs();
			const fsInfo = createFsInfo(fs);
			const t = Date.now() + 10000;
			fsInfo.createSnapshot(
				t,
				["/path/file.txt"],
				[],
				[],
				{ timestamp: true },
				(err, childA) => {
					if (err) return done(err);
					fsInfo.createSnapshot(
						t,
						["/path/file2.txt"],
						[],
						[],
						{ timestamp: true },
						(err, childB) => {
							if (err) return done(err);
							fsInfo.createSnapshot(
								t,
								files,
								directories,
								missing,
								{ timestamp: true, hash: true },
								(err, base_) => {
									if (err) return done(err);
									const base = /** @type {Snapshot} */ (base_);
									const cA = /** @type {Snapshot} */ (childA);
									const cB = /** @type {Snapshot} */ (childB);
									// Populate every remaining map/set so all serialization
									// flags and `has*` getters are exercised.
									base.setFileTimestamps(new Map([["/f", null]]));
									base.setFileHashes(new Map([["/f", "h"]]));
									base.setContextTimestamps(new Map([["/c", null]]));
									base.setContextHashes(new Map([["/c", "h"]]));
									base.setManagedItemInfo(new Map([["/m", "m@1.0.0"]]));
									base.setManagedFiles(new Set(["/mf"]));
									base.setManagedContexts(new Set(["/mc"]));
									base.setManagedMissing(new Set(["/mm"]));
									// Two children → the iterator's multi-child queue path.
									base.setChildren(new Set([cA, cB]));
									const restored = /** @type {Snapshot} */ (clone(base));
									for (const has of /** @type {const} */ ([
										"hasStartTime",
										"hasFileTimestamps",
										"hasFileHashes",
										"hasFileTshs",
										"hasContextTimestamps",
										"hasContextHashes",
										"hasContextTshs",
										"hasMissingExistence",
										"hasManagedItemInfo",
										"hasManagedFiles",
										"hasManagedContexts",
										"hasManagedMissing",
										"hasChildren"
									])) {
										expect(restored[has]()).toBe(true);
									}
									const fileEntries = [...restored.getFileIterable()];
									expect(fileEntries).toContain("/path/file.txt");
									expect(fileEntries).toContain("/path/file2.txt");
									expect(
										[...restored.getContextIterable()].length
									).toBeGreaterThan(0);
									expect(
										[...restored.getMissingIterable()].length
									).toBeGreaterThan(0);
									// A single-child snapshot exercises the iterator shortcut.
									cA.setChildren(new Set([cB]));
									expect([...cA.getFileIterable()]).toContain(
										"/path/file2.txt"
									);
									done();
								}
							);
						}
					);
				}
			);
		});
	});

	describe("read errors abort snapshot creation", () => {
		it("hash mode: stores `too large` for a file too large to read", (done) => {
			const fs = createFs();
			const fsInfo = createFsInfo(fs);
			jest.spyOn(fs, "readFile").mockImplementation((p, cb) => {
				const err = /** @type {Error & { code: string }} */ (
					new Error("too large")
				);
				err.code = "ERR_FS_FILE_TOO_LARGE";
				/** @type {(err: Error & { code: string }) => void} */ (cb)(err);
			});
			fsInfo.getFileHash("/path/file.txt", (err, hash) => {
				if (err) return done(err);
				expect(hash).toBe("too large");
				expect(fsInfo.warn).toEqual([
					"Ignoring /path/file.txt for hashing as it's very large"
				]);
				done();
			});
		});

		it("hash mode: stores `directory` for a directory and aborts on read error", (done) => {
			const fs = createFs();
			const fsInfo = createFsInfo(fs);
			// Hashing a directory path yields the sentinel "directory".
			fsInfo.getFileHash("/path/context", (err, hash) => {
				if (err) return done(err);
				expect(hash).toBe("directory");
				jest.spyOn(fs, "readFile").mockImplementation((p, cb) => {
					const err = /** @type {Error & { code: string }} */ (
						new Error("denied")
					);
					err.code = "EACCES";
					/** @type {(err: Error & { code: string }) => void} */ (cb)(err);
				});
				fsInfo.createSnapshot(
					Date.now() + 10000,
					["/path/file.txt"],
					[],
					[],
					{ hash: true },
					(err, snapshot) => {
						expect(snapshot).toBeNull();
						done();
					}
				);
			});
		});

		it("hash mode: keeps the content hash when lstat fails after reading", (done) => {
			const fs = createFs();
			createFsInfo(fs).getFileHash("/path/file.txt", (err, expected) => {
				if (err) return done(err);
				const fsInfo = createFsInfo(fs);
				jest.spyOn(fs, "lstat").mockImplementation((p, cb) => {
					const err = /** @type {Error & { code: string }} */ (
						new Error("denied")
					);
					err.code = "EACCES";
					/** @type {(err: Error & { code: string }) => void} */ (cb)(err);
				});
				fsInfo.getFileHash("/path/file.txt", (err, hash) => {
					if (err) return done(err);
					expect(hash).toBe(expected);
					fsInfo.getFileHash("/path/file.txt", (err, cached) => {
						if (err) return done(err);
						expect(cached).toBe(expected);
						expect(fs.lstat).toHaveBeenCalledTimes(1);
						done();
					});
				});
			});
		});

		it("timestamp mode: aborts when lstat fails with a non-ENOENT error", (done) => {
			const fs = createFs();
			const fsInfo = createFsInfo(fs);
			jest.spyOn(fs, "lstat").mockImplementation((p, cb) => {
				const err = /** @type {Error & { code: string }} */ (
					new Error("denied")
				);
				err.code = "EACCES";
				/** @type {(err: Error & { code: string }) => void} */ (cb)(err);
			});
			fsInfo.createSnapshot(
				Date.now() + 10000,
				["/path/file.txt"],
				[],
				[],
				{ timestamp: true },
				(err, snapshot) => {
					expect(snapshot).toBeNull();
					done();
				}
			);
		});
	});

	describe("symlink targets", () => {
		/**
		 * Creates a file system with `/path/link.txt` pointing to `/path/a/file.txt`.
		 * @returns {IFs} file system with two targets of equal content and mtime
		 */
		const createLinkFs = () => {
			const fs = createFs();
			for (const directory of ["/path/a", "/path/b"]) {
				fs.mkdirSync(directory);
				fs.writeFileSync(`${directory}/file.txt`, "Same");
				fs.utimesSync(`${directory}/file.txt`, 1000, 1000);
			}
			fs.symlinkSync("a/file.txt", "/path/link.txt");
			return fs;
		};

		for (const [mode, options] of /** @type {const} */ ([
			["timestamp", { timestamp: true }],
			["timestamp and hash", { timestamp: true, hash: true }],
			["hash", { hash: true }]
		])) {
			it(`${mode} mode: invalidates the snapshot when a symlink is retargeted`, (done) => {
				const fs = createLinkFs();
				createFsInfo(fs).createSnapshot(
					Date.now() + 10000,
					["/path/link.txt"],
					[],
					[],
					options,
					(err, snapshot) => {
						if (err) return done(err);
						const snap = /** @type {Snapshot} */ (snapshot);
						createFsInfo(fs).checkSnapshotValid(snap, (err, valid) => {
							if (err) return done(err);
							expect(valid).toBe(true);
							fs.unlinkSync("/path/link.txt");
							fs.symlinkSync("b/file.txt", "/path/link.txt");
							createFsInfo(fs).checkSnapshotValid(snap, (err, valid) => {
								if (err) return done(err);
								expect(valid).toBe(false);
								done();
							});
						});
					}
				);
			});
		}

		it("keeps the link target of a symlinked directory", (done) => {
			const fs = createFs();
			createFsInfo(fs).getFileTimestamp("/path/circular", (err, entry) => {
				if (err) return done(err);
				expect(entry).toEqual({
					safeTime: 0,
					timestamp: undefined,
					symlinkTarget: "/path"
				});
				done();
			});
		});

		it("ignores the target when the other entry comes from a watcher", (done) => {
			const fs = createLinkFs();
			const fsInfo = createFsInfo(fs);
			fsInfo.createSnapshot(
				Date.now() + 10000,
				["/path/link.txt"],
				[],
				[],
				{ timestamp: true },
				(err, snapshot) => {
					if (err) return done(err);
					const snap = /** @type {Snapshot} */ (snapshot);
					const entry = /** @type {FileSystemInfoEntry} */ (
						[
							.../** @type {Map<string, FileSystemInfoEntry>} */ (
								snap.fileTimestamps
							).values()
						][0]
					);
					expect(entry.symlinkTarget).toBe("a/file.txt");
					const watcher = createFsInfo(fs);
					watcher.addFileTimestamps(
						new Map([
							[
								"/path/link.txt",
								{ safeTime: entry.safeTime, timestamp: entry.timestamp }
							]
						]),
						false
					);
					watcher.checkSnapshotValid(snap, (err, valid) => {
						if (err) return done(err);
						expect(valid).toBe(true);
						done();
					});
				}
			);
		});

		for (const method of /** @type {const} */ ([
			"getFileTimestamp",
			"getFileHash"
		])) {
			it(`${method}: reads a link like a file without lstat`, (done) => {
				const fs = createLinkFs();
				const withLstat = createFsInfo(fs);
				const withoutLstat = new FileSystemInfo(
					{ .../** @type {InputFileSystem & IFs} */ (fs), lstat: undefined },
					{ logger: createThrowingLogger(), hashFunction: "sha256" }
				);
				withLstat[method]("/path/a/file.txt", (err, expected) => {
					if (err) return done(err);
					withoutLstat[method]("/path/link.txt", (err, actual) => {
						if (err) return done(err);
						expect(actual).toEqual(expected);
						done();
					});
				});
			});

			it(`${method}: reads a link like a file when readlink fails`, (done) => {
				const fs = createLinkFs();
				const fsInfo = createFsInfo(fs);
				fsInfo[method]("/path/a/file.txt", (err, expected) => {
					if (err) return done(err);
					jest.spyOn(fs, "readlink").mockImplementation((p, cb) => {
						const err = /** @type {Error & { code: string }} */ (
							new Error("not a link")
						);
						err.code = "EINVAL";
						/** @type {(err: Error & { code: string }) => void} */ (cb)(err);
					});
					createFsInfo(fs)[method]("/path/link.txt", (err, actual) => {
						if (err) return done(err);
						expect(actual).toEqual(expected);
						done();
					});
				});
			});
		}
	});
});
