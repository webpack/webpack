var trace = [];
var defaults = (value = (trace.push("default"), 4)) => value;
var apart = ({ value }) => value;
var rest = (...values) => values.length;
var first = (value) => value;
console.log(
	defaults(),
	apart({
		get value() {
			trace.push("get");
			return 6;
		}
	}),
	rest(1, 2)
);
console.log(first(), first(3, trace.push("extra")), first(...[7]));
console.log(trace.join("|"));
