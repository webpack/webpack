// A method's body lists its statements as a function's does, calls printing in it.
globalThis.order = [];
globalThis.note = function (value) {
	globalThis.order.push(value);
	return value;
};
globalThis.Methods = class {
	returned(value) {
		if (value) return 1;
		globalThis.note("returned");
		return 3;
	}
	static nothing(value) {
		if (globalThis.note("test")) return value;
		[
			((first, second) => {
				const unused = ((inner) => {
					return void 0;
				})();
				return { x: 1 };
			})(value)
		];
		globalThis.note("rest");
		return value;
	}
};
globalThis.object = {
	declared(value) {
		if (value) return;
		const unread = ((first) => {
			return ((inner, other) => {})(value ? /x/ : first);
		})();
		globalThis.note("declared");
		return value;
	},
	passed(value) {
		const taken = value;
		const unread = (function (first, second) {
			return second ? (() => {})(globalThis.note, 1) : void 0;
		})();
		return globalThis.note("passed"), taken;
	}
};
console.log(
	JSON.stringify([
		new globalThis.Methods().returned(0),
		new globalThis.Methods().returned(1),
		globalThis.Methods.nothing(2),
		typeof globalThis.object.declared(1),
		globalThis.object.declared(0),
		globalThis.object.passed(4),
		globalThis.order
	])
);
