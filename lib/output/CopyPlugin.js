/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { SyncBailHook } = require("tapable");
const { RawSource } = require("webpack-sources");
const Compilation = require("../Compilation");
const CopyFailedError = require("../errors/CopyFailedError");
const EmptyCopyPatternWarning = require("../errors/EmptyCopyPatternWarning");
const WebpackError = require("../errors/WebpackError");
const { PERMISSIONS_MASK, dirname, join } = require("../fs/fs");
const asyncLib = require("../util/async");
const createHash = require("../util/createHash");
const createHooksRegistry = require("../util/createHooksRegistry");
const {
	escapeGlobPattern,
	expandGlobstarParents,
	expandPathGlobBraces,
	extractGlobBaseDir,
	globMatchNormalizedWithExplicitDot,
	globMatchWithOptions,
	globParentDepth,
	normalizePathSeparators,
	normalizePathSeparatorsForPath,
	optimizeGlobSegments,
	unescapeGlobPath
} = require("../util/globUtils");
const {
	ABSOLUTE_PATH_REGEXP,
	WINDOWS_ABS_PATH_REGEXP,
	escapeResourcePath,
	isOutsideDirectory,
	toFilenameSafeName
} = require("../util/identifier");
const { path } = require("../util/path");
const { isOutsideAllowed } = require("./allowOutside");

const createCompilationHooks = () => ({
	/**
	 * Answers whether a path is copied, ahead of `globOptions.ignore`: true never copies it, false copies it whatever `globOptions.ignore` says, and nothing leaves the decision to webpack. A directory has to be answered as well as the files below it, because one that is ignored is never walked.
	 * @type {SyncBailHook<[string], boolean | void>}
	 * @since 5.112.0
	 */
	ignore: new SyncBailHook(["path"])
});

/**
 * @typedef {ReturnType<typeof createCompilationHooks>} CopyPluginCompilationHooks
 */

/** @import { CopyGlobOptions, CopyObjectPattern, CopyOptions, CopyPattern } from "../../declarations/WebpackOptions.js" */
/** @import Compiler from "../Compiler.js" */
/** @import { AssetInfo, AssetSymlink, AssetTimestamps, PathData } from "../Compilation.js" */
/** @import CacheFacade from "../cache/CacheFacade.js" */
/** @typedef {InstanceType<typeof import("../fs/FileSystemInfo.js").Snapshot>} Snapshot */
/** @import { Logger } from "../logging/Logger.js" */
/** @import { Dirent, InputFileSystem, IStats, JsonObject, OutputFileSystem } from "../fs/fs.js" */
/** @import { GlobMatchOptions } from "../util/globUtils.js" */
/** @import { Source } from "webpack-sources" */

/**
 * @callback CopyFilenameFunction
 * @param {PathData} pathData path data of the copied file
 * @param {AssetInfo=} assetInfo asset info
 * @returns {string} filename of the copied file, relative to `to`
 */

/**
 * @callback CopyTransform
 * @param {Buffer} content content of the file
 * @param {string} absoluteFilename absolute path of the file
 * @returns {string | Buffer | Promise<string | Buffer>} content of the asset
 */

/** @typedef {JsonObject} CopyTransformCacheKeys */

/**
 * @callback CopyTransformCacheKeysFunction
 * @param {CopyTransformCacheKeys} defaultKeys keys the result is cached under by default
 * @param {string} absoluteFilename absolute path of the file
 * @returns {CopyTransformCacheKeys | Promise<CopyTransformCacheKeys>} keys the result is also cached under
 */

/**
 * What every callback of a pattern other than `filename` and `transform` reads
 * the file from. `filename` takes webpack's own `(pathData, assetInfo)` instead,
 * as it is a filename template like any other in the configuration.
 * @typedef {object} CopiedFileData
 * @property {string} absoluteFilename absolute path of the source file
 * @property {string} sourceFilename path of the source file, relative to the compiler context
 * @property {string} filename path of the copied file, relative to `to`
 */

/**
 * @callback CopyToFunction
 * @param {CopiedFileData} file the copied file
 * @returns {string} directory the file is copied to, relative to `output.path`
 */

/**
 * @callback CopyInfoFunction
 * @param {CopiedFileData} file the copied file
 * @returns {AssetInfo} asset info of the copied file
 */

/** @typedef {"dir" | "file" | "glob"} TypeOfFrom */
/** @typedef {{ source: Source, snapshot: Snapshot }} CacheEntry */

/**
 * @typedef {object} PreparedCopyFile
 * @property {string} absoluteFilename absolute path of the source file
 * @property {string} sourceFilename path of the source file, relative to the compiler context
 * @property {CopyObjectPattern} pattern pattern which copies the file
 * @property {string} base directory the file is copied relative to
 * @property {number} index index of the pattern
 * @property {Source} source content of the asset
 * @property {AssetSymlink | undefined} symlink symlink copied as an asset
 * @property {AssetTimestamps | undefined} timestamps source file timestamps
 * @property {number | undefined} mode source file permissions
 * @property {string | undefined} contentHash content hash used by filename templates
 */

/**
 * @typedef {object} CopiedFile
 * @property {string} absoluteFilename absolute path of the source file
 * @property {string} sourceFilename path of the source file, relative to the compiler context
 * @property {string} filename path of the asset, relative to `output.path`
 * @property {Source} source content of the asset
 * @property {AssetInfo} info asset info
 */

/** @typedef {{ files: PreparedCopyFile[], errors: WebpackError[], warnings: WebpackError[] }} CopiedPattern */

/**
 * @typedef {object} IgnoreMatcher
 * @property {(normalizedPath: string) => boolean} file whether a file is not copied
 * @property {(normalizedPath: string) => boolean} directory whether a directory is not walked at all
 */

/**
 * @typedef {object} WalkOptions
 * @property {InputFileSystem} fs input file system
 * @property {boolean} followSymlinks whether a symlink is resolved rather than copied as a link
 * @property {IgnoreMatcher} ignore what is not copied
 * @property {Set<string>} links absolute paths of the symlinks copied as links, filled by the walk
 */

/**
 * @typedef {object} DirectoryNode
 * @property {string} realPath real path of the directory
 * @property {DirectoryNode | undefined} parent the directory the walk entered it from
 */

/**
 * @typedef {object} DepthLimit
 * @property {string} base absolute path of the directory `deep` counts from
 * @property {number} deep how many levels below the base are read
 */

/**
 * @typedef {object} ParentGlob
 * @property {string} directory absolute path of a directory the segments up to the last `..` reach
 * @property {string} rest glob segments after the last `..`
 */

/**
 * @typedef {object} ResolvedFrom
 * @property {string} from the `from` as the user wrote it
 * @property {TypeOfFrom} typeOfFrom what it names
 * @property {string} glob absolute glob it resolved to
 * @property {string} base directory the glob is anchored on
 * @property {boolean} climbs whether a `**` followed by `..` lifted the base above the directory `from` names
 * @property {string[]} entries absolute paths of the files it reaches
 */

/**
 * @typedef {object} NormalizedPattern
 * @property {CopyObjectPattern} pattern the pattern as the user wrote it
 * @property {string} base directory the copied paths are relative to
 * @property {number} index index of the pattern
 * @property {Set<string>} links absolute paths of the files copied as symbolic links
 */

const PLUGIN_NAME = "CopyPlugin";

// keeps the directory structure below `from`, as `publicDir` copies do
const DEFAULT_FILENAME = "[path][base]";

/**
 * Whether a copied asset lands outside `output.path`, which is the directory
 * the compiler joins its name onto.
 * @param {string} filename name of the copied asset
 * @returns {boolean} whether the name leaves the output directory
 */
const escapesOutputPath = (filename) =>
	ABSOLUTE_PATH_REGEXP.test(filename) ||
	isOutsideDirectory(path.posix.normalize(filename));
