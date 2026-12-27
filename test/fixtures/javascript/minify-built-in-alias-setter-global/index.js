(function () {
	"use strict";
	var log = [];
	var seen = function (value) {
		log.push(value);
	};

	// A setter given through members of a local holding the global object.
	const root = globalThis;
	root.Object.defineProperty(root.Function.prototype, "minifyName", {
		set: seen,
		configurable: true
	});
	function Component() {}
	Component.minifyName = "set";
	delete Function.prototype.minifyName;

	console.log(log.join(" "));
})();
