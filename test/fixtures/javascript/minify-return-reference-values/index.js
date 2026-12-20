function sequence(flag, object) {
	function pick(test, value) {
		if (test) return (0, value.method);
		return (0, value.method);
	}
	return pick(flag, object)();
}
function assignment(flag, object) {
	function pick(test, value) {
		var local;
		if (test) return local = value.method;
		return local = value.method;
	}
	return pick(flag, object)();
}
function indirect(local, eval, flag) {
	function pick(test, callback) {
		if (test) return callback;
		return callback;
	}
	return pick(flag, eval)("typeof local");
}
var object = {
	method: function () {
		"use strict";
		return this === void 0;
	}
};
console.log(sequence(true, object), sequence(false, object));
console.log(assignment(true, object), assignment(false, object));
console.log(indirect(1, eval, true), indirect(2, eval, false));