const FILE_CONCURRENCY = 100;
const PATTERN_CONCURRENCY = 2;
const DIRECTORY_CONCURRENCY = 20;

/**
 * @template T
 * @template R
 * @param {T[]} items items
 * @param {number} limit maximum number of items processed at the same time
 * @param {(item: T) => Promise<R>} fn processor
 * @returns {Promise<R[]>} results, in the order of the items
 */
const mapLimit = (items, limit, fn) =>
	new Promise((resolve, reject) => {
		asyncLib.mapLimit(
			items,
			limit,
			(item, callback) => {
				fn(item).then((result) => callback(null, result), callback);
			},
			/**
			 * @param {Error | null=} err rejection reason of the first failed item
			 * @param {R[]=} results result per item
			 * @returns {void}
			 */
			(err, results) => {
				if (err) return reject(err);
				resolve(/** @type {R[]} */ (results));
			}
		);
	});

/**
 * @param {InputFileSystem} fs input file system
 * @param {string} filePath path
 * @returns {Promise<IStats | undefined>} stats, undefined when the path does not exist
 */
const stat = (fs, filePath) =>
	new Promise((resolve, reject) => {
		fs.stat(filePath, (err, stats) => {
			if (err) {
				if (err.code === "ENOENT" || err.code === "ENOTDIR") {
					return resolve(undefined);
				}
				return reject(err);
			}
			resolve(/** @type {IStats} */ (stats));
		});
	});

/**
 * Answers whether the path is a symbolic link itself rather than what one points at.
 * @param {InputFileSystem} fs input file system
 * @param {string} filePath path
 * @returns {Promise<boolean>} true when it is a symbolic link
 */
const isSymbolicLink = (fs, filePath) =>
	new Promise((resolve, reject) => {
		// a file system without it reports what the link points at, which is the
		// behavior this answer then leaves in place
		if (!fs.lstat) {
			resolve(false);
			return;
		}
		fs.lstat(filePath, (err, stats) => {
			if (err) {
				if (err.code === "ENOENT" || err.code === "ENOTDIR") {
					return resolve(false);
				}
				return reject(err);
			}
			resolve(/** @type {IStats} */ (stats).isSymbolicLink());
		});
	});

/**
 * @param {InputFileSystem} fs input file system
 * @param {string} filePath path
 * @returns {Promise<Buffer>} content of the file
 */
const readFile = (fs, filePath) =>
	new Promise((resolve, reject) => {
		fs.readFile(filePath, (err, content) => {
			if (err) return reject(err);
			resolve(/** @type {Buffer} */ (content));
		});
	});

/**
 * Reads the directory with the type of each entry, which is what lets the walk
 * classify an entry without a stat of its own.
 * @param {InputFileSystem} fs input file system
 * @param {string} directory path
 * @returns {Promise<Dirent[]>} entries of the directory, empty when it does not exist
 */
const readDirectory = (fs, directory) =>
	new Promise((resolve, reject) => {
		fs.readdir(directory, { withFileTypes: true }, (err, entries) => {
			if (err) {
				if (err.code === "ENOENT" || err.code === "ENOTDIR") return resolve([]);
				return reject(err);
			}
			resolve(/** @type {Dirent[]} */ (entries));
		});
	});

/**
 * @param {InputFileSystem} fs input file system
 * @param {string} directory path
 * @returns {Promise<string>} real path of the directory, the path itself when it can't be resolved
 */
const realpath = (fs, directory) =>
	new Promise((resolve) => {
		if (!fs.realpath) {
			resolve(directory);
			return;
		}
		fs.realpath(directory, (err, realPath) => {
			resolve(err ? directory : /** @type {string} */ (realPath));
		});
	});

/**
 * @param {InputFileSystem} fs input file system
 * @param {string} filePath path of the symbolic link
 * @returns {Promise<string | undefined>} what it points at, undefined when it cannot be read
 */
const readLink = (fs, filePath) =>
	new Promise((resolve) => {
		fs.readlink(filePath, (err, target) => {
			resolve(err ? undefined : String(target));
		});
	});

/**
 * @param {WalkOptions} options options of the walk
 * @param {string} directory absolute path of the directory
 * @param {DirectoryNode} node real path of the directory and of those the walk entered it from, guarding against cycles
 * @param {number} maxDepth how many directories below this one can still hold a match
 * @returns {Promise<string[]>} absolute paths of the files below it, in a stable order
 */
const walkDirectory = async (options, directory, node, maxDepth) => {
	const { fs, followSymlinks, ignore, links } = options;
	// sorted so that the copied assets keep a stable order
	const entries = (await readDirectory(fs, directory)).sort((a, b) =>
		a.name < b.name ? -1 : a.name > b.name ? 1 : 0
	);
	const results = await mapLimit(
		entries,
		DIRECTORY_CONCURRENCY,
		async (entry) => {
			const filePath = join(fs, directory, entry.name);
			const normalizedPath = normalizePathSeparatorsForPath(filePath);
			const isSymlink = entry.isSymbolicLink();
			// the link itself is what is copied, so neither its target nor what is
			// below it is read
			if (isSymlink && !followSymlinks) {
				if (ignore.file(normalizedPath)) return [];
				links.add(filePath);
				return [filePath];
			}
			// a symlink reports neither file nor directory, so it alone pays for a
			// stat, and it alone can lead back to a directory the walk entered
			const stats = isSymlink ? await stat(fs, filePath) : entry;
			// the target is gone, or is neither a file nor a directory
			if (stats === undefined) return [];
			if (stats.isFile()) {
				return ignore.file(normalizedPath) ? [] : [filePath];
			}
			if (!stats.isDirectory() || maxDepth === 0) return [];
			// an ignored directory is not listed at all, which is what makes an
			// `ignore` naming one cheaper than dropping its files afterwards
			if (ignore.directory(normalizedPath)) return [];
			const realPath = isSymlink
				? await realpath(fs, filePath)
				: join(fs, node.realPath, entry.name);
			// as `fs.globSync`, each link to a directory is a path of its own, and
			// only one back up its own branch is a cycle
			if (isSymlink && leadsBack(fs, node, realPath)) return [];
			return walkDirectory(
				options,
				filePath,
				{ realPath, parent: node },
				maxDepth - 1
			);
		}
	);
	/** @type {string[]} */
	const files = [];
	for (const result of results) {
		for (const file of result) files.push(file);
	}
	return files;
};

/**
 * @param {WalkOptions} options options of the walk
 * @param {string} base absolute path of the directory the glob is anchored on
 * @param {number} maxDepth how many directories below it can still hold a match
 * @returns {Promise<string[]>} absolute paths of the files below it, in a stable order
 */
const walkBase = async (options, base, maxDepth) =>
	walkDirectory(
		options,
		base,
		{
			// only a followed link can lead back, so only then is it read
			realPath: options.followSymlinks
				? await realpath(options.fs, base)
				: base,
			parent: undefined
		},
		maxDepth
	);

/**
 * Resolves each `**` followed by `..` against the directories a walk reaches on disk.
 * @param {WalkOptions} options options of the walk
 * @param {string} literalBase absolute path of the directory the glob names literally
 * @param {string[]} segments glob segments below the literal base
 * @param {GlobMatchOptions} matchOptions options the glob is matched with
 * @param {DepthLimit=} limit how deep a match can sit
 * @returns {Promise<ParentGlob[]>} each directory reached, with the glob matched below it
 */
