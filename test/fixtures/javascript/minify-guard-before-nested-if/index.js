// `if(a)return;if(b){if(c){d}}` ending a function continues one `if(!a&&b&&c)`.
globalThis.order = [];
globalThis.note = function (value) {
	globalThis.order.push(value);
	return value;
};
globalThis.check0 = function (value) {
	if (value) return;
	if (globalThis.note("a")) {
		if (globalThis.note("b")) {
			globalThis.note("both");
		}
	}
};
globalThis.check1 = function (value) {
	if (value) return;
	if (globalThis.note("a")) {
		if (globalThis.note("b")) {
			if (globalThis.note("c")) {
				globalThis.note("all");
			}
		}
	}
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
