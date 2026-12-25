// A `var` setting nothing stays where only a function a block holds declares its
// name too, which may never run; one the body declares takes its place.
const log = [];
const note = (value) => log.push(typeof value);
function dead() {
	var named;
	if (0) {
		function named() {
			return 1;
		}
	}
	note(named);
}
function maybe(kind) {
	var named;
	note(named);
	if (kind) {
		function named() {
			return 2;
		}
	}
	note(named);
}
function body() {
	var named;
	note(named);
	function named() {
		return 3;
	}
}
function looped() {
	var named;
	while (false) {
		function named() {}
	}
	return named;
}
dead();
maybe(0);
maybe(1);
body();
note(looped());
console.log(log.join());