const resolveParentGlobs = async (
	options,
	literalBase,
	segments,
	matchOptions,
	limit
) => {
	const alternatives = expandPathGlobBraces(segments.join("/"));
	// as `fs.globSync`, a `**/..` two names follow is rewritten before the walk,
	// whether `**` enters a directory or not
	const globs = alternatives && expandGlobstarParents(alternatives);
	/** @type {ParentGlob[]} */
	const parentGlobs = [];
	if (globs === null) return parentGlobs;
	for (const alternative of globs) {
		// only `**/..` reads the disk; `<name>/..` folds as minimatch folds it
		const parts = optimizeGlobSegments(alternative.split("/"));
		const parents = parts.lastIndexOf("..") + 1;
		const rest = optimizeGlobSegments(parts.slice(parents)).join("/");
		// a glob ending in `..` names directories, which are not copied
		if (rest === "") continue;
		const directories = await resolveDirectories(
			options,
			literalBase,
			parts.slice(0, parents),
			matchOptions,
			limit
		);
		for (const directory of directories) parentGlobs.push({ directory, rest });
	}
	return parentGlobs;
};

/**
 * @param {InputFileSystem} fs input file system
 * @param {Set<string>} directories absolute paths of the directories a glob starting with `**` is walked from
 * @param {string} directory absolute path of one of them
 * @param {GlobMatchOptions} matchOptions options the glob is matched with
 * @returns {boolean} true, when the walk from one of its ancestors reaches all below it
 */
const isCoveredByAncestor = (fs, directories, directory, matchOptions) => {
	let child = directory;
	let parent = dirname(fs, child);
	while (parent !== child) {
		// `**` does not enter a dot directory the glob has to name
		if (
			matchOptions.requireLiteralLeadingDot &&
			path.basename(child).startsWith(".")
		) {
			return false;
		}
		if (directories.has(parent)) return true;
		child = parent;
		parent = dirname(fs, child);
	}
	return false;
};

/**
 * Walks a glob holding `..` from each directory its segments up to the last `..`
 * reach on disk, and matches the rest of the glob there.
 * @param {WalkOptions} options options of the walk
 * @param {string} base absolute path of the directory the copied paths are relative to
 * @param {string} literalBase absolute path of the directory the glob names literally
 * @param {string[]} segments glob segments below the literal base
 * @param {number | undefined} deep how many levels below the base are read
 * @param {GlobMatchOptions} matchOptions options the glob is matched with
 * @returns {Promise<string[]>} absolute paths of the files the glob matches
 */
const walkParents = async (
	options,
	base,
	literalBase,
	segments,
	deep,
	matchOptions
) => {
	const parentGlobs = await resolveParentGlobs(
		options,
		literalBase,
		segments,
		matchOptions,
		deep === undefined ? undefined : { base, deep }
	);
	/** @type {{ directory: string, rest: string, maxDepth: number }[]} */
	const walks = [];
	// the directories each rest starting with `**` is walked from
	/** @type {Map<string, Set<string>>} */
	const globstarWalks = new Map();
	for (const { directory, rest } of parentGlobs) {
		if (options.ignore.directory(normalizePathSeparatorsForPath(directory))) {
			continue;
		}
		const restSegments = rest.split("/");
		const restDepth = restSegments.includes("**")
			? Number.POSITIVE_INFINITY
			: restSegments.length - 1;
		// `deep` counts the levels below the base the copied paths start from
		const below = path.relative(base, directory);
		const level = below === "" ? 0 : below.split(path.sep).length;
		const maxDepth =
			deep === undefined ? restDepth : Math.min(restDepth, deep - 1 - level);
		if (maxDepth < 0) continue;
		walks.push({ directory, rest, maxDepth });
		if (restSegments[0] !== "**") continue;
		const directories = globstarWalks.get(rest);
		if (directories === undefined) {
			globstarWalks.set(rest, new Set([directory]));
		} else {
			directories.add(directory);
		}
	}
	/** @type {Set<string>} */
	const files = new Set();
	for (const { directory, rest, maxDepth } of walks) {
		const directories = globstarWalks.get(rest);
		// a leading `**` matches below an ancestor whatever it matches below this
		// one, so walking both would read the same subtree once per ancestor
		if (
			directories !== undefined &&
			isCoveredByAncestor(options.fs, directories, directory, matchOptions)
		) {
			continue;
		}
		const normalizedDirectory = normalizePathSeparatorsForPath(directory);
		const glob = path.posix.join(escapeGlobPattern(normalizedDirectory), rest);
		for (const filePath of await walkBase(options, directory, maxDepth)) {
			if (
				globMatchNormalizedWithExplicitDot(
					glob,
					normalizePathSeparatorsForPath(filePath),
					normalizedDirectory,
					matchOptions
				)
			) {
				files.add(filePath);
			}
		}
	}
	return [...files];
};

/**
 * @param {string[]} segments glob segments
 * @returns {boolean} true, when a segment or one of its brace alternatives is `..`
 */
const holdsParentSegment = (segments) => {
	if (segments.includes("..")) return true;
	const glob = segments.join("/");
	if (!glob.includes("{")) return false;
	// `{.,x}.` is `..` once expanded, which `fs.globSync` climbs as well
	const alternatives = expandPathGlobBraces(glob);
	return (
		alternatives !== null &&
		alternatives.some((alternative) => alternative.split("/").includes(".."))
	);
};

/**
 * @param {InputFileSystem} fs input file system
 * @param {DirectoryNode} node the directory a symlink sits in
 * @param {string} realPath real path the symlink leads to
 * @returns {boolean} true, when it leads back to a directory the walk entered it from, or to one above where the walk started
 */
const leadsBack = (fs, node, realPath) => {
	let current = node;
	while (current.parent !== undefined) {
		if (current.realPath === realPath) return true;
		current = current.parent;
	}
	// a link up to a directory above the start would walk the start again
	for (let directory = current.realPath; ;) {
		if (directory === realPath) return true;
		const parent = dirname(fs, directory);
		if (parent === directory) return false;
		directory = parent;
	}
};

/**
 * Whether `fs.globSync` would exclude a directory on its way down to it.
 * @param {InputFileSystem} fs input file system
 * @param {IgnoreMatcher} ignore what is not copied
 * @param {string} context absolute path of the directory the globs are resolved from
 * @param {string} directory absolute path of the directory
 * @returns {boolean} true, when it or a directory above it, up to the context, is ignored
 */
const isWithinIgnored = (fs, ignore, context, directory) => {
	for (let current = directory; ;) {
		if (ignore.directory(normalizePathSeparatorsForPath(current))) return true;
		if (current === context) return false;
		const parent = dirname(fs, current);
		if (parent === current) return false;
		current = parent;
	}
};

/**
 * Lists the directories below each given one whose name matches a glob segment.
 * @param {WalkOptions} options options of the walk
 * @param {string[]} directories absolute paths of the directories to list
 * @param {string} segment glob segment the names are matched against
 * @param {GlobMatchOptions} matchOptions options the glob is matched with
 * @param {Map<string, DirectoryNode>=} ancestry the directories `**` entered so far, keyed by path, guarding against symlink cycles
 * @param {Set<string>=} cycles filled with the matching symlinks leading back up their branch, which are not entered
 * @returns {Promise<string[]>} absolute paths of the matching directories
 */
