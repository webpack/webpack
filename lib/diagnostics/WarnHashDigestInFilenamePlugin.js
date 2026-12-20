/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const HashDigestInFilenameWarning = require("../errors/HashDigestInFilenameWarning");

/** @import Compiler from "../Compiler.js" */
/** @import Compilation, { AssetInfo } from "../Compilation.js" */

const PLUGIN_NAME = "WarnHashDigestInFilenamePlugin";

/** @type {("fullhash" | "chunkhash" | "modulehash" | "contenthash")[]} */
const HASH_KEYS = ["fullhash", "chunkhash", "modulehash", "contenthash"];

/**
 * Whether an asset's name holds one of the hashes its info records.
 * @param {string} name asset name
 * @param {AssetInfo} info asset info
 * @returns {boolean} true, when a hash is part of the name
 */
const hasHashInName = (name, info) => {
	for (const key of HASH_KEYS) {
		const value = info[key];
		if (value === undefined) continue;
		for (const hash of Array.isArray(value) ? value : [value]) {
			if (hash && name.includes(hash)) return true;
		}
	}
	return false;
};

class WarnHashDigestInFilenamePlugin {
	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		compiler.hooks.thisCompilation.tap(PLUGIN_NAME, (compilation) => {
			compilation.hooks.afterProcessAssets.tap(PLUGIN_NAME, () => {
				for (const { name, info } of compilation.getAssets()) {
					if (!hasHashInName(name, info)) continue;
					compilation.warnings.push(
						new HashDigestInFilenameWarning(
							name,
							compilation.options.output.hashDigest
						)
					);
					return;
				}
			});
		});
	}

	/**
	 * Warns about a Base64 hash in an emitted filename.
	 * @param {Compilation} compilation the compilation whose assets are final
	 * @param {string} name asset name
	 * @returns {void}
	 */
	static warn(compilation, name) {
		compilation.warnings.push(new HashDigestInFilenameWarning(name));
	}
}

module.exports = WarnHashDigestInFilenamePlugin;
