var log = [];
function g(value) {
	log.push(value);
	return value;
}
// A body of expressions, then a `return`, joins them to the value it returns.
function joined(a) {
	if (a) {
		g(1);
		return g(2);
	}
	return g(3);
}
function chained(a, b) {
	if (a) {
		g(4);
		g(5);
		return g(6);
	}
	if (b) return g(7);
	return log.length;
}
var arrow = (a) => {
	if (a) {
		g(9);
		return g(10);
	}
	return g(11);
};
// A statement opening as a function after another keeps the block.
function opens(a) {
	if (a) {
		g(12);
		(function () {
			g(13);
		}).call(this);
		return g(14);
	}
	return g(15);
}
// asm.js joins no statements, a branch's block neither.
function asm() {
	"use asm";
	function inner(a) {
		if (a) {
			g("p");
			g("q");
		} else g("r");
	}
	return inner;
}
for (var a = 0; a < 2; a++) {
	joined(a);
	chained(a, 1 - a);
	arrow(a);
	opens(a);
	asm()(a);
}
console.log(log.join());
