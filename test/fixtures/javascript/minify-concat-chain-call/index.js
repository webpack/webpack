var shared = "before";
var loud = {
	toString() {
		console.log("converted");
		shared = "after";
		return "[loud]";
	}
};
function names(a, b, c, d, e) {
	return "".concat(a).concat(b).concat(c).concat(d).concat(e);
}
function four(a, b, c, d) {
	return "".concat(a).concat(b).concat(c).concat(d);
}
function global(a, b, c, d) {
	return "".concat(a).concat(b).concat(c).concat(d).concat(shared);
}
console.log(global(loud, 1, 2, 3));
console.log(names(loud, 1, 2, 3, 4), four(1, 2, 3, 4));
