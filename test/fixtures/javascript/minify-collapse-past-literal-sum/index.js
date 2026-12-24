function warnUnsafe(names, error) {
	if (names.size > 0) {
		var sorted = sortNames(names);
		error(
			"Using UNSAFE_componentWillMount in strict mode is not recommended. " +
				"Please update the following components: %s",
			sorted
		);
	}
}
function keepsBigIntSum(names, error) {
	var sorted = sortNames(names);
	error(1n + 2n, sorted);
}
function keepsRegExpSum(names, error) {
	var sorted = sortNames(names);
	error(/a/ + "b", sorted);
}
module.exports = { warnUnsafe, keepsBigIntSum, keepsRegExpSum };
