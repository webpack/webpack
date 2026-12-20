"use strict";

// Once per loader, though two modules use it. Only the cache variant collects
// the log, on its first run; the plain run silences it in webpack.config.js.
module.exports = [
	/loader\.js runs on the main thread: Passing a function to webpack's objects is not supported in a loader thread/
];
