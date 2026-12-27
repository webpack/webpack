function directive(value) {
	return value;
}
("use strict");
console.log(
	"directive",
	directive(externalValue),
	(function () {
		return this === void 0;
	})()
);
/*! retained declaration */
function retained(value) {
	return value;
}
var retainedAlias = retained;
console.log("retained", retained(1), retainedAlias(externalValue));
function comment(value) {
	return value;
}
var commentAlias = comment;
/*! retained call */
console.log("comment", comment(1), commentAlias(externalValue));
