/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Sergey Melyukov @smelukov
*/

"use strict";

const path = require("path");
const { SyncBailHook } = require("tapable");
const UnsafeOutputCleanWarning = require("../errors/UnsafeOutputCleanWarning");
const { dirname, join, relative } = require("../fs/fs");
const asyncLib = require("../util/async");
const createHooksRegistry = require("../util/createHooksRegistry");
const {
	QUERY_OR_FRAGMENT_DELIMITER_REGEXP,
	WINDOWS_ABS_PATH_REGEXP,
	getAssetFile,
	isOutsideDirectory
} = require("../util/identifier");
const memoize = require("../util/memoize");
const processAsyncTree = require("../util/processAsyncTree");

const getAllowOutside = memoize(() => require("./allowOutside"));
const getWebpackError = memoize(() => require("../errors/WebpackError"));

const posixDirname = path.posix.dirname;

const getMatchGlobCondition = memoize(
	() => require("../util/globUtils").matchGlobCondition
);

/** @import { CleanOptions, Output } from "../../declarations/WebpackOptions.js" */
/** @import { Schema } from "schema-utils" */
/** @import Compiler from "../Compiler.js" */
/** @import Compilation from "../Compilation.js" */
/** @import { Logger } from "../logging/Logger.js" */
/** @import { IStats, OutputFileSystem, StatsCallback } from "../fs/fs.js" */

/** @typedef {Map<string, number>} Assets */

const createCompilationHooks = () => ({
	/**
	 * When returning true the file/directory will be kept during cleaning, returning false will clean it and ignore the following plugins and config.
	 * @type {SyncBailHook<[string], boolean | void>}
	 * @since 5.20.0
	 */
	keep: new SyncBailHook(["ignore"])
});

/**
 * @typedef {ReturnType<typeof createCompilationHooks>} CleanPluginCompilationHooks
 */

/**
 * Defines the keep fn callback.
 * @callback KeepFn
 * @param {string} path path
 * @returns {boolean | undefined} true, if the path should be kept
 */

const _10sec = 10 * 1000;

/**
 * merge assets map 2 into map 1
 * @param {Assets} as1 assets
 * @param {Assets} as2 assets
 * @returns {void}
 */
const mergeAssets = (as1, as2) => {
	for (const [key, value1] of as2) {
		const value2 = as1.get(key);
		if (!value2 || value1 > value2) as1.set(key, value1);
	}
};

/** @typedef {Map<string, number>} CurrentAssets */

/**
 * Returns set of directory paths.
 * @param {CurrentAssets} assets current assets
 * @returns {Set<string>} Set of directory paths
 */
function getDirectories(assets) {
	/** @type {Set<string>} */
	const directories = new Set();
	/**
	 * Adds the provided filename to this object.
	 * @param {string} filename asset filename
	 */
	const addDirectory = (filename) => {
		directories.add(path.dirname(filename));
	};

	// get directories of assets
	for (const [asset] of assets) {
		addDirectory(asset);
	}
	// and all parent directories
	for (const directory of directories) {
		addDirectory(directory);
	}
	return directories;
}

/** @typedef {Set<string>} Diff */

// a file the emit writes aside before moving it into place, left by a build
// stopped in between; the only dot-file that is removed
const LEFTOVER_REGEXP = /^\.webpack-[0-9a-f]{16}\.tmp$/;

/**
 * Whether a file in the output is kept as a dot-file.
 * @param {string} file the file name
 * @returns {boolean} true, when it is a dot-file other than a leftover
 */
const isKeptDotFile = (file) =>
	file.startsWith(".") && !LEFTOVER_REGEXP.test(file);

/**
 * Returns diff to fs.
 * @param {OutputFileSystem} fs filesystem
 * @param {string} outputPath output path
 * @param {CurrentAssets} currentAssets filename of the current assets (must not start with .. or ., must only use / as path separator)
 * @param {LinkCheck} isLinked whether a directory is or lies behind a symbolic link
 * @param {(err?: Error | null, set?: Diff) => void} callback returns the filenames of the assets that shouldn't be there
 * @returns {void}
 */
