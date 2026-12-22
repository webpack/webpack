/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { dirname } = require("../fs/fs");
const Stats = require("../stats/Stats");
const { nextTick } = require("../util/nodeApi");

/** @import { WatchOptions } from "../../declarations/WebpackOptions.js" */
/** @import Compilation from "../Compilation.js" */
/** @import Compiler from "../Compiler.js" */
/** @import { Logger } from "../logging/Logger.js" */
/** @import { TimeInfoEntries, WatchFileSystem, Watcher } from "../fs/fs.js" */
/** @import { ErrorCallback, Callback as GenericCallback } from "../webpack.js" */

/**
 * Defines the callback type used by this module.
 * @template T
 * @template [R=void]
 * @typedef {GenericCallback<T, R>} Callback
 */

/** @typedef {Set<string>} CollectedFiles */

/**
 * @typedef {object} PendingRead
 * @property {(result: IteratorResult<Stats>) => void} resolve resolves a waiting `next()`
 * @property {(err: Error) => void} reject rejects a waiting `next()`
 */

class Watching {
	/**
	 * Creates an instance of Watching.
	 * @param {Compiler} compiler the compiler
	 * @param {WatchOptions} watchOptions options
	 * @param {Callback<Stats>=} handler completion handler, without one the results are read with `for await`
	 */
	constructor(compiler, watchOptions, handler) {
		/** @type {null | number} */
		this.startTime = null;
		// Set when a build starts; created here so a watching keeps its hidden class
		/** @type {number=} */
		this.lastWatcherStartTime = undefined;
		/** @type {boolean} */
		this.invalid = false;
		/** @type {IteratorResult<Stats> | undefined} */
		this._latestResult = undefined;
		/** @type {Error | undefined} */
		this._latestError = undefined;
		/** @type {PendingRead[]} */
		this._pendingReads = [];
		/** @type {Callback<Stats>} */
		this.handler = handler || ((err, stats) => this._pushResult(err, stats));
		/** @type {boolean} */
		this._iterable = !handler;
		/** @type {ErrorCallback[]} */
		this.callbacks = [];
		/** @type {ErrorCallback[] | undefined} */
		this._closeCallbacks = undefined;
		/** @type {boolean} */
		this.closed = false;
		/** @type {boolean} */
		this.suspended = false;
		/** @type {boolean} */
		this.blocked = false;
		this._isBlocked = () => false;
		this._onChange = () => {};
		this._onInvalid = () => {};
		if (typeof watchOptions === "number") {
			/** @type {WatchOptions} */
			this.watchOptions = {
				aggregateTimeout: watchOptions
			};
		} else if (watchOptions && typeof watchOptions === "object") {
			/** @type {WatchOptions} */
			this.watchOptions = { ...watchOptions };
		} else {
			/** @type {WatchOptions} */
			this.watchOptions = {};
		}
		if (typeof this.watchOptions.aggregateTimeout !== "number") {
			this.watchOptions.aggregateTimeout = 20;
		}
		/** @type {Compiler} */
		this.compiler = compiler;
		/** @type {boolean} */
		this.running = false;
		/** @type {boolean} */
		this._doneHookRunning = false;
		/** @type {boolean} */
		this._initial = true;
		/** @type {boolean} */
		this._invalidReported = true;
		/** @type {boolean} */
		this._needRecords = true;
		/** @type {undefined | null | Watcher} */
		this.watcher = undefined;
		/** @type {undefined | null | Watcher} */
		this.pausedWatcher = undefined;
		/** @type {CollectedFiles | undefined} */
		this._collectedChangedFiles = undefined;
		/** @type {CollectedFiles | undefined} */
		this._collectedRemovedFiles = undefined;
		/** @type {CollectedFiles | undefined} */
		this._reportedChangedFiles = undefined;
		/** @type {CollectedFiles | undefined} */
		this._reportedRemovedFiles = undefined;
		/** @type {ErrorCallback[]} */
		this._reportedCallbacks = [];
		/** @type {WeakSet<ErrorCallback>} */
		this._reportCallbacks = new WeakSet();
		this._done = this._done.bind(this);
		nextTick(() => {
			if (this._initial && !this.closed) this._invalidate();
		});
	}

