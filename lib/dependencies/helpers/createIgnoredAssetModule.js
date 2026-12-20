/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import Module from "../../module/Module.js" */

/**
 * The module an ignored asset URL resolves to: a fresh one per call, as the
 * compilation keeps one per identifier. A module shared by every compilation
 * would keep the last one's module graph, and so the compilation, after `close()`.
 * @returns {Module} an empty `data:` URL module
 */
const createIgnoredAssetModule = () => {
	const RawDataUrlModule = require("../../asset/RawDataUrlModule");

	return new RawDataUrlModule("data:,", "ignored-asset", "(ignored asset)");
};

module.exports = createIgnoredAssetModule;