const getDiffToFs = (fs, outputPath, currentAssets, isLinked, callback) => {
	const directories = getDirectories(currentAssets);
	/** @type {Diff} */
	const diff = new Set();
	asyncLib.eachLimit(
		directories,
		10,
		(directory, callback) => {
			isLinked(directory).then((linked) => {
				// what a link leads to is not the output, so it is not listed
				if (linked) return callback();
				/** @type {NonNullable<OutputFileSystem["readdir"]>} */
				(fs.readdir)(join(fs, outputPath, directory), (err, entries) => {
					if (err) {
						if (err.code === "ENOENT") return callback();
						if (err.code === "ENOTDIR") {
							diff.add(directory);
							return callback();
						}
						return callback(err);
					}
					for (const entry of /** @type {string[]} */ (entries)) {
						const file = entry;
						// dot-files are never removed, like the ones inside a removed directory
						if (isKeptDotFile(file)) continue;
						// Since path.normalize("./file") === path.normalize("file"),
						// return file directly when directory === "."
						const filename =
							directory && directory !== "." ? `${directory}/${file}` : file;
						if (!directories.has(filename) && !currentAssets.has(filename)) {
							diff.add(filename);
						}
					}
					callback();
				});
			});
		},
		/**
		 * @param {Error | null=} err error of the first failed directory
		 * @returns {void}
		 */
		(err) => {
			if (err) return callback(err);

			callback(null, diff);
		}
	);
};

/**
 * Gets diff to old assets.
 * @param {Assets} currentAssets assets list
 * @param {Assets} oldAssets old assets list
 * @returns {Diff} diff
 */
const getDiffToOldAssets = (currentAssets, oldAssets) => {
	/** @type {Diff} */
	const diff = new Set();
	const now = Date.now();
	for (const [asset, ts] of oldAssets) {
		if (ts >= now) continue;
		if (!currentAssets.has(asset)) diff.add(asset);
	}
	return diff;
};

/**
 * Processes the provided f.
 * @param {OutputFileSystem} fs filesystem
 * @param {string} filename path to file
 * @param {StatsCallback} callback callback for provided filename
 * @returns {void}
 */
const doStat = (fs, filename, callback) => {
	if ("lstat" in fs) {
		/** @type {NonNullable<OutputFileSystem["lstat"]>} */
		(fs.lstat)(filename, callback);
	} else {
		fs.stat(filename, callback);
	}
};

/** @typedef {(directory: string) => Promise<boolean>} LinkCheck */

/**
 * Creates a check whether a directory below the output path is a symbolic link or lies
 * behind one, so cleaning never reads or removes what a link leads to.
 * @param {OutputFileSystem} fs filesystem
 * @param {string} outputPath output path
 * @param {Logger} logger logger
 * @returns {LinkCheck} resolves true when the directory is or lies behind a link
 */
const createLinkCheck = (fs, outputPath, logger) => {
	/** @type {Map<string, Promise<boolean>>} */
	const results = new Map();
	let warned = false;
	/**
	 * Tells whether a path is a link, when the file system can tell.
	 * @param {string} file path
	 * @returns {Promise<boolean>} true when it is a link, or may be one
	 */
	const isLink = (file) =>
		new Promise((resolve) => {
			/**
			 * @param {NodeJS.ErrnoException} err error
			 * @returns {void}
			 */
			const resolveError = (err) =>
				// nothing is behind a missing path; an unreadable one is not trusted
				resolve(err.code !== "ENOENT" && err.code !== "ENOTDIR");
			if (fs.lstat) {
				fs.lstat(file, (err, stats) => {
					if (err) return resolveError(err);
					resolve(/** @type {IStats} */ (stats).isSymbolicLink());
				});
			} else if (fs.readlink) {
				fs.readlink(file, (err) => {
					if (!err) return resolve(true);
					// reading a path that is no link fails with EINVAL
					if (err.code === "EINVAL") return resolve(false);
					resolveError(err);
				});
			} else {
				if (!warned) {
					warned = true;
					logger.warn(
						"Directories below output.path are not cleaned, the output file system can't tell symbolic links (needs lstat or readlink)"
					);
				}
				resolve(true);
			}
		});
	/** @type {LinkCheck} */
	const isLinked = (directory) => {
		if (directory === "." || directory === "") return Promise.resolve(false);
		let result = results.get(directory);
		if (result === undefined) {
			result = isLinked(posixDirname(directory)).then(
				(linked) => linked || isLink(join(fs, outputPath, directory))
			);
			results.set(directory, result);
		}
		return result;
	};
	return isLinked;
};

