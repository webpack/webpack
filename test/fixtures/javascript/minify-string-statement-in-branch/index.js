// A string alone in a branch of a function called in place hung the minifier.
globalThis.order = [];
globalThis.note = function (value) {
	globalThis.order.push(value);
	return value;
};
globalThis.check0 = function () {
	((flag) => {
		if (flag) {
			"text";
		}
		return globalThis.note("arrow");
	})();
};
globalThis.check1 = function () {
	(function (flag) {
		if (flag) {
			"text";
		}
		globalThis.note("function");
	})(1);
};
console.log(
	JSON.stringify([
		typeof globalThis.check0(1),
		globalThis.check0(0),
		typeof globalThis.check1(1),
		globalThis.check1(0),
		globalThis.order
	])
);
