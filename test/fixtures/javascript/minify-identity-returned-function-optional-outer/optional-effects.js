const forward = (value) => value;
var seen = [];
console.log(
	forward((value) => value + 1)?.((seen.push("argument"), 1)),
	forward((value) => {
		seen.push("body");
		return value;
	})?.(2),
	seen.join("|")
);
