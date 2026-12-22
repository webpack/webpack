// What a function called in place returns last still runs where it prints.
globalThis.order = [];
globalThis.note = function (value) {
	globalThis.order.push(value);
	return value;
};
globalThis.check0 = function (value) {
	if (value)
		return (() => {
			((inner) => {
				return globalThis.note(inner);
			})("prefix");
			return globalThis.note("value");
		})();
	return value;
};
globalThis.check1 = function (value) {
	((inner) => {
		return (inner, void 0);
	})(globalThis.note("argument"));
	return value;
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
