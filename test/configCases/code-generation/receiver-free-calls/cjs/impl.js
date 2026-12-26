"use strict";

function declared(value) {
	return value + 1;
}

function receiver() {
	return this === undefined ? "bare" : "receiver";
}

exports.forwarded = function (value) {
	return value + 9;
};
exports.cjsDeclared = declared;
exports.cjsArrow = (value) => value + 3;
exports.cjsReading = receiver;
exports.cjsNestedArrow = function () {
	return (() => this)() === undefined ? "bare" : "receiver";
};
// written twice, so the first function does not decide the call
exports.cjsTwice = function () {
	return "first";
};
exports.cjsTwice = receiver;