const listMatchingDirectories = async (
	options,
	directories,
	segment,
	matchOptions,
	ancestry,
	cycles
) => {
	const { fs, followSymlinks } = options;
	const results = await mapLimit(
		directories,
		DIRECTORY_CONCURRENCY,
		async (directory) => {
			const normalizedDirectory = normalizePathSeparatorsForPath(directory);
			const glob = path.posix.join(
				escapeGlobPattern(normalizedDirectory),
				segment
			);
			const entries = await readDirectory(fs, directory);
			/** @type {string[]} */
			const matches = [];
			for (const entry of entries) {
				const isSymlink = entry.isSymbolicLink();
				if (!entry.isDirectory() && !(isSymlink && followSymlinks)) continue;
				const filePath = join(fs, directory, entry.name);
				const normalizedPath = normalizePathSeparatorsForPath(filePath);
				if (
					!globMatchNormalizedWithExplicitDot(
						glob,
						normalizedPath,
						normalizedDirectory,
						matchOptions
					)
				) {
					continue;
				}
				if (isSymlink) {
					const stats = await stat(fs, filePath);
					if (stats === undefined || !stats.isDirectory()) continue;
				}
				if (ancestry !== undefined) {
					const parent = /** @type {DirectoryNode} */ (ancestry.get(directory));
					const realPath = isSymlink
						? await realpath(fs, filePath)
						: join(fs, parent.realPath, entry.name);
					// only a link back up its own branch is a cycle, so two links to
					// one directory each still lead back to their own parent
					if (isSymlink && leadsBack(fs, parent, realPath)) {
						if (cycles !== undefined) cycles.add(filePath);
						continue;
					}
					ancestry.set(filePath, { realPath, parent });
				}
				matches.push(filePath);
			}
			return matches;
		}
	);
	/** @type {string[]} */
	const matches = [];
	for (const result of results) {
		for (const match of result) matches.push(match);
	}
	return matches;
};

/**
 * Resolves glob segments against the disk, as a walk reads them: `..` leaves a
 * directory `**` entered, so `**` climbs only out of directories that exist.
 * @param {WalkOptions} options options of the walk
 * @param {string} start absolute path of the directory the segments start in
 * @param {string[]} segments glob segments without braces, `<name>/..` folded
 * @param {GlobMatchOptions} matchOptions options the glob is matched with
 * @param {DepthLimit=} limit how deep a match can sit
 * @returns {Promise<string[]>} absolute paths of the directories the segments reach
 */
const resolveDirectories = async (
	options,
	start,
	segments,
	matchOptions,
	limit
) => {
	const { fs } = options;
	// `**` matches no directory only inside one that exists
	const startStats = await stat(fs, start);
	if (startStats === undefined || !startStats.isDirectory()) return [];
	/** @type {number[]} */
	const parentsAfter = [];
	let parents = 0;
	for (let index = segments.length - 1; index >= 0; index--) {
		parentsAfter[index] = parents;
		if (segments[index] === "..") parents++;
	}
	/**
	 * @param {number} index index of the segment the entries are matched against
	 * @returns {(directory: string) => boolean} whether a directory is listed
	 */
	const isListed = (index) => (directory) => {
		// as `fs.globSync` with `exclude`, an ignored directory still matches, so
		// `..` climbs out of it, but nothing below it is read
		if (options.ignore.directory(normalizePathSeparatorsForPath(directory))) {
			return false;
		}
		if (limit === undefined) return true;
		const below = path.relative(limit.base, directory);
		const level = below === "" ? 0 : below.split(path.sep).length;
		// each `..` after the segment lifts what it lists one level back up
		return level + 1 - parentsAfter[index] < limit.deep;
	};
	let directories = [start];
	for (let index = 0; index < segments.length; index++) {
		const segment = segments[index];
		if (segment === "" || segment === ".") continue;
		if (segment === "..") {
			directories = directories.map((directory) => dirname(fs, directory));
		} else if (segment === "**") {
			// `**` matches no directory too
			const reached = new Set(directories);
			/** @type {Map<string, DirectoryNode>} */
			const ancestry = new Map();
			const realPaths = await Promise.all(
				directories.map((directory) => realpath(fs, directory))
			);
			for (let i = 0; i < directories.length; i++) {
				ancestry.set(directories[i], {
					realPath: realPaths[i],
					parent: undefined
				});
			}
			let listed = directories.filter(isListed(index));
			/** @type {Set<string>} */
			const cycles = new Set();
			while (listed.length > 0) {
				const pending = await listMatchingDirectories(
					options,
					listed,
					"*",
					matchOptions,
					ancestry,
					cycles
				);
				for (const directory of pending) reached.add(directory);
				listed = pending.filter(isListed(index));
			}
			if (segments[index + 1] === "..") {
				// `deep` stops `**` listing a directory, not `..` climbing out of it
				const unlisted = await listMatchingDirectories(
					options,
					directories.filter(
						(directory) =>
							!isListed(index)(directory) &&
							!options.ignore.directory(
								normalizePathSeparatorsForPath(directory)
							)
					),
					"*",
					matchOptions
				);
				// as `fs.globSync`, `..` leaves a link `**` matches but does not enter
				for (const link of cycles) reached.add(link);
				/** @type {Set<string>} */
				const holders = new Set();
				for (const directory of [...reached, ...unlisted]) {
					holders.add(dirname(fs, directory));
				}
				// `**` matches no directory before a `..` only where it enters one,
				// so `..` climbs out of no directory without one
				for (const directory of directories) {
					if (!holders.has(directory)) reached.delete(directory);
				}
			}
			directories = [...reached];
		} else {
			directories = await listMatchingDirectories(
				options,
				directories.filter(isListed(index)),
				segment,
				matchOptions
			);
		}
		directories = [...new Set(directories)];
		if (directories.length === 0) break;
	}
	return directories.sort();
};

/**
 * @returns {boolean} false, as nothing is ignored
 */
const notIgnored = () => false;

/** @type {IgnoreMatcher} */
const NOTHING_IGNORED = { file: notIgnored, directory: notIgnored };

/**
 * Puts the `ignore` hook ahead of `globOptions.ignore`, so a plugin can overrule it either way.
 * @param {CopyPluginCompilationHooks} hooks the compilation's copy hooks
 * @param {IgnoreMatcher} ignore what `globOptions.ignore` does not copy
 * @returns {IgnoreMatcher} the one answer for a path
 */
const createIgnoreMatcher = (hooks, ignore) => {
	/**
	 * @param {(normalizedPath: string) => boolean} byGlobOptions what `globOptions.ignore` says
	 * @returns {(normalizedPath: string) => boolean} what the copy does
	 */
	const answer = (byGlobOptions) => (normalizedPath) => {
		const decision = hooks.ignore.call(normalizedPath);
		if (decision !== undefined) return decision;
		return byGlobOptions(normalizedPath);
	};
	return { file: answer(ignore.file), directory: answer(ignore.directory) };
};

// the tail of a glob naming everything inside a directory, which names the
// directory itself once it is gone
const IGNORED_DIRECTORY_CONTENTS_REGEXP = /\/\*\*(?:\/\*)?$/;

/**
 * @param {Error} error error thrown while copying
 * @returns {WebpackError} the error as a webpack error
 */
const toWebpackError = (error) => {
	if (WebpackError.isWebpackError(error)) return error;
	return new CopyFailedError(error.message, error.stack);
};

class CopyPlugin {
	/**
	 * @param {CopyOptions} options options of the copying
	 */
	constructor(options) {
		this.patterns = options.patterns;
		this.concurrency =
			options.concurrency === undefined
				? FILE_CONCURRENCY
				: options.concurrency;
		this.stage =
			options.stage === undefined
				? Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL
				: options.stage;
	}

