"use strict";

function cjsNested() {
	return "first";
}
cjsNested = function () {
	return this === undefined ? "bare" : "receiver";
};
// A plugin in the config parses other source here, after the write.
void "nested parse";
exports.cjsNested = cjsNested;
