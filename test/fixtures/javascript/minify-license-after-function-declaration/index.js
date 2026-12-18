(function () {
	function identity(value, type) {
		return value;
	}
	/** @license Example 1.0 */
	function readA(input) {
		const value = identity(input);
		return value.a;
	}
	function readB(input) {
		const value = identity(input);
		return value.b;
	}
	console.log(readA({ a: 1 }), readA({ a: 2 }), readB({ b: 3 }), readB({ b: 4 }));
})();
