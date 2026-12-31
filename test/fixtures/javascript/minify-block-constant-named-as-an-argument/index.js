function call(f) {
	return f(1);
}
(function () {
	function outer(y, e) {
		let value = inner(y === e ? 1 : e);
	}
	function inner(item) {
		const e = String(console.log(item)).replace(/s/g, "y");
		return call((other) => call((x) => e));
	}
	function start(value, x) {
		return outer(value, [x, value]);
	}
	console.log(start(4, 5));
})();
