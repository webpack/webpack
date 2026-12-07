var log = [];
function g(value) {
	log.push(value);
	return value;
}
// Expressions between an exit and the `return` after it join its value.
function between(a) {
	if (a) return g(1);
	g(2);
	g(3);
	return g(4);
}
function lifted(a) {
	if (a) return g(5);
	else {
		g(6);
		return g(7);
	}
}
function blocks(a) {
	if (a) {
		g(8);
		return g(9);
	}
	g(10);
	return g(11);
}
var arrow = (a) => {
	if (a) return g(12);
	g(13);
	return g(14);
};
// One printing nothing leaves the `return` the next statement.
function nothing(a) {
	if (a) return g(15);
	0;
	return log.length;
}
// Inside a branch printing as a value, as in a chain of them.
function nested(a, b) {
	if (a === 9) return log.length;
	if (a) {
		if (b) return g(19);
		g(20);
		g(21);
		return log.length;
	}
	return g(22);
}
// A negated test swaps the branches, the block's expressions joining.
function swapped(a) {
	if (!a) {
		g(23);
		return log.length;
	}
	return g(24);
}
// A comparison negated whole guards the expressions after it.
function guarded(a, b) {
	if (a < b) return;
	g(17);
	g(18);
}
for (var a = 0; a < 2; a++) {
	between(a);
	lifted(a);
	blocks(a);
	arrow(a);
	nothing(a);
	guarded(a, 1);
	nested(a, 1 - a);
	swapped(a);
}
console.log(log.join());
