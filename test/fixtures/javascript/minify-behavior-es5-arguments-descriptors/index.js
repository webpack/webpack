(function (value) {
	console.log("mapped", value, arguments[0]);
	Object.defineProperty(arguments, "0", { value: 2 });
	value = 3;
	console.log("value descriptor", value, arguments[0]);
	Object.defineProperty(arguments, "0", { writable: false });
	value = 4;
	console.log("unmapped", value, arguments[0]);
})(1);
(function (value) {
	delete arguments[0];
	value = 5;
	console.log("deleted", value, arguments[0], 0 in arguments);
	arguments[0] = 6;
	console.log("recreated", value, arguments[0]);
})(1);
(function (value) {
	Object.defineProperty(arguments, "0", {
		get: function () { return 7; },
		configurable: true
	});
	value = 8;
	console.log("accessor", value, arguments[0]);
})(1);
