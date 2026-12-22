globalThis.fn = function () {
	console.log(Array.prototype.join.call(arguments, "|"));
};
globalThis.x = {
	[Symbol.toPrimitive](hint) {
		console.log("x", hint);
		return "X";
	}
};
globalThis.y = {
	valueOf() {
		console.log("y valueOf");
		return "Y";
	}
};
