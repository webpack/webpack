var hosts = {};
function parse(a, b) {
	var result;
	if (a) {
		result = read(a);
		if (!result) return 1;
		b.host = result;
	} else {
		result = read(b);
		b.host = result;
	}
}
function read(value) {
	return value;
}
function chained(a, o) {
	var parts = [a.x, o.x];
	a = o = null;
	return function () {
		return parts.join();
	};
}
parse(0, hosts);
console.log(chained({ x: 1 }, { x: 2 })());
console.log(hosts.host === hosts);
