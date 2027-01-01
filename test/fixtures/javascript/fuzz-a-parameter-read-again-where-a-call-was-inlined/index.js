var e = 1;
function nothing() {}
function log(value, unused) {
	unused, console.log(e);
}
function check(value) {
	if (value) return log(0, value);
	return 0;
}
function run(item, key, e) {
	if (check(e)) {
	} else 0;
}
run(0, 0, nothing(0));
