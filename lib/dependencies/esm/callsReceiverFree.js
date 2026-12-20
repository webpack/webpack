/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import Module from "../../module/Module.js" */

/**
 * Whether a call of an export through the exports object, `m.f()`, runs as the
 * bare call `(0, m.f)()` does, as the export ignores the receiver it is given.
 * @param {Module} module the module exporting it
 * @param {string} name the export's name
 * @returns {boolean} true where the module noted the export as receiver-free
 */
const callsReceiverFree = (module, name) => {
	const buildInfo = module.buildInfo;
	return Boolean(
		buildInfo &&
		buildInfo.receiverFreeExports !== undefined &&
		buildInfo.receiverFreeExports.has(name)
	);
};

module.exports = callsReceiverFree;
