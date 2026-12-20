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
var used = 0;
function use() {
	used++;
}
function tested(target, fallback) {
	var picked = (function () {
		if (target.key) return target.value;
		return fallback;
	})();
	if (picked) use();
	return used;
}
console.log(
	declared({ p: 1 }),
	assigned({}),
	joined(1, 0),
	joined(0, 1),
	tested({ key: 1, value: 1 }, 0),
	tested({}, 0)
);
