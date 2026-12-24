globalThis.shared = "shared";
var log = [];
function note(value) {
	log.push(value);
	return value;
}
function returned(value) {
	var unread = note("unread");
	run(1);
	return value;
	function run(count) {
		count = shared;
	}
}
function logged(value) {
	var unread = note("first"),
		other = note("second");
	run(1);
	note(value);
	function run(count) {
		count = shared;
	}
}
logged("logged");
console.log(returned("returned"), log.join());
