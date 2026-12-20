"use strict";

module.exports = [
	/descriptor-loader\.js runs on the main thread: Defining a property on webpack's objects is not supported/,
	/cycle-loader\.js runs on the main thread: Passing a circular object to webpack's objects is not supported/,
	/symbol-loader\.js runs on the main thread: Reading a symbol from webpack's objects is not supported/
];
