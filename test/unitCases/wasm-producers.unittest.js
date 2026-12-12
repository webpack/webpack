"use strict";

const { version } = require("../../package.json");
const addWebpackProducer = require("../../lib/wasm-sync/addWebpackProducer");

const header = Buffer.from([0, 97, 115, 109, 1, 0, 0, 0]);
const producer = `\x07Webpack${String.fromCharCode(version.length)}${version}`;
const language = "\x08language\x01\x04Rust\x04test";

/**
 * @param {string} fields fields and field count of a producers section
 * @returns {Buffer} wasm binary
 */
const wasmWithProducers = (fields) => {
	const payload = Buffer.from(`\x09producers${fields}`);
	return Buffer.concat([header, Buffer.from([0, payload.length]), payload]);
};

describe("WebAssembly producers", () => {
	it("keeps existing fields and adds an SDK field if one is missing", () => {
		const binary = wasmWithProducers(`\x01${language}`);
		expect(addWebpackProducer(binary)).toEqual(
			wasmWithProducers(`\x02${language}\x03sdk\x01${producer}`)
		);
	});

	it("adds webpack to the existing SDK field and preserves other entries", () => {
		const binary = wasmWithProducers(`\x02\x03sdk\x01\x04wasi\x011${language}`);
		expect(addWebpackProducer(binary)).toEqual(
			wasmWithProducers(`\x02\x03sdk\x02\x04wasi\x011${producer}${language}`)
		);
	});

	it("keeps an existing webpack entry", () => {
		const binary = wasmWithProducers("\x01\x03sdk\x01\x07Webpack\x010");
		expect(addWebpackProducer(binary)).toBe(binary);
	});

	it("keeps a truncated producers payload", () => {
		const binary = wasmWithProducers("\x01\x03sd");
		expect(addWebpackProducer(binary)).toBe(binary);
	});

	it("encodes a section length larger than one byte", () => {
		const longVersion = "a".repeat(117);
		const fields = Buffer.from(`\x01\x03sdk\x01\x04wasi\x75${longVersion}`);
		const payload = Buffer.concat([Buffer.from("\x09producers"), fields]);
		const binary = Buffer.concat([
			header,
			Buffer.from([0, (payload.length & 0x7f) | 0x80, 1]),
			payload
		]);

		const wasmModule = new WebAssembly.Module(
			Uint8Array.from(addWebpackProducer(binary))
		);
		const sections = WebAssembly.Module.customSections(wasmModule, "producers");
		expect(sections.map((section) => Buffer.from(section))).toEqual([
			Buffer.from(`\x01\x03sdk\x02\x04wasi\x75${longVersion}${producer}`)
		]);
	});
});
