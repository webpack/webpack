function read(objects, show) {
	var output = objects.shift();
	if (false) console.log("never");
	return show(output);
}
const object = {
	get show() {
		console.log("lookup");
		return function (output) {
			"use strict";
			console.log(this === undefined, output);
			return 9;
		};
	}
};
console.log(read([3], object.show));
function discard(output) {
	console.log(output);
}
console.log(discard([1]));
function pass(output) {
	return output;
}
function forward(output) {
	return pass(output);
}
console.log(forward(output => output + 1).call(null, 4));
let count = 0;
(function (output) {
	console.log(output, output);
})(++count);
console.log(count);
