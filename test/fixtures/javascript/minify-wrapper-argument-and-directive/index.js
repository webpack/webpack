var target = {};
(function (exports) {
	exports.add = function (value) {
		return value + 1;
	};
})((target.math = {}));
(() => {
	"use strict";
	console.log(target.math.add(1));
})();
