"use strict";

/** @typedef {import("../../../../../").Compiler & { releaseOrphan: (() => void)[] }} OrphanCompiler */

/** @type {import("../../../../../").LoaderDefinition} */
module.exports = function (source) {
	const callback = this.async();
	// held until the next build has cleaned up the one this belongs to
	/** @type {OrphanCompiler} */ (this._compiler).releaseOrphan.push(() =>
		callback(null, source)
	);
};
