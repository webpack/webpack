var log = [];
function run(w, a, b) {
	(function () {
		if (!w) return;
		log.push("call");
	})();
	(function () {
		if (!w.x) return;
		log.push("member");
		log.push("sequence");
	})();
	(function () {
		if (!(a + b)) return;
		log.push("sum");
	})();
	(function () {
		if (!(a || b)) return;
		log.push("grouped");
	})();
	(function () {
		if (!w) return;
		log.push(a ? "a" : "b");
	})();
	(function () {
		if (!w) return;
		a = a || b;
	})();
	return a;
}
log.push(run({ x: 1 }, 0, 1), run(0, 1, 0), run({}, 0, 0));
console.log(log.join());
