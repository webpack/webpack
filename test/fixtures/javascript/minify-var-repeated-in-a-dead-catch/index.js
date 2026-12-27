var log = [];
function nested() {
	try {
	} catch (error) {
		var value = read();
		try {
			var value = read();
		} catch (inner) {}
	}
	return value;
}
function deeper() {
	try {
	} catch (error) {
		var kind = 1;
		try {
			var kind = 2;
		} catch (inner) {
			var kind = 3;
		}
	}
	return typeof kind;
}
function read() {
	return 1;
}
log.push(nested(), deeper());
console.log(log.join(","));