/**
 * Gets where assets below a link out of the output path are written, when
 * `output.allowOutside` lets them be, so a stale one is removed like any outside file.
 * @param {OutputFileSystem} fs filesystem
 * @param {string} outputPath output path
 * @param {Output["allowOutside"]} allowOutside the option
 * @param {Map<string, boolean>} assets normalized asset names, whether each is a hot update
 * @param {LinkCheck} isLinked whether a directory is or lies behind a symbolic link
 * @param {(files: Map<string, boolean>) => void} callback the real paths written to, whether each is a hot update
 * @returns {void}
 */
const getLinkedOutsideFiles = (
	fs,
	outputPath,
	allowOutside,
	assets,
	isLinked,
	callback
) => {
	const { createRealOutsideResolver, isOutsideAllowed } = getAllowOutside();
	const resolveRealOutside = createRealOutsideResolver(
		fs,
		outputPath,
		allowOutside
	);
	/** @type {Map<string, boolean>} */
	const files = new Map();
	asyncLib.eachLimit(
		[...assets],
		10,
		([asset, hotUpdate], callback) => {
			isLinked(posixDirname(asset)).then((linked) => {
				if (!linked) return callback();
				const targetPath = join(fs, outputPath, asset);
				const directory = dirname(fs, targetPath);
				resolveRealOutside(directory, (realDirectory, realAllowed) => {
					if (realDirectory === undefined) return callback();
					const realPath = join(
						fs,
						realDirectory,
						relative(fs, directory, targetPath)
					);
					// the emit writes it with a warning when the option is unset
					if (
						allowOutside === undefined ||
						isOutsideAllowed(fs, realAllowed || allowOutside, realPath)
					) {
						files.set(realPath, hotUpdate);
					}
					callback();
				});
			});
		},
		() => callback(files)
	);
};

/**
 * Processes the provided f.
 * @param {OutputFileSystem} fs filesystem
 * @param {string} outputPath output path
 * @param {boolean} dry only log instead of fs modification
 * @param {Logger} logger logger
 * @param {Diff} diff filenames of the assets that shouldn't be there
 * @param {KeepFn} isKept check if the entry is ignored
 * @param {LinkCheck} isLinked whether a directory is or lies behind a symbolic link
 * @param {(err?: Error, assets?: Assets) => void} callback callback
 * @returns {void}
 */
