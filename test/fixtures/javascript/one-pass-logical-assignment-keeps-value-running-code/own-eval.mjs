function pinned(value) {
	var fallback = 3;
	value ||= fallback;
	eval("value = value + 4");
	return value;
}
function nested(value) {
	function read() {
		return eval("value");
	}
	value ||= 6;
	return read();
}
console.log(pinned(0), pinned(1), nested(0), nested(2));
