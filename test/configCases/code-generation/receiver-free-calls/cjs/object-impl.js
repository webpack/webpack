"use strict";

function cjsShorthand(value) {
	return value + 4;
}

module.exports = {
	cjsMethod(value) {
		return value + 5;
	},
	cjsProperty: function (value) {
		return value + 6;
	},
	cjsShorthand,
	cjsMethodReading() {
		return this === undefined ? "bare" : "receiver";
	}
};
