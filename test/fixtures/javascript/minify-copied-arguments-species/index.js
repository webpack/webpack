function collect() {
	var values = [];
	for (var index = 0; index < arguments.length; index++) {
		values[index] = arguments[index];
	}
	return values.concat(0);
}
globalThis.previous = Array.prototype.concat;
try {
	Array.prototype.concat = function () {
		return this.length;
	};
	console.log("concat", collect(1, 2), collect(3));
} finally {
	Array.prototype.concat = globalThis.previous;
}
