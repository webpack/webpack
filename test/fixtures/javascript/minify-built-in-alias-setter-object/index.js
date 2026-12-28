(function () {
	"use strict";
	var log = [];
	var seen = function (value) {
		log.push(value);
	};

	// A setter given through a local holding `Object`.
	const O = Object;
	O.defineProperty(Function.prototype, "minifyTag", {
		set: seen,
		configurable: true
	});
	function Component() {}
	Component.minifyTag = "set";
	delete Function.prototype.minifyTag;

	console.log(log.join(" "));
})();
