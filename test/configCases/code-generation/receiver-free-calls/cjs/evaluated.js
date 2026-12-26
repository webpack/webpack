"use strict";

// A direct eval() reads the receiver the code cannot see.
exports.cjsEvaluated = function () {
	return eval("this === undefined ? 'bare' : 'receiver'");
};
