"use strict";

/** @typedef {NonNullable<NonNullable<import("../../../../").Configuration["output"]>["hashFunction"]>} HashFunction */

// xxhashjs types `h32` as a plain function, but it also runs under `new`,
// which is how webpack calls a hash function
const h32 = /** @type {HashFunction} */ (
	/** @type {HashFunction | import("xxhashjs").HashInterface} */ (require("xxhashjs").h32)
);

/** @type {import("../../../../").Configuration[]} */
module.exports = [
	{
		output: {
			hashFunction: h32,
			hashDigest: "hex"
		}
	},
	{
		output: {
			hashFunction: h32,
			hashDigest: "base64url"
		}
	},
	{
		output: {
			hashFunction: h32,
			hashDigest: "base32"
		}
	},
	{
		output: {
			hashFunction: h32,
			hashDigest: "hex"
		}
	}
];
