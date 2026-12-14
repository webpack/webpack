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

(function (value = 1) {
 var value;
 value = 3;
 console.log("literal default", value);
})();
(function (...values) {
 var values;
 console.log("rest redeclaration", values.length);
})(1, 2);
(function ([value]) {
 var value;
 console.log("pattern redeclaration", value);
})([4]);
(function (value = 1, Reader = class { read() { return value; } }) {
 var value;
 value++;
 console.log("class closure", new Reader().read(), value);
})();
(function (value = 1, read = eval("() => value")) {
 var value;
 value++;
 console.log("eval closure", read(), value);
})();
