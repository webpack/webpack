var log = [];
(function () {
	function debugCast(value, type) {
		return value;
	}
	function read(target) {
		let cast = debugCast(target);
		return cast.a + cast.b;
	}
	function member(target) {
		return debugCast(target).c + debugCast(target.inner).d;
	}
	function sum(a, b) {
		return debugCast(a + b);
	}
	function assigned(target) {
		var cast;
		cast = debugCast(target, 1);
		return cast.a;
	}
	var named = debugCast(function () {});
	var fromThis = {
		value: 7,
		get: function () {
			return debugCast(this).value;
		}
	};
	log.push(
		read({ a: 1, b: 2 }),
		member({ c: 3, inner: { d: 4 } }),
		sum(5, 6),
		assigned({ a: 8 }),
		named.name,
		fromThis.get()
	);
})();
console.log(log.join(","));
