console.log(function () {
	if (1) {}
	"use strict";
	return eval("this") === undefined;
}());
console.log(function () {
	;
	"use strict";
	return eval("this") === undefined;
}());
console.log(function () {
	"use strict";
	if (1) {}
	return eval("this") === undefined;
}());
console.log("before");
if (1) { /*! @license retained-empty-branch */ }
console.log("after");
console.log("before");
/*! @license retained-empty-semicolon */;
console.log("after");
