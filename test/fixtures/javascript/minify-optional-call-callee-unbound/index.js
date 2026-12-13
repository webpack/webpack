"use strict";
var log = [];
var target = {
	make: function () {
		return function (value) {
			log.push(this === undefined, value);
		};
	},
	method: function (value) {
		log.push(this === target, value);
	}
};
function collapsedCall(o) {
	var c = o?.make();
	return c(1);
}
function collapsedMember(o) {
	var c = o?.method;
	return c(2);
}
collapsedCall(target);
collapsedMember({
	method: function (value) {
		log.push(this === undefined, value);
	}
});
(1, target?.make())(3);
(1, target?.method)(4);
console.log(log.join());
