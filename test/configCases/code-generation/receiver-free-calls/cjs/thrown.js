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
