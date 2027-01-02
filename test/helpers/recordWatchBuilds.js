"use strict";

// What each build of a watch step was told and read, kept for one step and
// printed only when the step fails: a flaky late or doubled file event shows
// in CI as a stale read or an extra build, which the final error never names.

const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

/** @import { Compiler } from "../../" */

/**
 * @typedef {object} WatchBuild
 * @property {number} compilerIndex index of the compiler in a multi-compiler, otherwise 0
 * @property {number} startedAfter milliseconds from writing the step to the build's start
 * @property {string[]} modified files the watcher reported changed
 * @property {string[]} removed files the watcher reported removed
 * @property {[string, string][]} read each rebuilt module's resource and a hash of the source it read
 * @property {boolean} finished whether the build reached `done`
 */

/**
 * @param {Buffer} content file or module content
 * @returns {string} short hash to compare contents by
 */
const shortHash = (content) =>
	crypto.createHash("sha256").update(content).digest("hex").slice(0, 8);

/**
 * @param {string} file a module's resource
 * @returns {string} hash of its content on disk now, or "deleted"
 */
const hashOnDisk = (file) => {
	try {
		return shortHash(fs.readFileSync(file));
	} catch (_err) {
		return "deleted";
	}
};

/**
 * Lists the files under a compiler's context that its cached file system reports
 * missing although they exist on disk, as a stale stat makes a resolve fail.
 * @param {Compiler} compiler a watched compiler
 * @returns {string[]} paths relative to the context
 */
const staleMissingFiles = (compiler) => {
	const { context, inputFileSystem } = compiler;
	if (!inputFileSystem || typeof inputFileSystem.statSync !== "function") {
		return [];
	}
	const statSync = inputFileSystem.statSync.bind(inputFileSystem);
	/** @type {string[]} */
	const stale = [];
	/** @type {string[]} */
	const directories = [context];
	let visited = 0;
	while (directories.length > 0 && visited < 500) {
		const directory = /** @type {string} */ (directories.pop());
		/** @type {fs.Dirent[]} */
		let entries;
		try {
			entries = fs.readdirSync(directory, { withFileTypes: true });
		} catch (_err) {
			continue;
		}
		for (const entry of entries) {
			if (visited >= 500) break;
			if (entry.name === "node_modules") continue;
			const file = path.join(directory, entry.name);
			visited++;
			if (entry.isDirectory()) {
				directories.push(file);
				continue;
			}
			try {
				statSync(file);
			} catch (_err) {
				if (!fs.existsSync(file)) continue;
				stale.push(path.relative(context, file));
			}
		}
	}
	return stale;
};

/**
 * A case's bundle runs in its own realm, so its errors fail `instanceof Error`.
 * @template T
 * @param {T} error what a case failed with
 * @returns {error is T & Error} whether it carries a message, as an error does
 */
const isErrorLike = (error) =>
	Boolean(error) &&
	typeof error === "object" &&
	typeof (/** @type {T & Error} */ (error).message) === "string";

/**
 * Records every build of the watched compilers until the next `reset`.
 * @param {Compiler[]} compilers the watched compilers
 * @returns {{ reset: () => void, describe: () => string, annotate: <T>(error: T) => void }} reset at each step's write, annotate a failure
 */
const recordWatchBuilds = (compilers) => {
	let stepWrittenAt = Date.now();
	/** @type {WatchBuild[]} */
	let builds = [];
	/** @type {Map<Compiler, WatchBuild>} */
	const running = new Map();

	/**
	 * @param {Compiler} compiler a watched compiler
	 * @param {number} compilerIndex its index among the watched compilers
	 * @returns {void}
	 */
	const record = (compiler, compilerIndex) => {
		compiler.hooks.watchRun.tap("RecordWatchBuilds", () => {
			/** @type {WatchBuild} */
			const build = {
				compilerIndex,
				startedAfter: Date.now() - stepWrittenAt,
				modified: [...(compiler.modifiedFiles || [])],
				removed: [...(compiler.removedFiles || [])],
				read: [],
				finished: false
			};
			builds.push(build);
			running.set(compiler, build);
		});
		// Read as each module builds: concatenation later replaces a root with a
		// module that has no source of its own.
		compiler.hooks.thisCompilation.tap("RecordWatchBuilds", (compilation) => {
			const build = running.get(compiler);
			if (build === undefined) return;
			compilation.hooks.succeedModule.tap("RecordWatchBuilds", (module) => {
				const resource = module.nameForCondition();
				const source = module.originalSource();
				if (resource && source) {
					build.read.push([resource, shortHash(source.buffer())]);
				}
			});
		});
		compiler.hooks.done.tap("RecordWatchBuilds", () => {
			const build = running.get(compiler);
			if (build === undefined) return;
			running.delete(compiler);
			build.finished = true;
		});
	};
	for (const [compilerIndex, compiler] of compilers.entries()) {
		record(compiler, compilerIndex);
	}

	return {
		reset() {
			stepWrittenAt = Date.now();
			builds = [];
		},
		describe() {
			if (builds.length === 0) {
				return "No build started since the step was written.";
			}
			const lines = [
				"Builds since the step was written (a loader's output never matches disk):"
			];
			for (const build of builds) {
				const { context } = compilers[build.compilerIndex];
				/**
				 * @param {string} file absolute path
				 * @returns {string} path relative to the compiler's context
				 */
				const relative = (file) => path.relative(context, file);
				lines.push(
					`  compiler ${build.compilerIndex}, started ${
						build.startedAfter
					} ms after the write: modified ${JSON.stringify(
						build.modified.map(relative)
					)}, removed ${JSON.stringify(build.removed.map(relative))}`
				);
				for (const [resource, hash] of build.read) {
					const disk = hashOnDisk(resource);
					lines.push(
						disk === hash
							? `    read ${relative(resource)} ${hash}`
							: `    read ${relative(resource)} ${hash}, disk now has ${disk}`
					);
				}
				if (!build.finished) lines.push("    did not finish");
			}
			for (const [compilerIndex, compiler] of compilers.entries()) {
				const stale = staleMissingFiles(compiler);
				if (stale.length > 0) {
					lines.push(
						`  compiler ${compilerIndex} file system cache says missing, disk has: ${JSON.stringify(
							stale
						)}`
					);
				}
			}
			return lines.join("\n");
		},
		/**
		 * @template T
		 * @param {T} error the failure, given the builds in its message
		 * @returns {void}
		 */
		annotate(error) {
			if (!isErrorLike(error)) return;
			const { stack } = error;
			// Defined, not assigned: a `DOMException` has only a getter for it.
			Object.defineProperty(error, "message", {
				value: `${error.message}\n\n${this.describe()}`,
				writable: true,
				enumerable: false,
				configurable: true
			});
			// Jest prints `stack`, which V8 rendered with the old message and
			// JavaScriptCore (Bun) renders without any message at all.
			const frames = typeof stack === "string" ? stack.search(/\n\s+at /) : -1;
			error.stack = `${error.name}: ${error.message}${
				frames === -1 ? "" : /** @type {string} */ (stack).slice(frames)
			}`;
		}
	};
};

module.exports = recordWatchBuilds;