const applyDiff = (
	fs,
	outputPath,
	dry,
	logger,
	diff,
	isKept,
	isLinked,
	callback
) => {
	/**
	 * Processes the provided msg.
	 * @param {string} msg message
	 */
	const log = (msg) => {
		if (dry) {
			logger.info(msg);
		} else {
			logger.log(msg);
		}
	};
	/** @typedef {{ type: "verify" | "check" | "unlink" | "rmdir", filename: string, parent: { remaining: number, job: Job } | undefined }} Job */
	/** @type {Job[]} */
	const jobs = Array.from(diff.keys(), (filename) => ({
		type: "verify",
		filename,
		parent: undefined
	}));
	/** @type {Assets} */
	const keptAssets = new Map();
	processAsyncTree(
		jobs,
		10,
		({ type, filename, parent }, push, callback) => {
			const path = join(fs, outputPath, filename);
			/**
			 * Describes how this handle error operation behaves.
			 * @param {Error & { code?: string }} err error
			 * @returns {void}
			 */
			const handleError = (err) => {
				/**
				 * Checks whether the file is already gone, removed by something else.
				 * @returns {Promise<boolean>} true when the file no longer exists
				 */
				const isAlreadyRemoved = () =>
					new Promise((resolve) => {
						if (err.code === "ENOENT") {
							resolve(true);
						} else if (err.code === "EPERM") {
							// https://github.com/isaacs/rimraf/blob/main/src/fix-eperm.ts#L37
							// fs.existsSync(path) === false https://github.com/webpack/webpack/actions/runs/15493412975/job/43624272783?pr=19586
							doStat(fs, path, (err) => {
								if (err) {
									resolve(err.code === "ENOENT");
								} else {
									resolve(false);
								}
							});
						} else {
							resolve(false);
						}
					});

				isAlreadyRemoved().then((isRemoved) => {
					if (isRemoved) {
						log(`${filename} was removed during cleaning by something else`);
						handleParent();
						return callback();
					}
					return callback(err);
				});
			};
			const handleParent = () => {
				if (parent && --parent.remaining === 0) push(parent.job);
			};
			switch (type) {
				// entries found inside a removed directory skip this, it is checked already
				case "verify":
					isLinked(posixDirname(filename)).then((linked) => {
						if (linked) {
							log(`${filename} will be kept (it is behind a symbolic link)`);
						} else {
							push({ type: "check", filename, parent });
						}
						callback();
					});
					break;
				case "check":
					if (isKept(filename)) {
						keptAssets.set(filename, 0);
						// do not decrement parent entry as we don't want to delete the parent
						log(`${filename} will be kept`);
						return process.nextTick(callback);
					}
					doStat(fs, path, (err, stats) => {
						if (err) return handleError(err);
						if (!(/** @type {IStats} */ (stats).isDirectory())) {
							push({
								type: "unlink",
								filename,
								parent
							});
							return callback();
						}

						const removeEntries = () => {
							/** @type {NonNullable<OutputFileSystem["readdir"]>} */
							(fs.readdir)(path, (err, _entries) => {
								if (err) return handleError(err);
								/** @type {Job} */
								const deleteJob = {
									type: "rmdir",
									filename,
									parent
								};
								const entries = /** @type {string[]} */ (_entries);
								if (entries.length === 0) {
									push(deleteJob);
								} else {
									const parentToken = {
										remaining: entries.length,
										job: deleteJob
									};
									for (const entry of entries) {
										const file = /** @type {string} */ (entry);
										if (isKeptDotFile(file)) {
											log(
												`${filename}/${file} will be kept (dot-files will never be removed)`
											);
											continue;
										}
										push({
											type: "check",
											filename: `${filename}/${file}`,
											parent: parentToken
										});
									}
								}
								return callback();
							});
						};
						// lstat saw a directory, not a link; stat follows links
						if (fs.lstat) return removeEntries();
						isLinked(filename).then((linked) => {
							if (linked) {
								log(`${filename} will be kept (it may be a symbolic link)`);
								return callback();
							}
							removeEntries();
						});
					});
					break;
				case "rmdir":
					log(`${filename} will be removed`);
					if (dry) {
						handleParent();
						return process.nextTick(callback);
					}
					if (!fs.rmdir) {
						logger.warn(
							`${filename} can't be removed because output file system doesn't support removing directories (rmdir)`
						);
						return process.nextTick(callback);
					}
					fs.rmdir(path, (err) => {
						if (err) return handleError(err);
						handleParent();
						callback();
					});
					break;
				case "unlink":
					log(`${filename} will be removed`);
					if (dry) {
						handleParent();
						return process.nextTick(callback);
					}
					if (!fs.unlink) {
						logger.warn(
							`${filename} can't be removed because output file system doesn't support removing files (rmdir)`
						);
						return process.nextTick(callback);
					}
					fs.unlink(path, (err) => {
						if (err) return handleError(err);
						handleParent();
						callback();
					});
					break;
			}
		},
		(err) => {
			if (err) return callback(err);
			callback(undefined, keptAssets);
		}
	);
};

/**
 * Removes files an earlier compilation emitted outside of `output.path` and this one does not, never a directory or a link.
 * @param {OutputFileSystem} fs output file system
 * @param {string} outputPath output path, `keep` sees each file relative to it
 * @param {boolean} dry only log what would be removed
 * @param {Logger} logger logger
 * @param {Set<string>} stale absolute paths of the files
 * @param {KeepFn} isKept whether to keep a file
 * @param {(err: Error | null | undefined, kept: Set<string>, links: Set<string>) => void} callback callback with the files kept, and the links, or files that may be ones, left alone
 */
