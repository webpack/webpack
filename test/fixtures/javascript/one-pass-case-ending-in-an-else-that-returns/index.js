// A `switch` made an `if` keeps what the branch before a returning `else` runs.
var log = [];
function only(value) {
	switch (value) {
		case 1:
			if (log.length) log.push("only");
			else return "first";
	}
	log.push("after");
}
function either(value) {
	switch (value) {
		case 1:
			if (log.length > 9) return "full";
			else log.push("either");
			break;
		default:
			if (log.length) log.push("other");
			else return "never";
	}
	return log.length;
}
console.log(only(1), only(2), only(1), either(1), either(2), log.join());
