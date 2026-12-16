var shared = "before";
var loud = {
	toString() {
		console.log("converted");
		shared = "after";
		return "[loud]";
	}
};
function local(value, other) {
	return "a".concat(value, other);
}
function global(value) {
	return "b".concat(value, shared);
}
function closure(value) {
	var captured = "before";
	var object = {
		toString() {
			captured = "after";
			return String(value);
		}
	};
	return "c".concat(object, captured);
}
console.log(local(loud, "x"));
console.log(global(loud));
console.log(closure(1));
