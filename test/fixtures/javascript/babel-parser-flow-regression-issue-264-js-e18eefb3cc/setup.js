console.throwAt = "";
console.operands = {
	left: {
		valueOf: function () {
			console.log("convert", "left");
			if (console.throwAt === "convert-left") throw Error("authored left");
			return 1;
		}
	},
	right: {
		valueOf: function () {
			console.log("convert", "right");
			if (console.throwAt === "convert-right") throw Error("authored right");
			return 2;
		}
	}
};
console.value = function (name) {
	console.log("get", name, this === console);
	if (console.throwAt === "get-" + name) throw Error("authored get " + name);
	return console.operands[name];
};
Object.defineProperty(Function("return this")(), "age", {
	configurable: true,
	get: function () {
		console.log("age");
		return console.operands.left;
	}
});
