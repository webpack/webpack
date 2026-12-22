// A parameter staying takes no name an argument moved beside it reads.
globalThis.order = [];
globalThis.note = function (value) {
	globalThis.order.push(value);
	return value;
};
globalThis.check0 = function (value) {
	((kept) => {
		((first, second) => {
			return second;
		})(kept, globalThis.note(value));
	})("wrong");
	return value;
};
globalThis.check1 = function (value) {
	((kept) => {
		((first, second) => {
			globalThis.note(second);
		})(kept, globalThis.note(value));
	})("wrong");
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
