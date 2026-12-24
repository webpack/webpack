function collapsed(value) {
	var held;
	held = value ? 0 : 2;
	if ((1, held)) return "yes";
	else return "no";
}
function called(value, other) {
	var result;
	if ((nothing(), pick(value, other))) result = "yes";
	else result = "no";
	return result;
	function nothing() {}
	function pick(first, second) {
		return first ? second : 1;
	}
}
function kept(value) {
	var log = [];
	var held = value ? 0 : 1;
	if ((void 0, held)) log.push("kept");
	else log.push(value);
	return log.join();
}
console.log(
	collapsed(1),
	collapsed(0),
	called(1, 0),
	called(1, 1),
	called(0, 0),
	kept(1),
	kept(0)
);
