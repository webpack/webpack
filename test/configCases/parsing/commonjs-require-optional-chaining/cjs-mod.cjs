exports.a = {
	b: { c: "abc" },
	value: "obj-a",
	/**
	 * @param {string} suffix suffix
	 * @returns {string} value with suffix
	 */
	method(suffix) {
		return this.value + suffix;
	}
};
exports.empty = {};
exports.undef = undefined;
exports.nil = null;
exports.topValue = "top";
/**
 * @param {string} suffix suffix
 * @returns {string} topValue with suffix
 */
exports.topMethod = function (suffix) {
	return this.topValue + suffix;
};
