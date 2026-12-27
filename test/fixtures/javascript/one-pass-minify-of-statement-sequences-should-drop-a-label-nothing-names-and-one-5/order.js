var trace = [];
function test(i) {
	trace.push("test" + i);
	return i < 3;
}
L: for (let i = (trace.push("init"), 0); test(i); trace.push("update" + i), i++)
	switch ((trace.push("guard" + i), i)) {
		case 1:
			break L;
		default:
			trace.push("body" + i);
	}
console.log(trace.join(","));
