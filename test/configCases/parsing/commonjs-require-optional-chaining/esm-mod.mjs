export const a = {
	b: "esm-ab",
	value: "esm-a",
	/**
	 * @param {string} suffix suffix
	 * @returns {string} value with suffix
	 */
	method(suffix) {
		return this.value + suffix;
	}
};
export const empty = {};
export const nil = null;
export const unused = "unused";
