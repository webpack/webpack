function get(name) {
	console.log(name);
	return name;
}
function assigned(value) {
	value != null ? value : (value = get("a"));
	console.log(value);
}
function chosen(value, other) {
	value != null ? value : other ? get("b") : get("c");
}
assigned();
assigned(1);
chosen(null, 1);
chosen(void 0, 0);
chosen(2);
