var log = [];
// A function called only after the `let` is set reads its constant.
function late() {
	let size = 3;
	function read() {
		return size * 2;
	}
	return read() + read();
}
// A call before the declarator would throw, so the read stays.
function early() {
	try {
		read();
	} catch (error) {
		log.push(error.name);
	}
	let size = 3;
	function read() {
		return size * 2;
	}
	return read() + read();
}
// A call from another function may run before the declarator.
function nested(run) {
	function other() {
		return read() + read();
	}
	if (run) {
		try {
			other();
		} catch (error) {
			log.push(error.name);
		}
	}
	let size = 3;
	function read() {
		return size * 2;
	}
	return other();
}
log.push(late(), early(), nested(false), nested(true));
console.log(JSON.stringify(log));
