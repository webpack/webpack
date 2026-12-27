console.values = { a: 1, b: 1, c: 1, d: 1, e: 11, f: 22 };
console.throwAt = "";
console.step = function (label, value) {
	console.log("step", label, this === console);
	if (console.throwAt === label) throw Error("authored " + label);
	return value;
};
console.destination = {
	get value() {
		console.log("get-lhs", this === console.destination);
		return 5;
	},
	set value(value) {
		console.log(
			"set-lhs",
			typeof value === "function" ? "function" : value,
			this === console.destination
		);
		if (typeof value === "function")
			console.log("function", value.name, value());
	}
};
Object.defineProperty(console, "target", {
	configurable: true,
	get: function () {
		console.log("target", this === console);
		return console.destination;
	}
});
console.key = {
	toString: function () {
		console.log("key-string");
		return "value";
	}
};
["a", "b", "c", "d", "e", "f"].forEach(function (name) {
	Object.defineProperty(Function("return this")(), name, {
		configurable: true,
		get: function () {
			console.log("global", name);
			if (console.throwAt === name) throw Error("authored " + name);
			return console.values[name];
		}
	});
});
Object.defineProperty(Function("return this")(), "x", {
	configurable: true,
	set: function (value) {
		console.log("set-x", value);
	}
});
