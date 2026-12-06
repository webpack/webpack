var log = [];
function g(value) {
	log.push(value);
}
function h(value) {
	log.push("h" + value);
	return value;
}
function side() {
	log.push("side");
	return 2;
}
// A run of exits before several statements guards them by its negated tests.
function chain(a, b) {
	g(1);
	if (h(a)) return;
	if (h(b)) return;
	g(2);
	g(3);
}
// A run whose tests cost more negated one by one is negated whole.
function compare(a, b) {
	if (a < b) return;
	if (b > 1) return;
	g(4);
	g(5);
}
// Statements that print as a loop keep the braces they print in.
function braced(a, b) {
	if (h(a)) return;
	if (h(b)) return;
	g(7);
	(function () {
		for (var i = 0; i < 2; i++) g(i);
	})();
}
// A label on a declaration goes, which then folds as one without it.
function unread() {
	l: var v = side();
}
function joined() {
	l: var v = side();
	g(6);
}
function folded() {
	l: m: var v = 1,
		w = side(),
		z;
	g(w);
}
// A value its unread name leaves as a statement ends the `var`: the next
// declares its own name.
function split() {
	l: var a = side(),
		unused = h(8);
	var b = side();
	g(a + b);
}
for (var a = 0; a < 2; a++) {
	for (var b = 0; b < 2; b++) {
		chain(a, b);
		compare(a, b);
		braced(a, b);
	}
}
unread();
joined();
folded();
split();
console.log(log.join());
