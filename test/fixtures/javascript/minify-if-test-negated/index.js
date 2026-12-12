var log = [];
function check(a, b, c, d, e, f) {
	if (!((a == b || c == d) && e == f)) throw new Error("none");
	log.push("equal");
}
function typed(a, b) {
	if (!(typeof a < "u" && !b)) throw new Error("typed");
	log.push("typed");
}
function chained(a, b) {
	if (!(a.x && !b)) throw new Error("chained");
	log.push("chained");
}
function attempt(fn) {
	try {
		fn();
	} catch (error) {
		log.push(error.message);
	}
}
attempt(function () {
	check(1, 1, 0, 1, 2, 2);
});
attempt(function () {
	check(1, 0, 0, 1, 2, 2);
});
attempt(function () {
	typed(1, 0);
});
attempt(function () {
	typed(undefined, 0);
});
attempt(function () {
	chained({ x: 1 }, 0);
});
attempt(function () {
	chained({ x: 1 }, 1);
});
console.log(log.join());
