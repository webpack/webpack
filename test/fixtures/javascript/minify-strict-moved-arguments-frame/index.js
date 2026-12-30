"use strict";
function collect() {
	console.log("count", arguments.length);
	return arguments[0] + arguments[1];
}
globalThis.run = function (value) {
	return collect(value, 2);
};
console.log(globalThis.run(3));
