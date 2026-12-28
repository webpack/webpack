function elsewhere() {
	var local = 7;
	return eval("local");
}
function pure(value) {
	var fallback = 3;
	value ||= fallback;
	return value;
}
console.log(elsewhere());
console.log(pure(0), pure(1));
