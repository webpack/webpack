(function (value = 1, read = () => value) {
	var value;
	value++;
	console.log(read(), value);
})();

(function (value = 1, read = () => value) {
	var value;
	function set() {
		value = 3;
	}
	set();
	console.log(read(), value);
})();

(function (value, read = function () { return value; }) {
	var value;
	function set() {
		value = 5;
	}
	set();
	console.log(read(), value);
})(2);

(function ({ value } = { value: 4 }, read = () => value) {
	var value;
	function set() {
		value = 7;
	}
	set();
	console.log(read(), value);
})();

(function (value = 1, read = () => value) {
	var value = 3;
	console.log(read(), value);
})();

(function (value, ...rest) {
	var value;
	function set() {
		value = 9;
	}
	set();
	console.log(value, rest.join());
})(1, 2, 3);

(function (value) {
	var value;
	value++;
	console.log(value);
})(5);
