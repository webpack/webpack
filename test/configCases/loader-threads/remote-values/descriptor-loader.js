"use strict";

const onPoolThread = require("../../../helpers/onPoolThread");

/** @type {import("webpack").LoaderDefinition} */
module.exports = function () {
	const module = /** @type {import("webpack").NormalModule} */ (this._module);
	const meta = /** @type {import("webpack").BuildMeta} */ (module.buildMeta);
	const existed = Object.prototype.hasOwnProperty.call(meta, "remoteDescriptor");
	try {
		Object.defineProperty(meta, "remoteDescriptor", {
			value: 42,
			writable: false,
			enumerable: false,
			configurable: true
		});
	} catch (_error) {
		// Catching the error must not prevent the main-thread retry.
	}
	return `module.exports = ${JSON.stringify({
		thread: onPoolThread(),
		existed,
		descriptor: Object.getOwnPropertyDescriptor(meta, "remoteDescriptor")
	})};`;
};
