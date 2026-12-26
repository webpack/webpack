// Each exit calls a function with a constant, one before a `var` that never
// runs: their arguments go, and what each call gives still tells them apart.
function pick(x) {
	if (x) {
		return less(1);
		var never = missing(1);
	} else {
		return less(2);
	}
	function less(x) {
		return 7 - x;
	}
}
function same(x) {
	if (x) {
		return less(3);
		var never = missing(1);
	} else {
		return less(3);
	}
	function less(x) {
		return 7 - x;
	}
}
console.log(pick(0), pick(1), same(0), same(1));
