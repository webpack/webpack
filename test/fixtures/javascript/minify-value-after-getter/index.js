globalThis.compute = function () {
	console.log("compute");
	return 3;
};
globalThis.readKey = function () {
	console.log("key");
	return "getter";
};
globalThis.plain = function () {
	var value = globalThis.compute();
	return {
		get getter() {
			return "value";
		},
		value
	};
};
globalThis.computed = function () {
	var value = globalThis.compute();
	return {
		get [globalThis.readKey()]() {
			return "value";
		},
		value
	};
};

console.log(globalThis.plain().value);
console.log(globalThis.computed().value);
