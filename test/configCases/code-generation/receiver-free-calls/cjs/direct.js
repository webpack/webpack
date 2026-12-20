"use strict";

exports.direct = function (value) {
	return value + 8;
};
exports.directSelf = function () {
	return this === undefined ? "bare" : "receiver";
};
