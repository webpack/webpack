// A call whose function runs nothing leaves no operand, item or value behind.
globalThis.order = [];
globalThis.note = function (value) {
	globalThis.order.push(value);
	return value;
};
globalThis.check0 = function (value) {
	if (value) {
		if (globalThis.note("a")) {
			(() => {
				let unused = /x/;
				return [1];
			})();
		}
	}
	return value;
};
globalThis.check1 = function (value) {
	if (value) {
		if (globalThis.note("b")) {
			(function () {
				let first = globalThis.note("c");
				if (value) return void 0;
			})(value);
		}
	}
	return value;
};
globalThis.check2 = function (value) {
	const first = (() => {
		let unused = void 0;
	})();
	const second = (() => {
		(() => {})();
	})();
	return value;
};
globalThis.check3 = function (value) {
	((flag) => {
		if (flag) {
			1;
		}
		return globalThis.note("d");
	})([globalThis.note("e")]);
	return value;
};
globalThis.check4 = function (value) {
	const unread = ((outer) => {
		return ((inner) => {
			let first = globalThis.note("f");
			return (() => {
				if (outer) return value;
				({ x: 1 });
			})();
		})();
	})();
	return value;
};
globalThis.arrow = (value) => {
	if (globalThis.note(value)) return [1];
	[value],
		((first) => {
			if (first) return globalThis.note(value);
			() => 1;
			return value;
		})();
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
		typeof globalThis.check3(1),
		globalThis.check3(0),
		typeof globalThis.check4(1),
		globalThis.check4(0),
		globalThis.arrow(1),
		globalThis.arrow(0),
		globalThis.order
	])
);
