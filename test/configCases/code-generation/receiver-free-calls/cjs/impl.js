"use strict";

function declared(value) {
	return value + 7;
}
exports.expression = function (value) {
	return value + 6;
};
exports.declared = declared;
exports.self = function () {
	return this === undefined ? "bare" : "receiver";
};
exports.twice = function () {
	return 1;
};
exports.twice = function () {
	return this === undefined ? "bare" : "receiver";
};
