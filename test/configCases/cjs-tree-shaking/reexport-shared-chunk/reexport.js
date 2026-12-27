"use strict";

const pure = require("./pure");
const effect = require("./effect");

exports.whole = pure;
Object.defineProperty(exports, "defined", { enumerable: true, value: pure });
exports.deep = effect.nested.value;
Object.defineProperty(exports, "lazy", {
	enumerable: true,
	get: () => effect.nested.value
});
exports.inline = require("./inline");
exports.inlineNested = require("./nested").nested.value;
exports.own = "own";
