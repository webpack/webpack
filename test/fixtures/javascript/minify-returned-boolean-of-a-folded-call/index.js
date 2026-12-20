function isSet(value) {
	return value != null;
}
function isLow(value) {
	return value < 5;
}
function isKey(value) {
	if (value == null || isSet(value)) {
		return true;
	}
	return false;
}
function isSmall(value) {
	if (value && isLow(value)) return true;
	return false;
}
function isTruthy(value) {
	if (value && value.length) return true;
	return false;
}
console.log(isKey(1), isKey(null), isSmall(3), isSmall(9), isTruthy("a"), isTruthy(""));
