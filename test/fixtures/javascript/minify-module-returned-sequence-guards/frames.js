var trace = [];
function record(value) {
	trace.push(value);
	return value;
}
console.log(
	(function () {
		return (record("this"), this === undefined);
	})()
);
console.log(
	(function (value) {
		return (record("arguments"), arguments[0]);
	})(6)
);
console.log(
	(function named() {
		return (record("name"), typeof named);
	})()
);
console.log(
	(function (local) {
		return (record("eval"), eval("local"));
	})(7)
);
console.log(
	(function (local) {
		return (
			record("class"),
			class {
				static value = eval("local");
			}
		);
	})(8).value
);
console.log(
	(function (outer) {
		return (function () {
			return (record("capture"), () => outer);
		})();
	})(9)()
);
for (const fn of [
	function (a = b, b = 0) {
		return (record("later-body"), 2);
	},
	function (a = a) {
		return (record("self-body"), 2);
	},
	function (
		a = (function () {
			return b;
		})(),
		b = 0
	) {
		return (record("nested-body"), 2);
	}
]) {
	try {
		console.log(fn());
	} catch (error) {
		console.log(error.name);
	}
}
console.log(
	(function () {
		try {
			return (record("try"), 3);
		} finally {
			record("finally");
		}
	})()
);
console.log(trace.join(","), "after");
