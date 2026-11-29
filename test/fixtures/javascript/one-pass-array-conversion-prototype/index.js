Array.prototype.__proto__ = {
	valueOf() {
		return 7;
	}
};
/**
 * @param {number} flag a runtime value
 * @returns {number[]} the numeric conversions
 */
function convert(flag) {
	return [+[flag === 1, null], -[flag === 1, null], +[0, ...[flag === 1], 1]];
}
console.log(JSON.stringify(convert(1)));
