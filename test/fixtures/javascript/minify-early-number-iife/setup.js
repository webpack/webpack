var trace = [];
var resultMode = 0;
function sideeffect1() {
	trace.push("first");
	return { valueOf() { trace.push("convert first"); return 7; } };
}
function sideeffect2() {
	trace.push("second");
	return { valueOf() {
		trace.push("convert second");
		return resultMode === 1 ? Symbol() : resultMode === 2 ? 3n : 3;
	} };
}
