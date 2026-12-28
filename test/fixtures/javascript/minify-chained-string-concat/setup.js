var trace = [];
var first = {
	[Symbol.toPrimitive](hint) {
		trace.push("first " + hint);
		return "one";
	}
};
var second = {
	[Symbol.toPrimitive](hint) {
		trace.push("second " + hint);
		return "two";
	}
};
