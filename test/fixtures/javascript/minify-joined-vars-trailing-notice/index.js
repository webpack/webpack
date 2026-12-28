"use strict";
var first = console.log("loading configuration");
function wrap(value) {
	return [value];
}
var second = wrap(first);
/*! keep this notice */
console.log("configuration loaded", first, second);
