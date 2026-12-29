let trace = [];
function side() {
	trace.push("item");
	return 2;
}
console.log([side()].missing + 1, trace.join());
