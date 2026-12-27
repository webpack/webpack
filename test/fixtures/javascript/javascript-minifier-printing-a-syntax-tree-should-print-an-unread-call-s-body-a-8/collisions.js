function scalar(a) {
	if (a) return 1;
	return 2;
}
function outer() {
	function scalar(a) {
		return a + 4;
	}
	return scalar(1);
}
function other(scalar) {
	return scalar;
}
console.log(scalar(0), scalar(1), outer(), other(7));
