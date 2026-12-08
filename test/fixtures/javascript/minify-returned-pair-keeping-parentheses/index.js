var steps = 0;
function again() {
	return steps++ < 2;
}
function declared(obj) {
	for (
		var x = (function () {
			if ("p" in obj) return 1;
			return 2;
		})();
		again();

	)
		x++;
	return x;
}
function assigned(obj) {
	var x;
	for (
		x = (function () {
			if ("p" in obj) return 1;
			return 2;
		})();
		again();

	)
		x++;
	return x;
}
function joined(a, b) {
	if (a) return a;
	return (function () {
		if (b) return 2;
		return 3;
	})();
}
console.log(declared({ p: 1 }), assigned({}), joined(1, 0), joined(0, 1));
