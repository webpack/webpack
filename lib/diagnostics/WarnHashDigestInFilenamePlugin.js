/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("../errors/WebpackError");

/** @import Compiler from "../Compiler.js" */
/** @import Compilation, { AssetInfo } from "../Compilation.js" */

const PLUGIN_NAME = "WarnHashDigestInFilenamePlugin";

const CONSEQUENCE =
	"A slash in a hash can add directories and break paths the runtime computes, such as an automatic public path.";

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
					const warning = new WebpackError(
						`output.hashDigest "${compilation.options.output.hashDigest}" can put "/" in a hash, and the asset ${JSON.stringify(name)} has a hash in its name. ${CONSEQUENCE} Use output.hashDigest "base64url".`
					);
					warning.name = "HashDigestInFilenameWarning";
					compilation.warnings.push(warning);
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
		const warning = new WebpackError(
			`a "base64" digest in a filename template can put "/" in a hash, and the asset ${JSON.stringify(
				name
			)} has a hash in its name. ${CONSEQUENCE} Use "base64url" in the template instead, e.g. "[contenthash:base64url]".`
		);
		warning.name = "HashDigestInFilenameWarning";
		compilation.warnings.push(warning);
	}
}

module.exports = WarnHashDigestInFilenamePlugin;
