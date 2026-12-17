// A different call, an `else` after the chain or an assignment printing
// in parentheses keeps the chain as it prints; a braced `else` still joins.
var log = [];
function x(value) {
	log.push("x" + value);
}
function t(value) {
	log.push(value);
	return value;
}
function run(i) {
	var text = "";
	log.push("run");
	if (t(i & 1)) x(6);
	else if (t(i & 2)) x(7);
	log.push("different");
	if (t(i & 1)) x(8);
	else if (t(i & 2)) x(8);
	else x(9);
	log.push("else");
	if (t(i & 1)) text += "a";
	else if (t(i & 2)) text += "a";
	log.push(text);
	if (t(i & 1)) x(10);
	else {
		if (t(i & 2)) x(10);
	}
	log.push("block");
}
for (var i = 0; i < 4; i++) run(i);
console.log(log.join());
