function n() {
	console.log("number prefix");
	return 2;
}
function s() {
	console.log("string prefix");
	return "tail";
}
console.log("later", function (a = b + n(), b = 0) {
	return a;
});
console.log("self", function (a = a + s()) {
	return a;
});
console.log("nested", function (a = (() => b)() + n(), b = 0) {
	return a;
});
console.log("right", function (a = s() + b, b = 0) {
	return a;
});
console.log("earlier", function (b = 1, a = b + n()) {
	return a;
});
