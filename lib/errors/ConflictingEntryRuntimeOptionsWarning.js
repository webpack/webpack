/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Sebastian Beltran @bjohansebas
*/

"use strict";

const WebpackError = require("./WebpackError");

/** @import Chunk from "../graph/Chunk.js" */

/**
 * Warning raised when an entrypoint sets a runtime option that the runtime chunk it shares
 * takes from another entrypoint, so its own value is ignored.
 */
class ConflictingEntryRuntimeOptionsWarning extends WebpackError {
	/**
	 * Captures the entrypoint, the runtime chunk and the options it loses.
	 * @param {string} name the entrypoint whose options are ignored
	 * @param {string} owner the entrypoint whose options the runtime chunk uses
	 * @param {Chunk} runtimeChunk the shared runtime chunk
	 * @param {string[]} options the conflicting option names
	 */
	constructor(name, owner, runtimeChunk, options) {
		const list =
			options.length === 1
				? options[0]
				: `${options.slice(0, -1).join(", ")} and ${options[options.length - 1]}`;
		super(
			`Entrypoint '${name}' shares the runtime chunk '${
				runtimeChunk.name || runtimeChunk.id
			}' with entrypoint '${owner}', which sets its ${list}. The value${
				options.length === 1 ? "" : "s"
			} of '${name}' ${options.length === 1 ? "is" : "are"} ignored.
Give '${name}' its own runtime, or the same ${list} as '${owner}'.`
		);

		/** @type {string} */
		this.name = "ConflictingEntryRuntimeOptionsWarning";
		this.code = "WARN_WEBPACK_CONFLICTING_ENTRY_RUNTIME_OPTIONS";
		/** @type {Chunk} */
		this.chunk = runtimeChunk;
	}
}

module.exports = ConflictingEntryRuntimeOptionsWarning;
