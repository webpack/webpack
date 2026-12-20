"use strict";

const { createHash } = require("crypto");

/** @import { Encoding, BinaryToTextEncoding } from "crypto" */
/** @import { Configuration } from "../../../../" */

class SHA256Hash {
	constructor() {
		this._hash = createHash("sha256");
	}

	/**
	 * Update hash {@link https://nodejs.org/api/crypto.html#crypto_hash_update_data_inputencoding}
	 * @overload
	 * @param {string | Buffer} data data
	 * @returns {this} updated hash
	 */
	/**
	 * Update hash {@link https://nodejs.org/api/crypto.html#crypto_hash_update_data_inputencoding}
	 * @overload
	 * @param {string} data data
	 * @param {string} inputEncoding data encoding
	 * @returns {this} updated hash
	 */
	/**
	 * Update hash {@link https://nodejs.org/api/crypto.html#crypto_hash_update_data_inputencoding}
	 * @param {string | Buffer} data data
	 * @param {string=} inputEncoding data encoding
	 * @returns {this} updated hash
	 */
	update(data, inputEncoding) {
		this._hash.update(
			/** @type {string} */
			(data),
			/** @type {Encoding} */
			(inputEncoding)
		);

		return this;
	}

	/**
	 * Calculates the digest {@link https://nodejs.org/api/crypto.html#crypto_hash_digest_encoding}
	 * @overload
	 * @returns {Buffer} digest
	 */
	/**
	 * Calculates the digest {@link https://nodejs.org/api/crypto.html#crypto_hash_digest_encoding}
	 * @overload
	 * @param {string} encoding encoding of the return value
	 * @returns {string} digest
	 */
	/**
	 * Calculates the digest {@link https://nodejs.org/api/crypto.html#crypto_hash_digest_encoding}
	 * @param {string=} encoding encoding of the return value
	 * @returns {string | Buffer} digest
	 */
	digest(encoding) {
		return this._hash.digest(/** @type {BinaryToTextEncoding} */ (encoding));
	}
}

/** @type {Configuration} */
module.exports = {
	output: {
		hashDigest: "base64",
		hashDigestLength: 25,
		hashFunction: SHA256Hash,
		hashSalt: "salt"
	}
};
