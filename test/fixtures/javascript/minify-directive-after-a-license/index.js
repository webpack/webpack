/*! kept license */
"use strict";

function outer() {
	/*! kept notice */
	"use strict";
	return typeof this;
}
function assigns() {
	try {
		undeclared = 1;
		return "sloppy";
	} catch (error) {
		return error.name;
	}
}
console.log(outer(), assigns());