	/**
	 * Merge with collected.
	 * @param {ReadonlySet<string> | undefined | null} changedFiles changed files
	 * @param {ReadonlySet<string> | undefined | null} removedFiles removed files
	 */
	_mergeWithCollected(changedFiles, removedFiles) {
		if (!changedFiles) return;
		if (!this._collectedChangedFiles) {
			this._collectedChangedFiles = new Set(changedFiles);
			this._collectedRemovedFiles = new Set(removedFiles);
		} else {
			for (const file of changedFiles) {
				this._collectedChangedFiles.add(file);
				/** @type {CollectedFiles} */
				(this._collectedRemovedFiles).delete(file);
			}
			for (const file of /** @type {ReadonlySet<string>} */ (removedFiles)) {
				this._collectedChangedFiles.delete(file);
				/** @type {CollectedFiles} */
				(this._collectedRemovedFiles).add(file);
			}
		}
	}

	/**
	 * Processes the provided file time info entries.
	 * @param {TimeInfoEntries=} fileTimeInfoEntries info for files
	 * @param {TimeInfoEntries=} contextTimeInfoEntries info for directories
	 * @param {ReadonlySet<string>=} changedFiles changed files
	 * @param {ReadonlySet<string>=} removedFiles removed files
	 * @returns {void}
	 */
	_go(fileTimeInfoEntries, contextTimeInfoEntries, changedFiles, removedFiles) {
		this._initial = false;
		if (this.startTime === null) this.startTime = Date.now();
		// Whatever held this back let go - a build is starting.
		this.blocked = false;
		this.running = true;
		if (this.watcher) {
			this.pausedWatcher = this.watcher;
			this.lastWatcherStartTime = Date.now();
			this.watcher.pause();
			this.watcher = null;
		} else if (!this.lastWatcherStartTime) {
			this.lastWatcherStartTime = Date.now();
		}
		this.compiler.fsStartTime = Date.now();
		if (
			changedFiles &&
			removedFiles &&
			fileTimeInfoEntries &&
			contextTimeInfoEntries
		) {
			this._mergeWithCollected(changedFiles, removedFiles);
			this.compiler.fileTimestamps = fileTimeInfoEntries;
			this.compiler.contextTimestamps = contextTimeInfoEntries;
		} else if (this.pausedWatcher) {
			if (this.pausedWatcher.getInfo) {
				const {
					changes,
					removals,
					fileTimeInfoEntries,
					contextTimeInfoEntries
				} = this.pausedWatcher.getInfo();
				this._mergeWithCollected(changes, removals);
				this.compiler.fileTimestamps = fileTimeInfoEntries;
				this.compiler.contextTimestamps = contextTimeInfoEntries;
			} else {
				this._mergeWithCollected(
					this.pausedWatcher.getAggregatedChanges &&
						this.pausedWatcher.getAggregatedChanges(),
					this.pausedWatcher.getAggregatedRemovals &&
						this.pausedWatcher.getAggregatedRemovals()
				);
				this.compiler.fileTimestamps =
					this.pausedWatcher.getFileTimeInfoEntries();
				this.compiler.contextTimestamps =
					this.pausedWatcher.getContextTimeInfoEntries();
			}
		}
		this.compiler.modifiedFiles = this._collectedChangedFiles;
		this._collectedChangedFiles = undefined;
		this.compiler.removedFiles = this._collectedRemovedFiles;
		this._collectedRemovedFiles = undefined;

		const run = () => {
			if (this.compiler.idle) {
				return this.compiler.cache.endIdle((err) => {
					if (err) return this._failBeforeStart(err);
					this.compiler.idle = false;
					run();
				});
			}
			if (this._needRecords) {
				return this.compiler.readRecords((err) => {
					if (err) return this._failBeforeStart(err);

					this._needRecords = false;
					run();
				});
			}
			// WHY: reports that arrived while the build was waiting on the cache or
			// records are applied here, where the build commits to its inputs.
			this._applyReportedFiles();
			this.invalid = false;
			this._invalidReported = false;
			this.compiler.hooks.watchRun.callAsync(this.compiler, (err) => {
				if (err) return this._done(err);
				/**
				 * Processes the provided err.
				 * @param {Error | null} err error
				 * @param {Compilation=} _compilation compilation
				 * @returns {void}
				 */
				const onCompiled = (err, _compilation) => {
					if (err) return this._done(err, _compilation);

					const compilation = /** @type {Compilation} */ (_compilation);

					if (this.compiler.hooks.shouldEmit.call(compilation) === false) {
						return this._done(null, compilation);
					}

					nextTick(() => {
						const logger = compilation.getLogger("webpack.Compiler");
						logger.time("emitAssets");
						this.compiler.emitAssets(compilation, (err) => {
							logger.timeEnd("emitAssets");
							if (err) return this._done(err, compilation);
							if (this.invalid) return this._done(null, compilation);

							logger.time("emitRecords");
							this.compiler.emitRecords((err) => {
								logger.timeEnd("emitRecords");
								if (err) return this._done(err, compilation);

								if (compilation.hooks.needAdditionalPass.call()) {
									compilation.needAdditionalPass = true;

									compilation.startTime = /** @type {number} */ (
										this.startTime
									);
									compilation.endTime = Date.now();
									logger.time("done hook");
									const stats = new Stats(compilation);
									this.compiler.hooks.done.callAsync(stats, (err) => {
										logger.timeEnd("done hook");
										if (err) return this._done(err, compilation);

										this.compiler.hooks.additionalPass.callAsync((err) => {
											if (err) return this._done(err, compilation);
											this.compiler.compile(onCompiled);
										});
									});
									return;
								}
								return this._done(null, compilation);
							});
						});
					});
				};
				this.compiler.compile(onCompiled);
			});
		};

		run();
	}

