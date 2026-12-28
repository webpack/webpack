(function () {
	"use strict";
	const originalSymbol = Symbol;
	Symbol = function () {
		return "Math";
	};
	const key = Symbol("marker");
	globalThis[key] = {
		abs: function () {
			return 9;
		}
	};
	const result = Math.abs(-1);
	Symbol = originalSymbol;
	console.log(result);
})();