	/**
	 * Apply the plugin
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		/** @type {WeakMap<Compilation, CopiedPattern[]>} */
		const preparedCopies = new WeakMap();
		compiler.hooks.finishMake.tapPromise(
			{ name: PLUGIN_NAME, stage: Infinity },
			async (compilation) => {
				preparedCopies.set(
					compilation,
					await this._prepare(
						compiler,
						compilation,
						compilation.getLogger("webpack.CopyPlugin"),
						compilation.getCache(PLUGIN_NAME)
					)
				);
			}
		);
		compiler.hooks.thisCompilation.tap(PLUGIN_NAME, (compilation) => {
			const logger = compilation.getLogger("webpack.CopyPlugin");
			compilation.hooks.fullHash.tap(PLUGIN_NAME, (hash) => {
				const results = preparedCopies.get(compilation);
				if (results === undefined) return;
				for (let index = 0; index < results.length; index++) {
					const files = [...results[index].files].sort((a, b) => {
						if (a.sourceFilename < b.sourceFilename) return -1;
						if (a.sourceFilename > b.sourceFilename) return 1;
						return 0;
					});
					hash.update(`${index}:${files.length}:`);
					for (const file of files) {
						const source = file.source.buffer();
						hash.update(
							`${file.sourceFilename.length}:${file.sourceFilename}:${source.length}:`
						);
						hash.update(source);
					}
				}
			});
			compilation.hooks.processAssets.tapPromise(
				{ name: PLUGIN_NAME, stage: this.stage },
				async () => {
					const results = preparedCopies.get(compilation);
					if (results !== undefined) {
						this._emit(compiler, compilation, logger, results);
					}
				}
			);
		});
	}

	/**
	 * @private
	 * @param {Compiler} compiler the compiler
	 * @param {Compilation} compilation the compilation
	 * @param {Logger} logger the logger
	 * @param {CacheFacade} cache the cache
	 * @returns {Promise<CopiedPattern[]>} the prepared copies
	 */
	async _prepare(compiler, compilation, logger, cache) {
		return mapLimit(
			this.patterns.map((pattern, index) => ({ pattern, index })),
			PATTERN_CONCURRENCY,
			async ({ pattern, index }) => {
				try {
					return await this._copyPattern(
						compiler,
						compilation,
						logger,
						cache,
						pattern,
						index
					);
				} catch (err) {
					return {
						files: [],
						errors: [toWebpackError(/** @type {Error} */ (err))],
						warnings: []
					};
				}
			}
		);
	}

	/**
	 * @private
	 * @param {Compiler} compiler the compiler
	 * @param {Compilation} compilation the compilation
	 * @param {Logger} logger the logger
	 * @param {CopiedPattern[]} results the prepared copies
	 * @returns {void}
	 */
	_emit(compiler, compilation, logger, results) {
		const fs = /** @type {OutputFileSystem} */ (compiler.outputFileSystem);
		// a child compiler's assets are emitted by its parent, under the root path
		const outputPath = compilation.getPath(
			/** @type {string} */ (compiler.root.options.output.path),
			{}
		);
		// what the copy itself emitted, so a later pattern replacing an earlier
		// one is told apart from a copy landing on an asset of the compilation
		/** @type {Set<string>} */
		const emitted = new Set();
		for (let index = 0; index < results.length; index++) {
			const result = results[index];
			for (const error of result.errors) compilation.errors.push(error);
			for (const warning of result.warnings) {
				compilation.warnings.push(warning);
			}
			const item = this.patterns[index];
			const from = typeof item === "string" ? item : item.from;
			const sources = Array.isArray(from) ? from : [from];
			/** @type {Set<string>} */
			const filenames = new Set();
			for (const preparedFile of result.files) {
				/** @type {CopiedFile} */
				let file;
				try {
					file = this._finalizeCopyFile(compilation, preparedFile);
				} catch (err) {
					compilation.errors.push(toWebpackError(/** @type {Error} */ (err)));
					continue;
				}
				// a `to` naming no placeholder collapses every file onto one asset,
				// which silently drops all but the first one
				if (filenames.has(file.filename)) {
					const CopyFilenameConflictError = require("../errors/CopyFilenameConflictError");

					compilation.errors.push(
						new CopyFilenameConflictError(sources, file.filename)
					);
					continue;
				}
				filenames.add(file.filename);
				const { absoluteFilename, sourceFilename, filename, source } = file;
				/** @type {AssetInfo} */
				const info = { copied: true, sourceFilename, ...file.info };
				const { allowOutside } = compilation.options.output;
				// unset, the copy is written and emitting it warns
				if (
					allowOutside !== undefined &&
					escapesOutputPath(filename) &&
					!isOutsideAllowed(
						fs,
						allowOutside,
						WINDOWS_ABS_PATH_REGEXP.test(filename)
							? filename
							: join(fs, outputPath, filename)
					)
				) {
					const CopyOutsideOutputPathError = require("../errors/CopyOutsideOutputPathError");

					compilation.errors.push(
						new CopyOutsideOutputPathError(absoluteFilename, filename)
					);
					continue;
				}
				if (compilation.getAsset(filename)) {
					if (!emitted.has(filename)) {
						const CopyReplacesAssetError = require("../errors/CopyReplacesAssetError");

						compilation.errors.push(
							new CopyReplacesAssetError(absoluteFilename, filename)
						);
						continue;
					}
					// the info replaces rather than merges: an object argument is
					// merged, which would keep a mode or a symlink this file lacks
					compilation.updateAsset(filename, source, () => info);
					logger.log(
						`copied '${absoluteFilename}' over the earlier '${filename}'`
					);
					continue;
				}
				compilation.emitAsset(filename, source, info);
				emitted.add(filename);
				logger.log(`copied '${absoluteFilename}' to '${filename}'`);
			}
		}
	}

	/**
	 * @private
	 * @param {Compiler} compiler the compiler
	 * @param {Compilation} compilation the compilation
	 * @param {Logger} logger the logger
	 * @param {CacheFacade} cache the cache
	 * @param {CopyPattern} item the pattern
	 * @param {number} index index of the pattern
	 * @returns {Promise<CopiedPattern>} the copied files and the diagnostics
	 */
	async _copyPattern(compiler, compilation, logger, cache, item, index) {
		/** @type {CopyObjectPattern} */
		const pattern = typeof item === "string" ? { from: item } : item;
		const { from } = pattern;
		const context =
			pattern.context === undefined
				? compiler.context
				: path.resolve(compiler.context, pattern.context);
		const globOptions = pattern.globOptions || {};
		/** @type {GlobMatchOptions} */
		const matchOptions = {
			caseSensitive: globOptions.caseSensitive,
			requireLiteralLeadingDot: globOptions.dot === false
		};
		const ignore = createIgnoreMatcher(
			CopyPlugin.getCompilationHooks(compilation),
			this._createIgnoreMatcher(context, globOptions.ignore, matchOptions)
		);
		/** @type {Set<string>} */
		const links = new Set();
		const sources = Array.isArray(from) ? from : [from];
		const resolved = await mapLimit(sources, PATTERN_CONCURRENCY, (one) =>
			this._resolveFrom(compiler, compilation, logger, {
				from: one,
				context,
				globOptions,
				matchOptions,
				ignore,
				links
			})
		);

		/** @type {WebpackError[]} */
		const warnings = [];
		// an explicit `context` roots every `from` of the pattern at one directory,
		// lifted to where a `**/..` climbs above it, or names would start with `..`
		let patternBase = context;
		for (const one of resolved) {
			if (!one.climbs || one.entries.length === 0) continue;
			const relative = path.relative(one.base, patternBase);
			// `isOutsideDirectory` would take a POSIX directory named `C:` for a drive
			if (
				relative.split(path.sep, 1)[0] !== ".." &&
				!path.isAbsolute(relative)
			) {
				patternBase = one.base;
			}
		}
		// a file more than one `from` reaches is copied once, where the first of
		// them puts it
		/** @type {Map<string, string>} */
		const entries = new Map();
		for (const one of resolved) {
			if (one.entries.length === 0) {
				warnings.push(new EmptyCopyPatternWarning(one.from, one.glob));
				continue;
			}
			// with an explicit `context`, what they copy keeps the structure below it
			const base = pattern.context === undefined ? one.base : patternBase;
			for (const entry of one.entries) {
				if (!entries.has(entry)) entries.set(entry, base);
			}
		}
		if (entries.size === 0) return { files: [], errors: [], warnings };

		const results = await mapLimit(
			[...entries],
			this.concurrency,
			async ([entry, base]) => {
				try {
					return await this._copyFile(
						compiler,
						compilation,
						logger,
						cache,
						{ pattern, base, index, links },
						entry
					);
				} catch (err) {
					return toWebpackError(/** @type {Error} */ (err));
				}
			}
		);
		/** @type {PreparedCopyFile[]} */
		const files = [];
		/** @type {WebpackError[]} */
		const errors = [];
		for (const result of results) {
			if (WebpackError.isWebpackError(result)) {
				errors.push(result);
				continue;
			}
			files.push(result);
		}

		return { files, errors, warnings };
	}

	/**
	 * @private
	 * @param {Compiler} compiler the compiler
	 * @param {Compilation} compilation the compilation
	 * @param {Logger} logger the logger
	 * @param {object} options what the `from` is resolved with
	 * @param {string} options.from the `from`
	 * @param {string} options.context directory a relative `from` is resolved against
	 * @param {CopyGlobOptions} options.globOptions options of the glob
	 * @param {GlobMatchOptions} options.matchOptions options the glob is matched with
	 * @param {IgnoreMatcher} options.ignore what is not copied
	 * @param {Set<string>} options.links absolute paths of the symlinks copied as links, filled by the walk
	 * @returns {Promise<ResolvedFrom>} the files it reaches
	 */
	async _resolveFrom(
		compiler,
		compilation,
		logger,
		{ from, context, globOptions, matchOptions, ignore, links }
	) {
		const fs = /** @type {InputFileSystem} */ (compiler.inputFileSystem);
		const followSymlinks = globOptions.followSymlinks !== false;
		const absoluteFrom = path.isAbsolute(from)
			? path.normalize(from)
			: path.resolve(context, from);
		const fromSegments = normalizePathSeparators(from).split("/");
		// `path.resolve` folds a `**/..` the walk resolves on disk instead, so the
		// path it folds to says nothing about what `from` names
		const climbsGlobstar = fromSegments.some(
			(segment, index) => segment === ".." && fromSegments[index - 1] === "**"
		);
		// `stat` follows the link, so a `from` naming one is classified as what it
		// points at - a directory to walk into, or a file whose bytes to read -
		// where a `followSymlinks: false` copies the link itself instead
		const namesLink =
			!climbsGlobstar &&
			!followSymlinks &&
			(await isSymbolicLink(fs, absoluteFrom));
		const stats = climbsGlobstar ? undefined : await stat(fs, absoluteFrom);
		/** @type {TypeOfFrom} */
		const typeOfFrom =
			(stats || namesLink) &&
			this._globMatchesItself(context, from, absoluteFrom)
				? "glob"
				: namesLink
					? "file"
					: !stats
						? "glob"
						: stats.isDirectory()
							? "dir"
							: stats.isFile()
								? "file"
								: "glob";

		/** @type {string} */
		let glob;
		switch (typeOfFrom) {
			case "dir":
				glob = `${escapeGlobPattern(
					normalizePathSeparatorsForPath(absoluteFrom)
				)}/**/*`;
				break;
			case "file":
				glob = escapeGlobPattern(normalizePathSeparatorsForPath(absoluteFrom));
				break;
			default:
				glob = this._resolveGlob(context, from);
		}
		// everything is copied relative to what `from` names literally, so a
		// directory, a file and a glob all keep the structure below it
		const anchored = this._anchorGlob(context, glob);
		const { base, segments } = anchored;
		glob = anchored.glob;
		// only `**` matches across depths, so any other glob names how deep a
		// match can sit and the walk never descends past it
		const globDepth = segments.includes("**")
			? Number.POSITIVE_INFINITY
			: segments.length - 1;
		// `deep` counts the levels which are read, the walk what is left below it
		const maxDepth =
			globOptions.deep === undefined
				? globDepth
				: Math.min(globDepth, globOptions.deep - 1);
		logger.debug(`'${from}' is a ${typeOfFrom}, globbing '${glob}'`);

		// the glob is normalized already, and the base once here, so the match
		// does not redo either for every entry
		const normalizedBase = normalizePathSeparatorsForPath(base);
		// asked once for the whole pattern, so the walk and the watch agree on it
		const ignored =
			typeOfFrom === "file"
				? isWithinIgnored(fs, ignore, context, dirname(fs, absoluteFrom)) ||
					ignore.file(normalizePathSeparatorsForPath(absoluteFrom))
				: isWithinIgnored(fs, ignore, context, anchored.literalBase) ||
					ignore.directory(normalizedBase);
		/** @type {WalkOptions} */
		const walkOptions = { fs, followSymlinks, ignore, links };
		const entries = ignored
			? []
			: typeOfFrom === "file"
				? [absoluteFrom]
				: holdsParentSegment(segments)
					? await walkParents(
							walkOptions,
							base,
							anchored.literalBase,
							segments,
							globOptions.deep,
							matchOptions
						)
					: (await walkBase(walkOptions, base, maxDepth)).filter((filePath) =>
							globMatchNormalizedWithExplicitDot(
								glob,
								normalizePathSeparatorsForPath(filePath),
								normalizedBase,
								matchOptions
							)
						);

		// what the link says is what is copied, the same as one the walk reaches
		if (namesLink && entries.length > 0) links.add(absoluteFrom);

		// a base which copies nothing is not watched either, or the compilation
		// would rebuild on what it wrote there itself
		if (!ignored) {
			await this._addPatternDependency(
				fs,
				compilation,
				typeOfFrom,
				absoluteFrom,
				base,
				// only a glob can name a base which is not there - a directory `from`
				// was stat'd above, and a file one watches itself
				entries.length === 0 && typeOfFrom === "glob"
			);
		}

		return {
			from,
			typeOfFrom,
			glob,
			base,
			climbs: base !== anchored.literalBase,
			entries
		};
	}

	/**
	 * @private
	 * @param {string} context directory the globs are resolved from
	 * @param {string[] | undefined} ignore globs of the files which are not copied
	 * @param {GlobMatchOptions} matchOptions options the globs are matched with
	 * @returns {IgnoreMatcher} what is not copied
	 */
	_createIgnoreMatcher(context, ignore, matchOptions) {
		if (ignore === undefined || ignore.length === 0) return NOTHING_IGNORED;
		const globs = ignore.map((one) => {
			const normalized = normalizePathSeparators(one);
			// as `fs.globSync` resolves `exclude`, `..` folds as text, after a `**`
			// too, so it climbs out of no directory on disk
			const glob = ABSOLUTE_PATH_REGEXP.test(normalized)
				? path.posix.normalize(normalizePathSeparatorsForPath(normalized))
				: path.posix.join(
						escapeGlobPattern(normalizePathSeparatorsForPath(context)),
						normalized
					);
			return {
				glob,
				// a glob naming what is inside a directory names the directory too,
				// so the walk stops at it instead of listing what it would drop
				directoryGlob: glob.replace(IGNORED_DIRECTORY_CONTENTS_REGEXP, ""),
				base: normalizePathSeparatorsForPath(
					path.resolve(context, unescapeGlobPath(extractGlobBaseDir(glob)))
				)
			};
		});
		/**
		 * @param {string} normalizedPath path
		 * @param {boolean} asDirectory whether the path is matched as a directory
		 * @returns {boolean} true, when one of the globs matches it
		 */
		const matches = (normalizedPath, asDirectory) =>
			globs.some((one) =>
				globMatchNormalizedWithExplicitDot(
					asDirectory ? one.directoryGlob : one.glob,
					normalizedPath,
					one.base,
					matchOptions
				)
			);
		return {
			file: (normalizedPath) => matches(normalizedPath, false),
			directory: (normalizedPath) => matches(normalizedPath, true)
		};
	}

	/**
	 * Whether a `from` holding glob characters matches its own name, so an
	 * entry named like the glob (`*.png`) is read as a match, not as `from`.
	 * @private
	 * @param {string} context context directory
	 * @param {string} from the pattern as written
	 * @param {string} absoluteFrom absolute path of `from`
	 * @returns {boolean} true, when `from` is globbed although it names an entry
	 */
	_globMatchesItself(context, from, absoluteFrom) {
		const normalizedFrom = normalizePathSeparators(from);
		if (escapeGlobPattern(normalizedFrom) === normalizedFrom) return false;
		return globMatchWithOptions(
			this._anchorGlob(context, this._resolveGlob(context, from)).glob,
			normalizePathSeparatorsForPath(absoluteFrom)
		);
	}

	/**
	 * Re-anchors a glob on the native base directory the walk reads.
	 * @private
	 * @param {string} context context directory
	 * @param {string} glob absolute glob
	 * @returns {{ base: string, literalBase: string, segments: string[], glob: string }} the base, the base the glob names literally, the segments below it and the glob
	 */
	_anchorGlob(context, glob) {
		const escapedBase = extractGlobBaseDir(glob);
		const segments = glob.slice(escapedBase.length).split("/");
		// the walk reads the base through the cache the watcher purges under the
		// watched directory's own name, so both have to be that one native path
		const literalBase = path.resolve(context, unescapeGlobPath(escapedBase));
		const escapedLiteralBase = escapeGlobPattern(
			normalizePathSeparatorsForPath(literalBase)
		);
		// the walk folds a brace spanning a `/`, or offering `**`, per alternative
		if (
			segments.includes("..") &&
			segments.every(
				(segment) =>
					segment.split("{").length === segment.split("}").length &&
					!(segment.includes("{") && segment.includes("**"))
			)
		) {
			// `<name>/..` folds as minimatch folds it, leaving only `**/..`, which
			// is resolved on disk, so a folded glob is anchored on its own base
			const folded = optimizeGlobSegments([...segments]);
			if (!folded.includes("..")) {
				return this._anchorGlob(
					context,
					path.posix.join(escapedLiteralBase, ...folded)
				);
			}
		}
		if (!holdsParentSegment(segments)) {
			// an absolute pattern keeps the `..` segments the walk resolves away, so
			// the glob is re-anchored on the base the walk reads
			return {
				base: literalBase,
				literalBase,
				segments,
				glob: path.posix.join(escapedLiteralBase, ...segments)
			};
		}
		// WHY: `path.posix.join` would fold `**/..` away, though `**` may match no
		// directory, so the `..` stays and the walk starts as high as it can climb.
		const head = escapedLiteralBase.endsWith("/")
			? escapedLiteralBase
			: `${escapedLiteralBase}/`;
		return {
			base: path.resolve(
				literalBase,
				...Array.from(
					{ length: globParentDepth(segments.join("/")) },
					() => ".."
				)
			),
			literalBase,
			segments,
			glob: `${head}${segments.join("/")}`
		};
	}

	/**
	 * @private
	 * @param {string} context context the pattern is resolved from
	 * @param {string} pattern glob or path
	 * @returns {string} absolute glob with `/` separators
	 */
	_resolveGlob(context, pattern) {
		const normalizedPattern = normalizePathSeparators(pattern);
		// an absolute pattern is a path, so every `\` in it separates rather than
		// escapes - a relative one keeps them, as a name may hold them on posix
		if (ABSOLUTE_PATH_REGEXP.test(normalizedPattern)) {
			return normalizePathSeparatorsForPath(normalizedPattern);
		}
		const escapedContext = escapeGlobPattern(
			normalizePathSeparatorsForPath(context)
		);
		const literal = extractGlobBaseDir(normalizedPattern);
		const rest =
			normalizedPattern.startsWith(literal) && literal !== "./"
				? normalizedPattern.slice(literal.length)
				: normalizedPattern;
		if (!rest.split("/").includes("..")) {
			return path.posix.join(escapedContext, normalizedPattern);
		}
		// `path.posix.join` would fold `**/..` too, so only the literal head is
		// joined and the walk resolves the rest
		const head = path.posix.join(
			escapedContext,
			normalizedPattern.slice(0, normalizedPattern.length - rest.length)
		);
		return `${head.endsWith("/") ? head : `${head}/`}${rest}`;
	}

	/**
	 * @private
	 * @param {InputFileSystem} fs input file system
	 * @param {Compilation} compilation the compilation
	 * @param {TypeOfFrom} typeOfFrom what `from` names
	 * @param {string} absoluteFrom absolute path of `from`
	 * @param {string} base native base directory of the glob
	 * @param {boolean} checkExistence whether a missing directory is watched for its creation
	 * @returns {Promise<void>}
	 */
	async _addPatternDependency(
		fs,
		compilation,
		typeOfFrom,
		absoluteFrom,
		base,
		checkExistence
	) {
		// a single file needs no directory watched, only itself
		if (typeOfFrom === "file") {
			compilation.fileDependencies.add(absoluteFrom);
			return;
		}
		// watching a directory which does not exist yet reports it as removed on
		// the initial aggregation, so it is watched as missing until it is created
		if (checkExistence && !(await stat(fs, base))) {
			compilation.missingDependencies.add(base);
			return;
		}
		compilation.contextDependencies.add(base);
	}

	/**
	 * @private
	 * @param {Compiler} compiler the compiler
	 * @param {Compilation} compilation the compilation
	 * @param {Logger} logger the logger
	 * @param {CacheFacade} cache the cache
	 * @param {NormalizedPattern} normalizedPattern the pattern the file belongs to
	 * @param {string} absoluteFilename absolute path of the file
	 * @returns {Promise<PreparedCopyFile>} the prepared file
	 */
	async _copyFile(
		compiler,
		compilation,
		logger,
		cache,
		normalizedPattern,
		absoluteFilename
	) {
		const { pattern, base, index, links } = normalizedPattern;
		const fs = /** @type {InputFileSystem} */ (compiler.inputFileSystem);
		const relativeSourceFilename = path.relative(
			compiler.context,
			absoluteFilename
		);
		const sourceFilename = normalizePathSeparatorsForPath(
			relativeSourceFilename
		);
		// a `\` is part of a name on POSIX, so `a\b` and `a/b` are cached apart
		const cacheFilename =
			path.sep === "\\" ? sourceFilename : relativeSourceFilename;

		compilation.fileDependencies.add(absoluteFilename);

		/** @type {Source} */
		let source;
		/** @type {AssetSymlink | undefined} */
		let symlink;
		/** @type {AssetTimestamps | undefined} */
		let timestamps;
		/** @type {number | undefined} */
		let mode;
		if (links.has(absoluteFilename)) {
			// what the link says is its whole content, so neither its target nor a
			// snapshot of one is read - and a transform has nothing to work on
			const target = await readLink(fs, absoluteFilename);
			if (target === undefined) {
				const UnreadableCopySymlinkError = require("../errors/UnreadableCopySymlinkError");

				throw new UnreadableCopySymlinkError(absoluteFilename, pattern.from);
			}
			const stats = await stat(fs, absoluteFilename);
			symlink = {
				target,
				isDirectory: stats !== undefined && stats.isDirectory()
			};
			source = new RawSource(target);
			logger.log(`copied the symbolic link '${absoluteFilename}' as a link`);
		} else {
			const cacheIdentifier = `${cacheFilename}|${index}`;
			/** @type {CacheEntry | undefined} */
			const cacheEntry = await cache.getPromise(cacheIdentifier, null);
			/** @type {Source | undefined} */
			let cached;
			if (
				cacheEntry &&
				(await this._checkSnapshotValid(compilation, cacheEntry.snapshot))
			) {
				({ source: cached } = cacheEntry);
				logger.debug(`restored '${absoluteFilename}' from cache`);
			}
			if (!cached) {
				const startTime = Date.now();
				cached = new RawSource(await readFile(fs, absoluteFilename));
				const snapshot = await this._createSnapshot(
					compilation,
					startTime,
					absoluteFilename
				);
				if (snapshot) {
					await cache.storePromise(cacheIdentifier, null, {
						source: cached,
						snapshot
					});
				}
			}
			source = cached;

			// a link carries neither of its own, so only a file reads them, and
			// one stat answers for both
			if (pattern.preserveTimestamps || pattern.preservePermissions) {
				const stats = await stat(fs, absoluteFilename);
				if (stats) {
					if (pattern.preserveTimestamps) {
						timestamps = { atime: stats.atimeMs, mtime: stats.mtimeMs };
					}
					if (pattern.preservePermissions) {
						mode = stats.mode & PERMISSIONS_MASK;
					}
				}
			}

			if (pattern.transform) {
				source = await this._transform(
					cache,
					pattern.transform,
					source,
					sourceFilename,
					cacheFilename,
					absoluteFilename,
					index
				);
			}
		}

		const template =
			pattern.filename === undefined ? DEFAULT_FILENAME : pattern.filename;
		// only a template asking for a hash pays for one
		const contentHash =
			typeof template === "string" && !template.includes("hash")
				? undefined
				: this._getContentHash(compilation, source.buffer());
		return {
			absoluteFilename,
			sourceFilename,
			pattern,
			base,
			index,
			source,
			symlink,
			timestamps,
			mode,
			contentHash
		};
	}

	/**
	 * @private
	 * @param {Compilation} compilation the compilation
	 * @param {PreparedCopyFile} preparedFile the prepared file
	 * @returns {CopiedFile} the copied file
	 */
	_finalizeCopyFile(compilation, preparedFile) {
		const {
			absoluteFilename,
			sourceFilename,
			pattern,
			base,
			source,
			symlink,
			timestamps,
			mode,
			contentHash
		} = preparedFile;
		const template =
			pattern.filename === undefined ? DEFAULT_FILENAME : pattern.filename;
		// `[path]`, `[name]`, `[base]` and `[ext]` are read off this one; a `\`
		// separates segments only on Windows, elsewhere it is part of a name
		const relativeFilename = path.relative(base, absoluteFilename);
		const filename =
			path.sep === "\\"
				? normalizePathSeparatorsForPath(relativeFilename)
				: relativeFilename;
		const basename = path.basename(filename);
		const name = basename.slice(
			0,
			basename.length - path.extname(filename).length
		);
		// `[contenthash]` is only read in a chunk context, so the copied file
		// stands in as one - its `name` keeps `[name]` at the file's own name
		const chunk =
			contentHash === undefined
				? undefined
				: {
						name: toFilenameSafeName(name),
						id: sourceFilename,
						hash: contentHash
					};
		const { path: interpolatedFilename, info } = compilation.getPathWithInfo(
			// a function gets the names as written; only interpolation reads them escaped
			typeof template === "function"
				? (pathData, assetInfo) =>
						template(
							{ ...pathData, filename, chunk: chunk && { ...chunk, name } },
							assetInfo
						)
				: template,
			{
				// escaped so a `?`, `#` or `data:` in it stays part of the file's name
				filename: escapeResourcePath(filename),
				contentHash,
				chunk
			}
		);

		/** @type {CopiedFileData} */
		const file = {
			absoluteFilename,
			sourceFilename,
			filename: interpolatedFilename
		};
		const to = typeof pattern.to === "function" ? pattern.to(file) : pattern.to;

		return {
			absoluteFilename,
			sourceFilename,
			filename: to
				? path.posix.join(
						normalizePathSeparatorsForPath(to),
						interpolatedFilename
					)
				: interpolatedFilename,
			source,
			info: {
				...info,
				...(symlink !== undefined && { symlink }),
				...(mode !== undefined && { mode }),
				...(timestamps !== undefined && { timestamps }),
				...(pattern.info !== undefined &&
					(typeof pattern.info === "function"
						? pattern.info(file)
						: pattern.info))
			}
		};
	}

	/**
	 * @private
	 * @param {CacheFacade} cache the cache
	 * @param {NonNullable<CopyObjectPattern["transform"]>} transform the transform
	 * @param {Source} source content of the file
	 * @param {string} sourceFilename path of the file, relative to the compiler context
	 * @param {string} cacheFilename path of the file the cache tells it apart by
	 * @param {string} absoluteFilename absolute path of the file
	 * @param {number} index index of the pattern
	 * @returns {Promise<Source>} transformed content
	 */
	async _transform(
		cache,
		transform,
		source,
		sourceFilename,
		cacheFilename,
		absoluteFilename,
		index
	) {
		const transformer =
			typeof transform === "function" ? transform : transform.transformer;
		const cacheOptions =
			typeof transform === "function" ? true : transform.cache;
		if (cacheOptions === false) {
			return new RawSource(
				await transformer(source.buffer(), absoluteFilename)
			);
		}
		// the transform is part of the configuration, so its source decides
		// together with the content whether a cached result still belongs to it
		let identifier = `transform|${index}|${cacheFilename}|${String(
			transformer
		)}`;
		if (
			cacheOptions !== undefined &&
			cacheOptions !== true &&
			cacheOptions.keys !== undefined
		) {
			const { keys } = cacheOptions;
			identifier += `|${JSON.stringify(
				typeof keys === "function"
					? await keys({ index, sourceFilename }, absoluteFilename)
					: keys
			)}`;
		}
		const itemCache = cache.getItemCache(
			identifier,
			cache.getLazyHashedEtag(source)
		);
		/** @type {Source | undefined} */
		const cached = await itemCache.getPromise();
		if (cached) return cached;
		const transformed = new RawSource(
			await transformer(source.buffer(), absoluteFilename)
		);
		await itemCache.storePromise(transformed);
		return transformed;
	}

	/**
	 * @private
	 * @param {Compilation} compilation the compilation
	 * @param {Buffer} content content of the asset
	 * @returns {string} content hash of the asset
	 */
	_getContentHash(compilation, content) {
		const { hashDigest, hashDigestLength, hashFunction, hashSalt } =
			compilation.options.output;
		const hash = createHash(/** @type {string} */ (hashFunction));
		if (hashSalt) hash.update(hashSalt);
		hash.update(content);
		return /** @type {string} */ (hash.digest(hashDigest)).slice(
			0,
			hashDigestLength
		);
	}

	/**
	 * @private
	 * @param {Compilation} compilation the compilation
	 * @param {number} startTime time the file was read at
	 * @param {string} absoluteFilename absolute path of the file
	 * @returns {Promise<Snapshot | undefined>} snapshot of the file
	 */
	_createSnapshot(compilation, startTime, absoluteFilename) {
		return new Promise((resolve, reject) => {
			compilation.fileSystemInfo.createSnapshot(
				startTime,
				[absoluteFilename],
				null,
				null,
				compilation.options.snapshot.module,
				(err, snapshot) => {
					if (err) return reject(err);
					resolve(/** @type {Snapshot | undefined} */ (snapshot));
				}
			);
		});
	}

	/**
	 * @private
	 * @param {Compilation} compilation the compilation
	 * @param {Snapshot} snapshot the snapshot
	 * @returns {Promise<boolean>} true, when the snapshot is still valid
	 */
	_checkSnapshotValid(compilation, snapshot) {
		return new Promise((resolve, reject) => {
			compilation.fileSystemInfo.checkSnapshotValid(
				snapshot,
				(err, isValid) => {
					if (err) return reject(err);
					resolve(isValid === true);
				}
			);
		});
	}
}

CopyPlugin.getCompilationHooks = createHooksRegistry(createCompilationHooks);

module.exports = CopyPlugin;
