"use strict";
console.log(function () {
	return result;
	function fallback(value) {
		return value || value();
	}
	function result(value) {
		fallback(value);
		return value;
	}
}()(42));

console.log(function () {
	return read;
	function read(value) {
		if (value > 1) return read(value - 1);
		return value;
	}
}()(3));

function argument() {
	console.log("argument");
	return 2;
}
console.log(function () {
	return named;
	function named(value) {
		console.log(arguments[0], value);
		return value;
	}
}()(argument()));
