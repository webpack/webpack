var saved;
function captured(value) {
	var fallback = 3;
	value ||= fallback;
	saved = () => value;
	return value;
}
function nested(value) {
	var fallback = 4;
	value ||= fallback;
	function read() {
		return value;
	}
	return read();
}
console.log(captured(0), saved(), nested(0), nested(2));
