// What a `return` leaves unreached, or what it returns nothing of, joins no value.
globalThis.order = [];
globalThis.note = function (value) {
	globalThis.order.push(value);
	return value;
};
globalThis.dead = function (value) {
	if (value) globalThis.note("kept");
	else {
		globalThis.note("before");
		if (1) {
			return;
			const unreached = globalThis.note("dead");
		}
	}
};
globalThis.deadValue = function (value) {
	if (value) {
	} else {
		globalThis.note("value");
		if (1) {
			return globalThis.note("returned");
			const unreached = globalThis.note("dead");
		}
	}
};
globalThis.nothing = function (value) {
	return (function () {
		if (value) return 1;
		1;
		return (() => {
			globalThis.note("nothing");
		})();
	})();
};
globalThis.empty = function (value) {
	if (value) {
		(function (first) {
			let second = 1;
			return 1;
		})();
	} else {
		globalThis.note("empty");
	}
};
globalThis.known = function () {
	((first) => {
		if (first ? 1 : "always") return;
		globalThis.note("unreached");
	})(globalThis.note("argument"));
};
console.log(
	JSON.stringify([
		typeof globalThis.dead(1),
		typeof globalThis.dead(0),
		typeof globalThis.deadValue(1),
		globalThis.deadValue(0),
		globalThis.nothing(1),
		typeof globalThis.nothing(0),
		typeof globalThis.empty(1),
		typeof globalThis.empty(0),
		typeof globalThis.known(),
		globalThis.order
	])
);
