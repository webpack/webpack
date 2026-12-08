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
parse(0, hosts);
console.log(hosts.host === hosts);
