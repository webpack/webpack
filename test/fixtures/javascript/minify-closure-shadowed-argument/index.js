function capture(input) {
	return (function (bound) {
		return function (input) {
			return bound + input;
		};
	})(input);
}
console.log(capture(7)(3), capture(2)(5));
