// A literal a `var` holds never takes the place of a name its one other
// reference writes, even where that write never runs.
var trace = [];
function after(test) {
	try {
		return "returned";
	} finally {
		trace.push("finally");
	}
	{
		var count = 5;
		while (test() && --count > 0) {}
	}
}
function looped(items) {
	var item = "first";
	for (item of items) trace.push(item);
}
function destructured(pair) {
	var head = 0;
	[head] = pair;
	trace.push(head);
}
function deleted() {
	var name = "kept";
	return delete name;
}
console.log(after(() => true), looped(["a", "b"]), destructured([7]), deleted());
console.log(trace.join());
