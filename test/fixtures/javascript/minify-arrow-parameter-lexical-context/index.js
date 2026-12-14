(function () {
	console.log(((value = arguments[0]) => value)());
	console.log((({ value = arguments.length } = {}) => value)());
	console.log(((value = () => arguments.length) => value())());
	console.log(((value = new.target) => value)());
	console.log(((value = function () { return arguments.length; }) => value(1, 2))());
})();

var choice = 0;
console.log(function () {
	if (choice) return arguments[0];
	return arguments.length;
}());

function makeReader() {
	function read() {
		return this && this.value || "bare";
	}
	return function () {
		return read();
	};
}
console.log(makeReader().call({ value: "bound" }));

(function () {
	"use strict";
	console.log(((value = this) => value === undefined)());
})();

var ticks = 2;
(function () {
	if (ticks-- <= 0) return;
	console.log(((value = arguments[new function () {
		console.log("key");
	}()]) => "done")());
})();
