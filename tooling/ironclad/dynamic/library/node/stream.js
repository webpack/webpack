/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `stream`, but for what turns streams into those of the web and back.
 */

const { Buffer } = require("./buffer");
const { notSupported } = require("./errors");
const { Duplex, PassThrough, Transform } = require("./stream-duplex");
const { pipeline, promises } = require("./stream-pipelines");
const { Readable } = require("./stream-readable");
const {
	Stream,
	addAbortSignal,
	destroyAny,
	finished,
	getDefaultHighWaterMark,
	isDestroyed,
	isErrored,
	isReadable,
	isWritable,
	setDefaultHighWaterMark
} = require("./stream-states");
const { Writable } = require("./stream-writable");

const PROMISIFY = Symbol.for("nodejs.util.promisify.custom");

/**
 * @param {string} name a function
 * @returns {() => never} one that says there is none here
 */
const refuse = (name) => () => {
	throw notSupported(name);
};

for (const [name, Class] of Object.entries({ Duplex, Readable, Writable })) {
	Class.fromWeb = refuse(`stream.${name}.fromWeb`);
	Class.toWeb = refuse(`stream.${name}.toWeb`);
}
Duplex.from = refuse("stream.Duplex.from");
Readable.prototype.compose = refuse("Readable.prototype.compose");
Object.defineProperty(pipeline, PROMISIFY, { value: promises.pipeline });
Object.defineProperty(finished, PROMISIFY, { value: promises.finished });

module.exports = Object.assign(Stream, {
	isDestroyed,
	isDisturbed: (/** @type {object} */ stream) =>
		!!stream && !!(stream.readableDidRead || stream.readableAborted),
	isErrored,
	isReadable,
	isWritable,
	Readable,
	Writable,
	Duplex,
	Transform,
	PassThrough,
	duplexPair: refuse("stream.duplexPair"),
	pipeline,
	addAbortSignal,
	finished,
	destroy: destroyAny,
	compose: refuse("stream.compose"),
	setDefaultHighWaterMark,
	getDefaultHighWaterMark,
	Stream,
	_isArrayBufferView: (/** @type {unknown} */ value) =>
		ArrayBuffer.isView(value),
	_isUint8Array: (/** @type {unknown} */ value) => value instanceof Uint8Array,
	_uint8ArrayToBuffer: (/** @type {Uint8Array} */ bytes) =>
		Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength)
});

Object.defineProperty(Stream, "promises", {
	value: promises,
	configurable: true,
	enumerable: true
});
