(function (value) {
	"use strict";
	var value;
	console.log((value = "updated"), arguments[0]);
})("original");

(function (value) {
	var value;
	console.log((value = "updated"), arguments[0]);
})("original");
