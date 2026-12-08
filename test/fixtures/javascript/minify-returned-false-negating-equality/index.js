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
var checks = [() => true, () => 0];
for (var check of checks) {
	console.log(
		sameKeys(1, [1, 2], ["a", "b"], check),
		sameKeys(1, [1], ["a", "b"], check),
		looseKeys(1, { length: "2" }, ["a", "b"], check),
		looseKeys(1, [1], ["a", "b"], check)
	);
}
