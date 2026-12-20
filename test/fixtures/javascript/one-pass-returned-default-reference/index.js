let fn = function () {
	"use strict";
	return this;
};
with ({ fn }) {
	console.log(
		(function () {
			return (function (callback = fn) {
				return callback;
			})();
		})()() === void 0
	);
}

function missingDefaultType() {
	function hook(callback = missingDefaultValue) {
		return callback;
	}
	function wrapper() {
		return hook();
	}
	return typeof wrapper();
}
try {
	console.log(missingDefaultType());
} catch (error) {
	console.log(error.name);
}
