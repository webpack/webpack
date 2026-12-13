"use strict";

const onPoolThread = require("../../../helpers/onPoolThread");

/** @type {import("webpack").LoaderDefinition} */
module.exports = function () {
	const compiler = /** @type {import("webpack").Compiler & { remoteBuffer: Buffer }} */ (this._compiler);
	this.emitFile("emitted.bin", Buffer.from("emitted"));
	return `module.exports = ${JSON.stringify({
		thread: onPoolThread(),
		readBuffer: Buffer.isBuffer(compiler.remoteBuffer)
	})};`;
};
