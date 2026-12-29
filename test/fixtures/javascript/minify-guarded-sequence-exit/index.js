const trace = [];
function select(value) {
	switch (value) {
		case "keep":
			trace.push(value);
			break;
		default:
			return trace.push("skip"), null;
	}
	return trace.push("done"), trace.length;
}
console.log(select("skip"), select("keep"), trace.join());
