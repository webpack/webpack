var log = [];
function wiggle(series, order) {
	var n, m, first;
	if (!((n = series.length) > 0) || !((m = (first = series[order[0]]).length) > 0))
		return;
	log.push(n, m);
	log.push(first[0]);
}
function grouped(a, b) {
	if (!(a, b > 0) || !(a.c || a.d)) return;
	log.push("grouped");
	log.push(b);
}
function* yielded(value, b) {
	if (!(yield value) || !b) return;
	log.push("yielded");
	log.push(b);
}
log.push(yielded(9, false).next().value);
wiggle([[7, 8]], [0]);
wiggle([], [0]);
grouped({ c: 1 }, 2);
grouped({}, 2);
console.log(log.join());
