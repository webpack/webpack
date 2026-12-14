(function (value, value) {
	console.log("initial", value, arguments[0], arguments[1]);
	arguments[0] = 3;
	console.log("first", value, arguments[0], arguments[1]);
	arguments[1] = 4;
	console.log("last", value, arguments[0], arguments[1]);
	value = 5;
	console.log("parameter", value, arguments[0], arguments[1]);
})(1, 2);
(function (value, value) {
	value = 6;
	console.log("missing", value, arguments[0], arguments[1], arguments.length);
})(1);
(function (value) {
	"use strict";
	arguments[0] = 9;
	console.log("strict", value, arguments[0]);
})(1);
