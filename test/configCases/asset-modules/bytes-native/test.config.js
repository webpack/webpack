"use strict";

/** @import { Configuration } from "../../../../" */

module.exports = {
	// The case snapshots the decoder runtime webpack generates.
	unminified: true,
	/**
	 * Supply the API on older test hosts without changing their global objects.
	 * @param {{ Uint8Array?: typeof Uint8Array, Buffer?: typeof Buffer, EXPECT_NATIVE?: boolean, EXPECT_NO_BUFFER?: boolean, nativeDecodeCalls?: () => number }} scope module scope
	 * @param {Configuration} options configuration
	 * @returns {void}
	 */
	moduleScope(scope, options) {
		let calls = 0;
		scope.EXPECT_NATIVE = options.name.startsWith("native-");
		scope.EXPECT_NO_BUFFER = options.name.includes("neutral");
		scope.nativeDecodeCalls = () => calls;
		scope.Uint8Array = class extends Uint8Array {
			/**
			 * @param {string} value encoded bytes
			 * @returns {Uint8Array} decoded bytes
			 */
			static fromBase64(value) {
				calls++;
				return new this(Buffer.from(value, "base64"));
			}
		};
		if (options.name.includes("neutral")) scope.Buffer = undefined;
	}
};
