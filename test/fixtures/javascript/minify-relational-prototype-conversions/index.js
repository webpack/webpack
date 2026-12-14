RegExp.prototype.valueOf = function () {
	console.log("regexp value");
	return 1;
};
/x/ < 2;
delete RegExp.prototype.valueOf;
RegExp.prototype.toString = function () {
	console.log("regexp string");
	return "1";
};
/x/ <= 2;
Array.prototype.valueOf = function () {
	console.log("array value");
	return 1;
};
[1] > 2;
console.log("done");
