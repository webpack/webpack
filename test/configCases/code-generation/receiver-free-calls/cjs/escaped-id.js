"use strict";

// The escaped call is a direct one; the module id read comes after it.
exports.cjsEscapedId = function () {
	return \u0065val("this === undefined ? 'bare' : 'receiver'");
};
exports.id = module.id;
