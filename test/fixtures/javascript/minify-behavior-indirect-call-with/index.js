function target() {
	"use strict";
	return this === undefined;
}
console.log((0, target)());
with ({ target }) {
	console.log((0, target)());
}
