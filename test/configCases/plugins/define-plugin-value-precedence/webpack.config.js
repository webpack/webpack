"use strict";

const { DefinePlugin } = require("../../../../");

/** @import { Configuration } from "../../../../" */

const methods = {
	/**
	 * @param {number} a value
	 * @returns {number} the value
	 */
	plain(a) {
		return a;
	},
	/**
	 * @param {number} a value
	 * @returns {Promise<number>} the value
	 */
	async later(a) {
		return a;
	},
	/**
	 * @param {number} a value
	 * @returns {Generator<number>} the value
	 */
	*list(a) {
		yield a;
	},
	/**
	 * @param {number} a value
	 * @returns {Promise<number>} the value
	 */
	// prettier-ignore
	async /* ( */ commented /* ) */ (a) {
		return a;
	},
	/**
	 * @param {number} a value
	 * @returns {number} the value
	 */
	async(a) {
		return a;
	},
	/**
	 * @param {number} a value
	 * @returns {number} the value
	 */
	function(a) {
		return a;
	},
	/**
	 * @param {number} a value
	 * @returns {number} the value
	 */
	[["computed", ["]"][0]].join("-")](a) {
		return a;
	},
	/**
	 * @param {number} a value
	 * @returns {number} the value
	 */
	// prettier-ignore
	banner // ////////////////////////////////////////////////////////////////////
	// A match that reads a run of slashes in many ways never ends.
	// ////////////////////////////////////////////////////////////////////////////
	(a) {
		return a;
	},
	/**
	 * @returns {boolean} whether it is called without a receiver
	 */
	detached() {
		return !this || !this.detached;
	},
	/**
	 * @returns {number} a value
	 */
	Infinity() {
		return 1;
	},
	/**
	 * @returns {string} the inherited text
	 */
	inherited() {
		return super.toString();
	},
	/**
	 * @param {number} a value
	 * @returns {number} the value
	 */
	"quoted-name"(a) {
		return a;
	}
};

/** @type {Configuration} */
module.exports = {
	target: ["node", "es2020"],
	plugins: [
		new DefinePlugin({
			INTEGER: 42,
			NEGATIVE: -1.5,
			NEGATIVE_INTEGER: -5,
			NEGATIVE_ZERO: -0,
			NEGATIVE_EXPONENT: -1e-7,
			NEGATIVE_BIGINT: BigInt(-7),
			INTEGER_CODE: JSON.stringify(42),
			NEGATIVE_CODE: JSON.stringify(-1.5),
			EXPRESSION_CODE: "-1 + 2",
			RUNTIME_INTEGER: DefinePlugin.runtimeValue(() => 42),
			RUNTIME_NEGATIVE: DefinePlugin.runtimeValue(() => -1.5),
			OBJECT: { integer: 42, negative: -1.5, list: [42, -1.5] },
			REGEXP: /b/,
			/**
			 * @param {number} a value
			 * @returns {number} the value
			 */
			FUNCTION(a) {
				return a;
			},
			ARROW: (/** @type {number} */ a) => a,
			ASYNC_ARROW: async (/** @type {number} */ a) => a,
			METHODS: methods,
			DETACHED: methods.detached
		})
	]
};
