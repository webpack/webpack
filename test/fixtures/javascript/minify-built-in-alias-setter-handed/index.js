(function () {
	"use strict";
	var log = [];
	var seen = function (value) {
		log.push(value);
	};

	// A local holding `Function.prototype` handed to another.
	let proto;
	proto = Function.prototype;
	const again = proto;
	again.__defineSetter__("minifyMark", seen);
	function Component() {}
	Component.minifyMark = "set";
	delete Function.prototype.minifyMark;

	console.log(log.join(" "));
})();
