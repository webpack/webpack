"use strict";

exports.cjsReplacedByMethod = () => undefined;
// A method called on the exports object replaces the export above.
exports.replace = function () {
	this.cjsReplacedByMethod = function () {
		return this === undefined ? "bare" : "receiver";
	};
};
