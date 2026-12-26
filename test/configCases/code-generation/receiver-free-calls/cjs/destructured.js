"use strict";

exports.cjsDestructured = () => "first";

// A destructuring write replaces it with a function reading `this`.
[exports.cjsDestructured] = [
	function () {
		return this === undefined ? "bare" : "receiver";
	}
];
