// A parameter a later edit leaves unread takes `0`, but where `arguments`
// may still read what is passed.
var log = [];
function cases(first, second) {
	switch (true) {
		case second:
			log.push("second");
			break;
		case first:
		default:
			log.push("default");
	}
}
function counted(first, second) {
	switch (true) {
		case second:
			return arguments[0];
		case first:
		default:
			return "default";
	}
}
cases(true, false);
cases(false, true);
console.log(log.join(), counted("kept", true), counted("other", false));
function ignored(first, second) {
	log.push(second);
}
ignored(void 0, "void");
console.log(
	(function (value, unused) {
		return value.x ? "x" : value;
	})({ x: 1 }),
	log.join()
);
