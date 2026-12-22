// Statements of a function printing as one value join it as items of a sequence.
globalThis.order = [];
globalThis.note = function (value) {
	globalThis.order.push(value);
	return value;
};
globalThis.check0 = function (value) {
	(function () {
		if (value) return globalThis.note("exit");
		globalThis.note("item");
		return ((first, second) => {
			[first];
		})(globalThis.note("first"), globalThis.note("second"));
	})();
	return value;
};
globalThis.check1 = function (value) {
	const unread = ((first, second) => {
		if (first) return globalThis.note("taken");
		second ? globalThis.note("never") : first;
		return globalThis.note("last");
	})(globalThis.note(value));
	return value;
};
globalThis.check2 = function (value) {
	((first) => {
		const unread = ((inner) => {
			((flag) => {
				const other = (function () {
					globalThis.note("one");
					return globalThis.note("two");
				})();
				if (flag) {
				}
				return globalThis.note("three");
			})(globalThis.note("zero"), 1);
			globalThis.note("four");
		})();
		return 1;
	})(1);
	return value;
};
console.log(
	JSON.stringify([
		typeof globalThis.check0(1),
		globalThis.check0(0),
		typeof globalThis.check1(1),
		globalThis.check1(0),
		typeof globalThis.check2(1),
		globalThis.check2(0),
		globalThis.order
	])
);