const removeOutsideFiles = (
	fs,
	outputPath,
	dry,
	logger,
	stale,
	isKept,
	callback
) => {
	/** @type {Set<string>} */
	const kept = new Set();
	/** @type {Set<string>} */
	const links = new Set();
	asyncLib.eachLimit(
		stale,
		10,
		/**
		 * Removes one stale file.
		 * @param {string} file absolute path of the file
		 * @param {(err?: NodeJS.ErrnoException | null) => void} callback callback
		 * @returns {void}
		 */
		(file, callback) => {
			const filename = relative(fs, outputPath, file);
			if (isKept(filename)) {
				kept.add(file);
				return callback();
			}
			if (dry) {
				logger.info(`${filename} will be removed`);
				return callback();
			}
			if (!fs.unlink) {
				logger.warn(
					`${filename} can't be removed because output file system doesn't support removing files (unlink)`
				);
				kept.add(file);
				return callback();
			}
			/**
			 * Removes the file.
			 * @returns {void}
			 */
			const remove = () => {
				logger.log(`${filename} will be removed`);
				/** @type {NonNullable<OutputFileSystem["unlink"]>} */
				(fs.unlink)(file, (err) => {
					const code = err && err.code;
					callback(err && code !== "ENOENT" ? err : undefined);
				});
			};
			/**
			 * Leaves a link, or a file that may be one, alone: the emit refuses
			 * to write through one that leads where it may not.
			 * @returns {void}
			 */
			const leave = () => {
				links.add(file);
				callback();
			};
			if (fs.lstat) {
				return fs.lstat(file, (err, stats) => {
					if (err) return err.code === "ENOENT" ? callback() : leave();
					if (/** @type {IStats} */ (stats).isSymbolicLink()) return leave();
					remove();
				});
			}
			if (fs.readlink) {
				// reading a path that is no link fails with EINVAL
				return fs.readlink(file, (err) => {
					if (err && err.code === "EINVAL") return remove();
					if (err && err.code === "ENOENT") return callback();
					leave();
				});
			}
			leave();
		},
		(err) => callback(err, kept, links)
	);
};

const PLUGIN_NAME = "CleanPlugin";

class CleanPlugin {
	/** @param {CleanOptions} options options */
	constructor(options = {}) {
		/** @type {CleanOptions} */
		this.options = options;
	}

	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		compiler.hooks.validate.tap(PLUGIN_NAME, () => {
			compiler.validate(
				() => {
					const { definitions } = /** @type {Schema} */ (
						require("../../schemas/WebpackOptions.json")
					);

					return {
						definitions,
						oneOf: [{ $ref: "#/definitions/CleanOptions" }]
					};
				},
				this.options,
				{
					name: "Clean Plugin",
					baseDataPath: "options"
				},
				(options) =>
					require("../../schemas/plugins/output/CleanOptions.check")(options)
			);
		});

		const { keep } = this.options;

		/** @type {boolean} */
		const dry = this.options.dry || false;
		/** @type {KeepFn} */
		const keepFn =
			typeof keep === "function"
				? keep
				: typeof keep === "string"
					? (path) => path.startsWith(keep)
					: keep instanceof RegExp
						? (path) => keep.test(path)
						: typeof keep === "object"
							? (path) => getMatchGlobCondition()(keep, path)
							: () => false;

		// We assume that no external modification happens while the compiler is active
		// So we can store the old assets and only diff to them to avoid fs access on
		// incremental builds
		/** @type {undefined | Assets} */
		let oldAssets;
		// a client may request the last hot update only after the next build,
		// however long it takes, so it stays until a newer one is emitted
		/** @type {Set<string>} */
		let lastHotUpdateAssets = new Set();
		// only a set that was written replaces it, see the afterEmit tap
		/** @type {undefined | Set<string>} */
		let pendingHotUpdateAssets;
		// files emitted outside output.path where `output.allowOutside` allowed it;
		// never listed from disk, so a file webpack did not write there stays
		/** @type {Set<string>} */
		let outsideFiles = new Set();
		// Failed emissions never run their cleanup or retain the compilation.
		/** @type {WeakMap<Compilation, (callback: (err?: Error | null) => void) => void>} */
		const outsideCleanups = new WeakMap();
		// the last hot update set outside output.path, kept like the one inside
		/** @type {Set<string>} */
		let lastOutsideHotUpdates = new Set();

