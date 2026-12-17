var result = "pass";
(function (value, value, value) {
	if (value) result = "unreachable";
})(0, console);
console.log(result);
(function (value, value, value) {
	console.log(value);
})(0, console.log("argument"), 7);
(function (value, value) {
	value = 8;
	console.log(value);
})(1);
(function (value, value) {
	arguments[0] = 9;
	console.log(value, arguments[0], arguments.length);
})(1);
