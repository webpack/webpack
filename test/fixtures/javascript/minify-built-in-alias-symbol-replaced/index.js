(function () {
	"use strict";
	// A replaced `Symbol.for` may name a built-in global.
	const symbolFor = Symbol.for;
	Symbol.for = function () {
		return "Math";
	};
	const key = Symbol.for("marker");
	globalThis[key] = {
		abs: function () {
			return 7;
		}
	};
	const result = Math.abs(-1);
	Symbol.for = symbolFor;
	console.log(result);
})();
