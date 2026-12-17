// A different call, an `else` after the chain or an assignment printing
// in parentheses keeps the chain; a braced `else` or a sequence test joins.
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
	if (t(i & 1)) x(11);
	else if ((t(i & 8), t(i & 2))) x(11);
	log.push("sequence");
}
for (var i = 0; i < 4; i++) run(i);
console.log(log.join());
