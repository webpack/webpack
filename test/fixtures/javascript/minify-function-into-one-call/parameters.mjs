function collect(value) {
	console.log("value", value);
}
collect(function (value = 3) { return value + 1; }());
collect(function (...values) { return values[0] + 1; }(3));
collect(function ({ value }) { return value + 1; }({ value: 3 }));
collect(function (value) { value++; return value; }(3));
collect(function (value) { if (false) value = 8; return value + 1; }(3));
collect(function (value) { return arguments[0] + value; }(3));
collect(function (value) { eval("value = 8"); return value + 1; }(3));
function obtain() {
	console.log("obtain");
	return 3;
}
collect((value => value + 1)(obtain()));
var outside = obtain();
collect((value => value + outside)(3));
collect(function (value) { return (() => value)(); }(3));
try {
	collect((value => value + 1)(1n));
} catch (error) {
	console.log("bigint", error.name);
}
