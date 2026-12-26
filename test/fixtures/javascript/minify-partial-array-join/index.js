function joinedEmpty(first, last) {
	return [first(), "foo", 1, 2, 3, "bar", last()].join("");
}
function joinedComma(first, last) {
	return [first(), 1, 2, null, void 0, "foo", "bar", last()].join();
}
function joinedNull(first, last) {
	return [first(), 1, 2, null, void 0, "foo", "bar", last()].join(null);
}
function joinedVoid(first, last, observe) {
	return [first(), 1, 2, void observe(), 3, 4, last()].join("");
}
function joinedSpread(values) {
	return [1, 2, ...values, 3, 4].join("");
}
function joinedPair(first) {
	return [first(), "LEFT", "RIGHT"].join("");
}
function joinedStrings(first) {
	return [first(), "alpha", "beta", "gamma"].join("");
}
