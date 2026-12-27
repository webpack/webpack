var root = Function("return this")();
root.sink = function (value) {
	try {
		console.log("sink", value, BigInt(value) === BigInt(0));
	} catch (error) {
		console.log("sink", value, error.name, error.message);
	}
	return value;
};
root.box = {
	get log() {
		console.log("get log");
		return function (value) {
			console.log("box", this === box, value);
		};
	}
};
