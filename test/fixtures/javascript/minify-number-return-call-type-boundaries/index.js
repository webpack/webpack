(function () {
	function added(value) { return value + 0; }
	function bigint(left, right) { return left | right; }
	function fallthrough(value) { if (value) return 0; }
	function nan(value) { return value * 0; }
	function signed(value) { return value * 1; }
	const arrow = (value) => +value;
	const argumentsFromGetters = {
		get nan() { console.log("read-nan"); return Infinity; },
		get zero() { console.log("read-zero"); return -0; }
	};
	console.log("plus", added("0") === 0);
	console.log("bigint", bigint(1n, 0n) === 1);
	console.log("fallthrough", fallthrough(false) === null);
	console.log("nan", nan(argumentsFromGetters.nan) === 0, nan(argumentsFromGetters.nan) !== 0);
	console.log("zero", signed(argumentsFromGetters.zero) === 0, 1 / signed(argumentsFromGetters.zero) === -Infinity);
	console.log("arrow", arrow("2") === 2);
})();
