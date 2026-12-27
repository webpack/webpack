"use strict";
console.log("start");
var readCaller = Function("console.log(arguments.callee.caller===null)");
(function (read) {
	console.log(read());
})(function () {
	return (readCaller(), 3);
});
console.log("after");
