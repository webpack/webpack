Array.prototype.toString = function () {
	return "7";
};
/**
 * @param {number} flag an opaque value
 * @returns {number[]} the numeric conversions
 */
function convert(flag) {
	return [+[flag === 1, null], -[flag === 1, null], +[0, ...[flag === 1], 1]];
}
console.log(JSON.stringify(convert(1)));
