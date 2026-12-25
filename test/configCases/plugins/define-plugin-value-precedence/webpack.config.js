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

/** @type {Record<string, () => number>} */
const keys = {
	// prettier-ignore
	[[[[[["nested"]]]][0][0][0][0]].join("-")]() {
		return 1;
	},
	[/[\]"]/.test("]") ? "regexp" : ""]() {
		return 1;
	},
	// prettier-ignore
	[/* ] */ ["comment"][0]]() {
		return 1;
	},
	// prettier-ignore
	[// ]"
	["line"][0]]() {
		return 1;
	}
};

const generators = {
	/**
	 * @returns {Generator<number>} the value
	 */
	*function() {
		yield 1;
	}
};

const words = {
	/**
	 * @returns {number} a value
	 */
	classify() {
		return 1;
	},
	/**
	 * @returns {Promise<number>} a value
	 */
	async functionality() {
		return 1;
	}
};

/**
 * @returns {Record<string, () => number>} methods whose keys need a function around them
 */
function getContextKeys() {
	return {
		[new.target ? "constructed" : "target"]() {
			return 1;
		}
	};
}

class Holder {
	/**
	 * @returns {number} a value
	 */
	static get accessor() {
		return 1;
	}
}

// what `static #hidden() {}` is, which Node.js 10 cannot parse
const hidden = Object.defineProperties(() => 1, {
	name: { value: "#hidden" },
	toString: { value: () => "#hidden() { return 1; }" }
});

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
			DETACHED: methods.detached,
			KEYS: keys,
			WORDS: words,
			CONTEXT_KEYS: getContextKeys(),
			GENERATORS: generators,
			PRIVATE: hidden,
			GETTER: /** @type {PropertyDescriptor} */ (
				Object.getOwnPropertyDescriptor(Holder, "accessor")
			).get
		})
	]
};