		compiler.hooks.afterEmit.tapAsync(
			{ name: PLUGIN_NAME, stage: -100 },
			(compilation, callback) => {
				if (pendingHotUpdateAssets) {
					lastHotUpdateAssets = pendingHotUpdateAssets;
					pendingHotUpdateAssets = undefined;
				}
				const clean = outsideCleanups.get(compilation);
				if (clean === undefined) return callback();
				outsideCleanups.delete(compilation);
				clean(callback);
			}
		);

		compiler.hooks.emit.tapAsync(
			{
				name: PLUGIN_NAME,
				stage: 100
			},
			(compilation, callback) => {
				const hooks = CleanPlugin.getCompilationHooks(compilation);
				const logger = compilation.getLogger(`webpack.${PLUGIN_NAME}`);
				const fs = /** @type {OutputFileSystem} */ (compiler.outputFileSystem);

				if (!fs.readdir) {
					return callback(
						new Error(
							`${PLUGIN_NAME}: Output filesystem doesn't support listing directories (readdir)`
						)
					);
				}

				/** @type {Assets} */
				const currentAssets = new Map();
				/** @type {Set<string>} */
				const hotUpdateAssets = new Set();
				const now = Date.now();
				/** @type {Map<string, boolean>} */
				const nestedAssets = new Map();
				for (const asset of Object.keys(compilation.assets)) {
					const normalizedAsset = getAssetFile(asset);
					if (normalizedAsset === undefined) continue;
					const assetInfo = compilation.assetsInfo.get(asset);
					const hotUpdate = Boolean(
						assetInfo && assetInfo.hotModuleReplacement
					);
					if (hotUpdate) {
						currentAssets.set(normalizedAsset, now + _10sec);
						hotUpdateAssets.add(normalizedAsset);
					} else {
						currentAssets.set(normalizedAsset, 0);
					}
					if (normalizedAsset.includes("/")) {
						nestedAssets.set(normalizedAsset, hotUpdate);
					}
				}

				// the retained set counts as emitted, so neither it nor its directory
				// is removed; with timestamp 0 it goes once a newer set replaces it
				for (const asset of lastHotUpdateAssets) {
					if (!currentAssets.has(asset)) currentAssets.set(asset, 0);
				}

				const outputPath = compilation.getPath(compiler.outputPath, {});
				const { allowOutside } = compilation.outputOptions;
				/** @type {Set<string>} */
				const currentOutsideFiles = new Set();
				/** @type {Set<string>} */
				const outsideHotUpdates = new Set();
				// unset, outside files are written with a warning, so they are cleaned too
				if (allowOutside !== false) {
					const { isOutsideAllowed } = getAllowOutside();
					for (const asset of Object.keys(compilation.assets)) {
						const end = asset.search(QUERY_OR_FRAGMENT_DELIMITER_REGEXP);
						const file = end >= 0 ? asset.slice(0, end) : asset;
						const targetPath = WINDOWS_ABS_PATH_REGEXP.test(file)
							? file
							: join(fs, outputPath, file);
						if (
							isOutsideDirectory(relative(fs, outputPath, targetPath)) &&
							(allowOutside === undefined ||
								isOutsideAllowed(fs, allowOutside, targetPath))
						) {
							currentOutsideFiles.add(targetPath);
							const assetInfo = compilation.assetsInfo.get(asset);
							if (assetInfo && assetInfo.hotModuleReplacement) {
								outsideHotUpdates.add(targetPath);
							}
						}
					}
				}
				// keeping files says the directory holds others on purpose
				if (
					keep === undefined &&
					!hooks.keep.isUsed() &&
					!isOutsideDirectory(relative(fs, outputPath, compiler.context))
				) {
					compilation.warnings.push(
						new UnsafeOutputCleanWarning(outputPath, compiler.context)
					);
					return callback();
				}
				const isLinked = createLinkCheck(fs, outputPath, logger);

				/**
				 * Checks whether this clean plugin is kept.
				 * @param {string} path path
				 * @returns {boolean | undefined} true, if needs to be kept
				 */
				const isKept = (path) => {
					const result = hooks.keep.call(path);
					if (result !== undefined) return result;
					return keepFn(path);
				};

				/**
				 * Processes the provided err.
				 * @param {(Error | null)=} err err
				 * @param {Diff=} diff diff
				 */
				const diffCallback = (err, diff) => {
					if (err) {
						oldAssets = undefined;
						callback(err);
						return;
					}
					const removed = /** @type {Diff} */ (diff);
					applyDiff(
						fs,
						outputPath,
						dry,
						logger,
						removed,
						isKept,
						isLinked,
						(err, keptAssets) => {
							if (err) {
								oldAssets = undefined;
							} else {
								if (oldAssets) {
									// a removed entry is gone for good; tracking it would
									// stat it again on every later build
									if (!dry) {
										for (const asset of removed) oldAssets.delete(asset);
									}
									mergeAssets(currentAssets, oldAssets);
								}
								oldAssets = currentAssets;
								if (keptAssets) mergeAssets(oldAssets, keptAssets);
								pendingHotUpdateAssets =
									hotUpdateAssets.size > 0 ? hotUpdateAssets : undefined;
							}
							callback(err);
						}
					);
				};

				outsideCleanups.set(compilation, (callback) => {
					/**
					 * Cleans once the emitted links reveal the files' actual destinations.
					 * @returns {void}
					 */
					const clean = () => {
						// Keep the previous hot update until the build after its replacement.
						for (const file of lastOutsideHotUpdates) {
							currentOutsideFiles.add(file);
						}
						if (outsideHotUpdates.size > 0) {
							lastOutsideHotUpdates = outsideHotUpdates;
						}
						/** @type {Set<string>} */
						const stale = new Set();
						for (const file of outsideFiles) {
							if (!currentOutsideFiles.has(file)) stale.add(file);
						}
						if (stale.size === 0) {
							outsideFiles = currentOutsideFiles;
							return callback();
						}
						removeOutsideFiles(
							fs,
							outputPath,
							dry,
							logger,
							stale,
							isKept,
							(err, kept, links) => {
								if (!err && allowOutside === undefined && !dry) {
									for (const file of stale) {
										if (kept.has(file) || links.has(file)) continue;
										compilation.warnings.push(
											new (getWebpackError())(
												`Removed '${file}', which an earlier build wrote outside of output.path (${outputPath}). Writing there becomes an error with experiments.futureDefaults and in the next major version; allow the directory with output.allowOutside.`
											)
										);
									}
								}
								for (const file of kept) currentOutsideFiles.add(file);
								// Writes succeeded: keep their paths even when a removal failed.
								if (dry || err) {
									for (const file of stale) currentOutsideFiles.add(file);
								}
								outsideFiles = currentOutsideFiles;
								callback(err);
							}
						);
					};
					if (
						allowOutside === false ||
						nestedAssets.size === 0 ||
						!fs.realpath ||
						(!fs.lstat && !fs.readlink)
					) {
						return clean();
					}
					getLinkedOutsideFiles(
						fs,
						outputPath,
						allowOutside,
						nestedAssets,
						createLinkCheck(fs, outputPath, logger),
						(files) => {
							for (const [file, hotUpdate] of files) {
								currentOutsideFiles.add(file);
								if (hotUpdate) outsideHotUpdates.add(file);
							}
							clean();
						}
					);
				});
				if (oldAssets) {
					diffCallback(null, getDiffToOldAssets(currentAssets, oldAssets));
				} else {
					getDiffToFs(fs, outputPath, currentAssets, isLinked, diffCallback);
				}
			}
		);
	}
}

CleanPlugin.getCompilationHooks = createHooksRegistry(createCompilationHooks);

module.exports = CleanPlugin;