	/**
	 * Returns the compilation stats.
	 * @param {Compilation} compilation the compilation
	 * @returns {Stats} the compilation stats
	 */
	_getStats(compilation) {
		const stats = new Stats(compilation);
		return stats;
	}

	/**
	 * Processes the provided err.
	 * @param {(Error | null)=} err an optional error
	 * @param {Compilation=} compilation the compilation
	 * @returns {void}
	 */
	_done(err, compilation) {
		this.running = false;

		const logger =
			/** @type {Logger} */
			(compilation && compilation.getLogger("webpack.Watching"));

		/** @type {Stats | undefined} */
		let stats;

		/**
		 * Processes the provided err.
		 * @param {Error} err error
		 * @param {ErrorCallback[]=} cbs callbacks
		 */
		const handleError = (err, cbs) => {
			// callbacks the handler adds belong to their own build, not this error
			const reportedCallbacks = this._reportedCallbacks;
			this._reportedCallbacks = [];
			if (!cbs) {
				cbs = this.callbacks;
				this.callbacks = [];
			}
			this.compiler.hooks.failed.call(err);
			this.compiler.cache.beginIdle();
			this.compiler.idle = true;
			this.handler(err, /** @type {Stats} */ (stats));
			for (const cb of reportedCallbacks) cb(err);
			for (const cb of cbs) cb(err);
		};

		if (
			this.invalid &&
			!this.suspended &&
			!this.blocked &&
			!(this._isBlocked() && (this.blocked = true))
		) {
			if (compilation) {
				logger.time("storeBuildDependencies");
				this.compiler.cache.storeBuildDependencies(
					compilation.buildDependencies,
					compilation.optionalBuildDependencies,
					(err) => {
						logger.timeEnd("storeBuildDependencies");
						if (err) return handleError(err);
						this._go();
					}
				);
			} else {
				this._go();
			}
			return;
		}

		if (compilation) {
			compilation.startTime = /** @type {number} */ (this.startTime);
			compilation.endTime = Date.now();
			stats = new Stats(compilation);
		}
		this.startTime = null;
		if (err) return handleError(err);

		const cbs = this.callbacks;
		this.callbacks = [];
		logger.time("done hook");
		// An async `done` tap must not overlap the next build; see `_invalidate`.
		this._doneHookRunning = true;
		this.compiler.hooks.done.callAsync(/** @type {Stats} */ (stats), (err) => {
			this._doneHookRunning = false;
			logger.timeEnd("done hook");
			if (err) return handleError(err, cbs);
			this.handler(null, stats);
			logger.time("storeBuildDependencies");
			this.compiler.cache.storeBuildDependencies(
				/** @type {Compilation} */
				(compilation).buildDependencies,
				/** @type {Compilation} */
				(compilation).optionalBuildDependencies,
				(err) => {
					logger.timeEnd("storeBuildDependencies");
					if (err) return handleError(err, cbs);
					logger.time("beginIdle");
					this.compiler.cache.beginIdle();
					this.compiler.idle = true;
					logger.timeEnd("beginIdle");
					nextTick(() => {
						if (!this.closed) {
							this.watch(
								/** @type {Compilation} */
								(compilation).fileDependencies,
								/** @type {Compilation} */
								(compilation).contextDependencies,
								/** @type {Compilation} */
								(compilation).missingDependencies
							);
							// Run what was invalidated during the `done` hook, unless a
							// MultiCompiler already restarted this child.
							if (this.invalid && !this.running) this._invalidate();
						}
					});
					for (const cb of cbs) cb(null);
					this.compiler.hooks.afterDone.call(/** @type {Stats} */ (stats));
					// A watch run goes idle here rather than closing, so seal-only
					// data would be held until the next build starts.
					this.compiler._releaseUnusedCompilationData(
						/** @type {Compilation} */ (compilation)
					);
				}
			);
		});
	}

