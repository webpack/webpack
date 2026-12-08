var log = [];
function use(name) {
	log.push(name);
}
function plain(x) {
	if (x) return;
	use("plain");
}
function negated(x) {
	if (!x) return;
	use("negated");
}
function both(a, b, c, d) {
	if (!(a === b && c === d)) return;
	use("both");
}
function looped(limit) {
	for (var i = 0; i < limit; i++) {
		if (i === 1) continue;
		use("loop" + i);
	}
}
plain(0);
plain(1);
negated(0);
negated(1);
both(1, 1, 2, 2);
both(1, 2, 3, 3);
looped(3);
console.log(log.join());
