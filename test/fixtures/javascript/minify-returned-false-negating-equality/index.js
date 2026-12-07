function sameKeys(actual, expected, keys, check) {
	if (keys.length !== expected.length) {
		return false;
	}
	return check(actual, expected, keys);
}
function looseKeys(actual, expected, keys, check) {
	if (keys.length == expected.length) return false;
	return check(actual, expected, keys) || expected;
}
module.exports = { sameKeys, looseKeys };
