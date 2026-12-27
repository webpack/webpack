var trace = [];
function values(p) {
	var a = (trace.push("init"), p + 0),
		b = p + 10;
	return [a, a, b, b].join();
}
console.log(values((trace.push("argument"), 1)), trace.join("|"));
