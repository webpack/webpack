(function () {
	"use strict";
	function divide(value) {
		return 300 / value;
	}
	function increment(value) {
		return value + 1;
	}
	function next(value) {
		console.log("next", value);
		return value;
	}
	console.log(divide(next(2)), divide(next(4)));
	console.log(increment(next(5)), increment(next(7)));
})();

(function () {
	"use strict";
	function increment(value) {
		return value + 1;
	}
	function exponent(value) {
		return value ** 2;
	}
	const object = {
		valueOf() {
			console.log("convert");
			return 4;
		}
	};
	console.log(increment(object), exponent(-3));
	try {
		console.log(increment(1n));
	} catch (error) {
		console.log(error.name);
	}
	console.log(exponent(2) + 1, 2 * exponent(3));
})();

(function () {
	function read(value) {
		return value + later;
	}
	try {
		read(1);
	} catch (error) {
		console.log(error.name);
	}
	const later = 5;
	console.log(read(2));
})();

(function () {
	function add(value) {
		return value + 1;
	}
	const escaped = [add];
	console.log(escaped[0](2), add(3));
})();

(function () {
	function inspect() {
		return inspect.caller.length;
	}
	function helper(value) {
		return value + 1;
	}
	console.log(helper({ valueOf: inspect }), helper({ valueOf: inspect }));
})();
