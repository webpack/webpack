// A parameter spelling its function's own name still prints, unread as it is,
// so no name it reads from outside takes its new one.
class Made {
	static size = 1;
}
var later;
function make() {
	return function e(e) {
		return new Made();
	}.call(null, later);
}
console.log(make() instanceof Made, Made.size);
