module.exports = function (callback) {
	require.ensure([], function () {
		"use strict";
		{
			// eslint-disable-next-line no-unused-vars
			function require() {}
		}
		callback(require("./only.js"));
	});
};
