(function () {
	"use strict";
	var log = [];
	var seen = function (value) {
		log.push(value);
	};

	// A setter given through a local holding `Function.prototype`.
	const functionProto = Function.prototype;
	Object.defineProperty(functionProto, "minifyLabel", {
		set: seen,
		configurable: true
	});
	function Component() {}
	Component.minifyLabel = "set";
	delete functionProto.minifyLabel;

	console.log(log.join(" "));
})();
