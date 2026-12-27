var trace = [];
var scalar = (value) => value + 1;
console.log(scalar(1));
scalar = (value) => value + 2;
console.log(scalar(1));
var object = {
	get value() {
		trace.push("get");
		return 4;
	},
	set value(value) {
		trace.push("set:" + value);
	}
};
var read = (value) => object.value + value;
console.log(read(2));
object.value = 7;
console.log(trace.join("|"));
