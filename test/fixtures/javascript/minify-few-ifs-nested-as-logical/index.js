var log = [];
function use(name) {
	log.push(name);
}
function nested(a, b, c) {
	if (a) if (b) if (c) use("all");
	if (!a) {
		if (!b) use("none");
	}
	return a;
}
nested(1, 1, 1);
nested(0, 0, 0);
nested(1, 0, 1);
console.log(log.join());