	/**
	 * Processes the provided file.
	 * @param {Iterable<string>} files watched files
	 * @param {Iterable<string>} dirs watched directories
	 * @param {Iterable<string>} missing watched existence entries
	 * @returns {void}
	 */
	watch(files, dirs, missing) {
		this.pausedWatcher = null;
		this.watcher =
			/** @type {WatchFileSystem} */
			(this.compiler.watchFileSystem).watch(
				files,
				dirs,
				missing,
				/** @type {number} */ (this.lastWatcherStartTime),
				this.watchOptions,
				(
					err,
					fileTimeInfoEntries,
					contextTimeInfoEntries,
					changedFiles,
					removedFiles
				) => {
					if (err) {
						this.compiler.modifiedFiles = undefined;
						this.compiler.removedFiles = undefined;
						this.compiler.fileTimestamps = undefined;
						this.compiler.contextTimestamps = undefined;
						this.compiler.fsStartTime = undefined;
						return this.handler(err);
					}
					this._invalidate(
						fileTimeInfoEntries,
						contextTimeInfoEntries,
						changedFiles,
						removedFiles
					);
					this._onChange();
				},
				(fileName, changeTime) => {
					if (!this._invalidReported) {
						this._invalidReported = true;
						this.compiler.hooks.invalid.call(fileName, changeTime);
					}
					this._onInvalid();
				}
			);
	}

	/**
	 * Ends a build that failed before it took its inputs. Reported files stay
	 * pending for the next build, and their callbacks get this error.
	 * @param {Error} err error
	 * @returns {void}
	 */
	_failBeforeStart(err) {
		this._settleReportedCallbacks(err);
		this._done(err);
	}

	/**
	 * Calls the callbacks of reports no build has taken yet with an error.
	 * The reported files stay pending for the next build.
	 * @param {Error} err error
	 * @returns {void}
	 */
	_settleReportedCallbacks(err) {
		const callbacks = this._reportedCallbacks;
		this._reportedCallbacks = [];
		for (const callback of callbacks) callback(err);
	}

	/**
	 * Hands the files and callbacks reported since the last build to the build
	 * that is starting, which reads those files and their directories from disk.
	 * @returns {void}
	 */
	_applyReportedFiles() {
		const changedFiles = this._reportedChangedFiles;
		const removedFiles = this._reportedRemovedFiles;
		if (changedFiles === undefined || removedFiles === undefined) return;
		this._reportedChangedFiles = undefined;
		this._reportedRemovedFiles = undefined;
		for (const callback of this._reportedCallbacks) {
			this.callbacks.push(callback);
		}
		this._reportedCallbacks = [];
		const { compiler } = this;
		// The first build sees every file as new and has no change sets to correct.
		if (compiler.modifiedFiles !== undefined) {
			const modifiedFiles = new Set(compiler.modifiedFiles);
			const removed = new Set(compiler.removedFiles);
			for (const file of changedFiles) {
				modifiedFiles.add(file);
				removed.delete(file);
			}
			for (const file of removedFiles) {
				removed.add(file);
				modifiedFiles.delete(file);
			}
			compiler.modifiedFiles = modifiedFiles;
			compiler.removedFiles = removed;
		}
		const { inputFileSystem, fileTimestamps, contextTimestamps } = compiler;
		if (!inputFileSystem) return;
		/** @type {TimeInfoEntries | undefined} */
		const newFileTimestamps = fileTimestamps && new Map(fileTimestamps);
		/** @type {TimeInfoEntries | undefined} */
		const newContextTimestamps =
			contextTimestamps && new Map(contextTimestamps);
		/** @type {Set<string>} */
		const visitedDirectories = new Set();
		for (const files of [changedFiles, removedFiles]) {
			for (const file of files) {
				if (inputFileSystem.purge) inputFileSystem.purge(file);
				if (newFileTimestamps) newFileTimestamps.delete(file);
				// A directory's timestamp covers everything below it, so every
				// ancestor is stale, and a new parent directory's listing too.
				let directory = dirname(inputFileSystem, file);
				while (!visitedDirectories.has(directory)) {
					visitedDirectories.add(directory);
					if (inputFileSystem.purge) {
						inputFileSystem.purge(directory, { exact: true });
					}
					if (newContextTimestamps) newContextTimestamps.delete(directory);
					const parent = dirname(inputFileSystem, directory);
					if (parent === directory) break;
					directory = parent;
				}
			}
		}
		compiler.fileTimestamps = newFileTimestamps;
		compiler.contextTimestamps = newContextTimestamps;
	}

