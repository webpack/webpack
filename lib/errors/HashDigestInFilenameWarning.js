/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("./WebpackError");

const CONSEQUENCE =
	"A slash in a hash can add directories and break paths the runtime computes, such as an automatic public path.";

/**
 * Warning raised when a Base64 hash, which can hold "/", is part of an asset name.
 */
class HashDigestInFilenameWarning extends WebpackError {
	/**
	 * Builds the message from the asset name and where the digest comes from.
	 * @param {string} name the asset name
	 * @param {string=} hashDigest `output.hashDigest` when it sets the digest, omitted when a filename template does
	 */
	constructor(name, hashDigest) {
		super(
			hashDigest !== undefined
				? `output.hashDigest "${hashDigest}" can put "/" in a hash, and the asset ${JSON.stringify(name)} has a hash in its name. ${CONSEQUENCE} Use output.hashDigest "base64url".`
				: `a "base64" digest in a filename template can put "/" in a hash, and the asset ${JSON.stringify(
						name
					)} has a hash in its name. ${CONSEQUENCE} Use "base64url" in the template instead, e.g. "[contenthash:base64url]".`
		);

		/** @type {string} */
		this.name = "HashDigestInFilenameWarning";
		this.code = "WARN_WEBPACK_HASH_DIGEST_IN_FILENAME";
	}
}

module.exports = HashDigestInFilenameWarning;
