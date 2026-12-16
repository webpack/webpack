"use strict";

const { worker: { transfer } } = require("webpack");

/** @type {Uint8Array | undefined} */
let last;

/**
 * @param {Uint8Array} value input bytes
 * @returns {ReturnType<typeof transfer<Uint8Array>>} the transferred bytes
 */
exports.roundTrip = (value) => {
	last = value;
	value[0]++;
	return transfer(value, [/** @type {ArrayBuffer} */ (value.buffer)]);
};

/** @returns {number | undefined} the previous sender's view length */
exports.lastLength = () => last && last.byteLength;

/** @returns {ReturnType<typeof transfer<ArrayBuffer>>} an invalid duplicate request */
exports.invalid = () => {
	const buffer = new ArrayBuffer(4);
	return transfer(buffer, [buffer, buffer]);
};

/** @returns {ReturnType<typeof transfer<() => void>>} an invalidPayload payload */
exports.invalidPayload = () => transfer(() => {}, [new ArrayBuffer(4)]);

/** @returns {never} the worker exits before returning */
exports.crash = () => {
	if (require("worker_threads").isMainThread) throw new Error("ran inline");
	process.exit(1);
};

/**
 * @param {Uint8Array} value input bytes
 * @returns {{ value: Uint8Array, "webpack.worker.transfer": number, transferList: readonly ArrayBufferLike[] }} a result from another webpack copy
 */
exports.foreign = (value) => ({
	"webpack.worker.transfer": 1,
	value,
	transferList: Object.freeze([value.buffer])
});

/** @returns {{ answer: number }} a non-cloneable inline result */
exports.plainProxy = () => new Proxy({ answer: 42 }, {
	getOwnPropertyDescriptor() { throw new Error("descriptor trap invoked"); },
	getPrototypeOf() { throw new Error("prototype trap invoked"); }
});

/** @returns {{ answer: number }} a cloneable result with a proxy prototype */
exports.proxyPrototype = () => Object.setPrototypeOf({ answer: 42 }, new Proxy({}, {
	getPrototypeOf() { throw new Error("prototype trap invoked"); }
}));

/** @returns {ReturnType<typeof transfer<{ value: number }>>} a nested result without transfer intent after cloning */
exports.nested = () => transfer(transfer(42, []), []);
