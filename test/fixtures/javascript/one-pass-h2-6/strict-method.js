console.method = function () {
	"use strict";
	console.record(
		"call",
		this === void 0,
		this === console,
		Array.prototype.join.call(arguments, "|")
	);
};
