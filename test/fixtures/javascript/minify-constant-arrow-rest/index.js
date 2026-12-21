var zero = () => 0;
var append = (function (...values) {
	return function () {
		return [values, zero()][0].push(0);
	};
})(1);
console.log(append(), append());
