function pure(value) {
	var fallback = 3;
	value ||= fallback;
	return value;
}
function defaulted(value = 1) {
	var fallback = 3;
	value ||= fallback;
	return value;
}
function rest(value, ...values) {
	value ||= values.length;
	return value;
}
console.log(pure(unknown), pure(0, record("extra")), defaulted(), defaulted(0), rest(0, 1, 2));
