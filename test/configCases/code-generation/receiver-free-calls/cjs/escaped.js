"use strict";

// The escaped call is a direct one, which reads the receiver too.
exports.cjsEscaped = function () {
	return \u0065val("this === undefined ? 'bare' : 'receiver'");
};
