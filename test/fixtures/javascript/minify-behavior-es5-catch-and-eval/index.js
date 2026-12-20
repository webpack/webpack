var value = 1;
var read;
try { throw 2; } catch (value) {
	var value = 3;
	read = function () { return value; };
	console.log("caught", value);
}
console.log("outside", value, read());
(function (value) {
	var read = function () { return value; };
	eval("value = 4");
	console.log("eval", value, read(), arguments[0]);
})(2);
(function () {
	var value = 7;
	eval("var value = 8");
	console.log("declaration", value);
})();
