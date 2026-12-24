"use strict";
var kept = 1;
var held = kept;
(function (value) {
	value = kept;
	kept = 5;
	return value;
})(2);
console.log(held, kept);
