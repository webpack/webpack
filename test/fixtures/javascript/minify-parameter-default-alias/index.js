console.log(
	(function (first, second = first, third = second) {
		return third;
	})(3)
);
console.log(
	(function (first, second = first, third = second) {
		return third;
	})(3, 4)
);
console.log(
	(function (first, second = first) {
		return [second, arguments.length];
	})(3)
);
console.log(
	(function (first, second = first) {
		return eval("first") + second;
	})(3)
);
