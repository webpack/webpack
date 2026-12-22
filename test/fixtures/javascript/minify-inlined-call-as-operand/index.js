// What a call or sequence folds to takes parentheses as an operand of `&&` or `||`.
globalThis.order = [];
globalThis.note = function (value) {
	globalThis.order.push(value);
	return value;
};
globalThis.check0 = function (value) {
	const unread = ((first) => {
		if (value) return { x: 1 };
		return [(globalThis.note("a"), globalThis.note("b"))];
	})(globalThis.note("c"));
	return value;
};
globalThis.check1 = function (value) {
	const unread = value
		? 1
		: ((first) => {
				return globalThis.order ? globalThis.note("d") : globalThis.note("e");
			})(value);
	return value;
};
globalThis.check2 = function (value) {
	if (value) return (1, () => 1);
	return value;
};
globalThis.check3 = function (value) {
	return globalThis.note(value ? (1, () => 1) : value);
};
globalThis.check4 = function (value) {
	if (
		value
			? ((first) => {
					if (value) {
						let unused = value;
					}
					return 1;
				})(value)
			: (void 0, () => 1)
	)
		return "tested";
	return value;
};
globalThis.check5 = function (value) {
	globalThis.note("f");
	value
		? ((first) => {
				((second) => {
					if (first) {
						globalThis.note("g");
					}
					return void 0;
				})();
				let unused = 1;
			})()
		: globalThis.note("h");
	return value;
};
globalThis.check6 = function (value) {
	if (value) {
		((first) => {
			if (value) {
			} else {
				for (const item of [1, 2]) globalThis.note(item);
			}
		})("i");
	} else {
		if (globalThis.note("j")) return "else";
	}
	return value;
};
// rxjs: the `else` belongs to the first `if`, not the one the call prints.
globalThis.config = {};
(function () {
	function capture(error) {
		if (globalThis.config.sync && globalThis.context) {
			globalThis.context.thrown = true;
			globalThis.context.error = error;
		}
	}
	function report(error) {
		globalThis.note(error);
	}
	globalThis.handle = function (error) {
		if (globalThis.config.sync) {
			capture(error);
		} else {
			report(error);
		}
	};
})();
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
		globalThis.check4(1),
		globalThis.check4(0),
		globalThis.check5(1),
		globalThis.check5(0),
		globalThis.check6(1),
		globalThis.check6(0),
		typeof globalThis.handle("reported"),
		globalThis.order
	])
);
