console.checkRotation = function (value) {
	return "a" + ("b" + value + "c");
};
function show(value) {
	try {
		console.log(console.checkRotation(value));
	} catch (error) {
		console.log(error.name);
	}
}
show({
	[Symbol.toPrimitive](hint) {
		console.log("primitive", hint);
		return "X";
	}
});
show({
	valueOf() {
		console.log("valueOf");
		return {};
	},
	toString() {
		console.log("toString");
		return "Y";
	}
});
show({
	get [Symbol.toPrimitive]() {
		console.log("get");
		return function (hint) {
			console.log("hint", hint);
			return "Z";
		};
	}
});
show({
	valueOf() {
		console.log("throw");
		throw Error("stop");
	}
});
show(Symbol("value"));
show(2n);
show(null);
show({
	[Symbol.toPrimitive](hint) {
		console.log("symbol", hint);
		return Symbol("result");
	}
});
console.checkRotationTail = function (input) {
	return "a" + ("b" + input.value + input.read());
};
console.log(
	console.checkRotationTail({
		value: {
			valueOf() {
				console.log("x");
				return "X";
			}
		},
		read() {
			console.log("tail");
			return "c";
		}
	})
);
