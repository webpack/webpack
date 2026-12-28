"use strict";

function cjsThrown() {
	return "first";
}
cjsThrown = function () {
	return this === undefined ? "bare" : "receiver";
};
// A plugin in the config parses source here whose walk throws.
void "nested throw";
exports.cjsThrown = cjsThrown;

// Read after the nested walk threw, so on the outer source, not its own.
function cjsThrownReading() {
	return this === undefined ? "bare" : "receiver";
}
exports.cjsThrownReading = cjsThrownReading;
