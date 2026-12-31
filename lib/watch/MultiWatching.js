/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const asyncLib = require("../util/async");

/** @import MultiCompiler from "../MultiCompiler.js" */
/** @import Watching from "./Watching.js" */
/** @import { ErrorCallback } from "../webpack.js" */

class MultiWatching {
	/**
	 * Creates an instance of MultiWatching.
	 * @param {Watching[]} watchings child compilers' watchers
	 * @param {MultiCompiler} compiler the compiler
	 */
	constructor(watchings, compiler) {
		/** @type {Watching[]} */
		this.watchings = watchings;
		/** @type {MultiCompiler} */
		this.compiler = compiler;
	}

	/**
	 * Processes the provided error callback.
	 * @param {ErrorCallback=} callback signals when the build has completed again
	 * @returns {void}
	 */
	invalidate(callback) {
		if (callback) {
			asyncLib.each(
				this.watchings,
				(watching, callback) => watching.invalidate(callback),
				(/** @type {Error | null | undefined} */ err) => {
					callback(/** @type {Error | null} */ (err));
				}
			);
		} else {
			for (const watching of this.watchings) {
				watching.invalidate();
			}
		}
	}

	/**
	 * Like `invalidate()`, for files the caller changed itself: every build reads
	 * them from disk, as the watchers may not have reported them yet.
	 * @param {ReadonlySet<string>=} changedFiles absolute paths of changed or added files
	 * @param {ReadonlySet<string>=} removedFiles absolute paths of removed files
	 * @param {ErrorCallback=} callback signals when every build has completed again
	 * @returns {void}
	 */
	invalidateWithChangesAndRemovals(changedFiles, removedFiles, callback) {
		if (callback) {
			asyncLib.each(
				this.watchings,
				(watching, callback) =>
					watching.invalidateWithChangesAndRemovals(
						changedFiles,
						removedFiles,
						callback
					),
				(/** @type {Error | null | undefined} */ err) => {
					callback(/** @type {Error | null} */ (err));
				}
			);
		} else {
			for (const watching of this.watchings) {
				watching.invalidateWithChangesAndRemovals(changedFiles, removedFiles);
			}
		}
	}

	suspend() {
		for (const watching of this.watchings) {
			watching.suspend();
		}
	}

	resume() {
		for (const watching of this.watchings) {
			watching.resume();
		}
	}

	/**
	 * Processes the provided error callback.
	 * @param {ErrorCallback} callback signals when the watcher is closed
	 * @returns {void}
	 */
	close(callback) {
		asyncLib.each(
			this.watchings,
			(watching, finishedCallback) => {
				watching.close(finishedCallback);
			},
			(/** @type {Error | null | undefined} */ err) => {
				if (this.compiler.watching === this) this.compiler.watching = undefined;
				this.compiler.hooks.watchClose.call();
				if (typeof callback === "function") {
					this.compiler.running = false;
					callback(/** @type {Error | null} */ (err));
				}
			}
		);
	}
}

module.exports = MultiWatching;
