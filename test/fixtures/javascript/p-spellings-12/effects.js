var trace = [];
var scalar = (value) => !!value;
function mark(value) {
	trace.push(value);
	return value;
}
var input = {
	get value() {
		trace.push("get");
		return 0;
	}
};
console.log(scalar(0), scalar(1));
console.log(scalar(mark(0)), scalar(1, mark("extra")), scalar(input.value));
console.log(scalar(0), scalar(1), trace.join("|"));