	/**
	 * Like `invalidate()`, for files the caller changed itself: the build reads them
	 * from disk, as the watcher may not have reported them yet.
	 * @param {ReadonlySet<string>=} changedFiles absolute, normalized paths of changed or added files
	 * @param {ReadonlySet<string>=} removedFiles absolute, normalized paths of removed files
	 * @param {ErrorCallback=} callback signals when a build that read these files has completed, or gets an error when the build failed or the watching closed
	 * @returns {void}
	 */
	invalidateWithChangesAndRemovals(changedFiles, removedFiles, callback) {
		if (this.closed) {
			if (callback) callback(new Error("Watching is closed"));
			return;
		}
		if (
			this._reportedChangedFiles === undefined ||
			this._reportedRemovedFiles === undefined
		) {
			this._reportedChangedFiles = new Set();
			this._reportedRemovedFiles = new Set();
		}
		for (const file of changedFiles || []) {
			this._reportedChangedFiles.add(file);
			this._reportedRemovedFiles.delete(file);
		}
		for (const file of removedFiles || []) {
			this._reportedRemovedFiles.add(file);
			this._reportedChangedFiles.delete(file);
		}
		if (callback) {
			// WHY: a wrapper per report, so the same function passed to plain
			// invalidate() is never mistaken for a report on close.
			/** @type {ErrorCallback} */
			const report = (err) => callback(err);
			this._reportedCallbacks.push(report);
			this._reportCallbacks.add(report);
		}
		this.invalidate();
	}

	/**
	 * Processes the provided error callback.
	 * @param {ErrorCallback=} callback signals when the build has completed again
	 * @returns {void}
	 */
	invalidate(callback) {
		if (callback) {
			this.callbacks.push(callback);
		}
		if (!this._invalidReported) {
			this._invalidReported = true;
			this.compiler.hooks.invalid.call(null, Date.now());
		}
		this._onChange();
		this._invalidate();
	}

	/**
	 * Processes the provided file time info entries.
	 * @param {TimeInfoEntries=} fileTimeInfoEntries info for files
	 * @param {TimeInfoEntries=} contextTimeInfoEntries info for directories
	 * @param {ReadonlySet<string>=} changedFiles changed files
	 * @param {ReadonlySet<string>=} removedFiles removed files
	 * @returns {void}
	 */
	_invalidate(
		fileTimeInfoEntries,
		contextTimeInfoEntries,
		changedFiles,
		removedFiles
	) {
		if (this.suspended || (this._isBlocked() && (this.blocked = true))) {
			this._mergeWithCollected(changedFiles, removedFiles);
			return;
		}

		if (this.running || this._doneHookRunning) {
			this._mergeWithCollected(changedFiles, removedFiles);
			this.invalid = true;
		} else {
			this._go(
				fileTimeInfoEntries,
				contextTimeInfoEntries,
				changedFiles,
				removedFiles
			);
		}
	}

	suspend() {
		this.suspended = true;
	}

	resume() {
		if (this.suspended) {
			this.suspended = false;
			this._invalidate();
		}
	}

	/**
	 * Processes the provided error callback.
	 * @param {ErrorCallback} callback signals when the watcher is closed
	 * @returns {void}
	 */
	close(callback) {
		if (this._closeCallbacks) {
			if (callback) {
				this._closeCallbacks.push(callback);
			}
			return;
		}
		/**
		 * Processes the provided err.
		 * @param {Error | null} err error if any
		 * @param {Compilation=} compilation compilation if any
		 */
		const finalCallback = (err, compilation) => {
			this.running = false;
			this.compiler.running = false;
			this.compiler.watching = undefined;
			this.compiler.watchMode = false;
			this.compiler.modifiedFiles = undefined;
			this.compiler.removedFiles = undefined;
			this.compiler.fileTimestamps = undefined;
			this.compiler.contextTimestamps = undefined;
			this.compiler.fsStartTime = undefined;
			/**
			 * Processes the provided err.
			 * @param {Error | null} err error if any
			 */
			const shutdown = (err) => {
				this.compiler.hooks.watchClose.call();
				const closeError = new Error(
					"Watching was closed before the reported files were built"
				);
				this._settleReportedCallbacks(closeError);
				// WHY: a build that took a report may be cut short by close, which
				// never drains this.callbacks; plain invalidate() keeps that behavior.
				/** @type {ErrorCallback[]} */
				const remaining = [];
				for (const cb of this.callbacks) {
					if (this._reportCallbacks.has(cb)) cb(closeError);
					else remaining.push(cb);
				}
				this.callbacks = remaining;
				const closeCallbacks =
					/** @type {ErrorCallback[]} */
					(this._closeCallbacks);
				this._closeCallbacks = undefined;
				for (const cb of closeCallbacks) cb(err);
			};
			if (compilation) {
				const logger = compilation.getLogger("webpack.Watching");
				logger.time("storeBuildDependencies");
				this.compiler.cache.storeBuildDependencies(
					compilation.buildDependencies,
					compilation.optionalBuildDependencies,
					(err2) => {
						logger.timeEnd("storeBuildDependencies");
						shutdown(err || err2);
					}
				);
			} else {
				shutdown(err);
			}
		};

		this.closed = true;
		if (this.watcher) {
			this.watcher.close();
			this.watcher = null;
		}
		if (this.pausedWatcher) {
			this.pausedWatcher.close();
			this.pausedWatcher = null;
		}
		this._closeCallbacks = [];
		if (callback) {
			this._closeCallbacks.push(callback);
		}
		this._latestResult = undefined;
		this._latestError = undefined;
		const pendingReads = this._pendingReads;
		this._pendingReads = [];
		for (const { resolve } of pendingReads) {
			resolve({ done: true, value: undefined });
		}
		if (this.running) {
			this.invalid = true;
			this._done = finalCallback;
		} else {
			finalCallback(null);
		}
	}

	/**
	 * Hands a build result to a waiting `next()`, or keeps it until one comes.
	 * Only the latest result is kept: an older build is stale once a newer one ends.
	 * @param {Error | null} err error
	 * @param {Stats=} stats stats
	 */
	_pushResult(err, stats) {
		// A build ending after close must not refill the buffers close cleared.
		if (this.closed) return;
		const pending = this._pendingReads.shift();
		if (pending) {
			if (err) {
				this._closeIfOpen(() => {});
				pending.reject(err);
			} else {
				pending.resolve({ done: false, value: /** @type {Stats} */ (stats) });
			}
			return;
		}
		// An unread error outranks any later result, so it is never overwritten.
		if (err) {
			this._latestError = this._latestError || err;
		} else {
			this._latestResult = { done: false, value: /** @type {Stats} */ (stats) };
		}
	}

	/**
	 * Closes the watching unless a close already finished, which would reset
	 * the compiler state of a watching started after it.
	 * @param {ErrorCallback} callback signals when the watcher is closed
	 */
	_closeIfOpen(callback) {
		if (this.closed && !this._closeCallbacks) {
			callback(null);
			return;
		}
		this.close(callback);
	}

	/**
	 * Yields the stats of every build; a build error is thrown and closes the watching.
	 * Leaving the loop (`break`, `return`, a thrown error) closes the watching too.
	 * @returns {AsyncIterator<Stats, undefined>} the build results
	 */
	[Symbol.asyncIterator]() {
		if (!this._iterable) {
			throw new Error(
				"Watching with a handler can't be iterated, call compiler.watch(watchOptions) without one"
			);
		}
		return {
			next: () => {
				if (this.closed) {
					return Promise.resolve({ done: true, value: undefined });
				}
				const err = this._latestError;
				if (err) {
					this._latestError = undefined;
					this.close(() => {});
					return Promise.reject(err);
				}
				const result = this._latestResult;
				if (result) {
					this._latestResult = undefined;
					return Promise.resolve(result);
				}
				return new Promise((resolve, reject) => {
					this._pendingReads.push({ resolve, reject });
				});
			},
			return: () =>
				new Promise((resolve, reject) => {
					this._closeIfOpen((err) => {
						if (err) return reject(err);
						resolve({ done: true, value: undefined });
					});
				})
		};
	}
}

module.exports = Watching;
