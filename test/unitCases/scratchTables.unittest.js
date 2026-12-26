"use strict";

/** @typedef {typeof import("../../lib/util/scratchTables")} ScratchTables */

/**
 * @returns {ScratchTables} the module, its shared buffer empty
 */
const load = () => {
	jest.resetModules();
	return require("../../lib/util/scratchTables");
};

describe("scratchTables", () => {
	it("makes each table anew where nothing is open", () => {
		const {
			giveScratch,
			scratchBytes,
			scratchFloats,
			scratchInts,
			trimScratch
		} = load();
		const bytes = scratchBytes(200);
		giveScratch(bytes);
		expect(scratchBytes(200).buffer).not.toBe(bytes.buffer);
		expect(scratchInts(3)).toEqual(new Int32Array(3));
		expect(scratchFloats(3)).toEqual(new Float64Array(3));
		expect(trimScratch(bytes, 100).buffer.byteLength).toBe(100);
	});

	it("uses the memory of one run again in the next", () => {
		const {
			closeScratch,
			openScratch,
			scratchBytes,
			scratchFloats,
			scratchInts
		} = load();
		const first = openScratch();
		scratchBytes(1000);
		closeScratch(first);
		const second = openScratch();
		const bytes = scratchBytes(1001).fill(7);
		const ints = scratchInts(10);
		const floats = scratchFloats(10);
		expect(ints.buffer).toBe(bytes.buffer);
		expect(floats.buffer).toBe(bytes.buffer);
		expect(ints.byteOffset).toBe(1008);
		expect(floats.byteOffset).toBe(1048);
		closeScratch(second);
		openScratch();
		const again = scratchBytes(1001);
		expect(again.buffer).toBe(bytes.buffer);
		expect(again).toEqual(new Uint8Array(1001));
	});

	it("leaves what a table frees to the next ones", () => {
		const { giveScratch, openScratch, scratchBytes, scratchInts, trimScratch } =
			load();
		openScratch();
		const wide = scratchInts(1000).fill(1);
		const kept = trimScratch(wide, 500);
		expect(kept).toEqual(new Int32Array(500).fill(1));
		const bytes = scratchBytes(2000);
		expect(bytes.buffer).toBe(wide.buffer);
		expect(bytes.byteOffset).toBe(2000);
		expect(kept).toEqual(new Int32Array(500).fill(1));
		giveScratch(bytes);
		expect(scratchBytes(1500).buffer).toBe(wide.buffer);
	});

	it("keeps no more than a fixed size", () => {
		const { closeScratch, openScratch, scratchBytes } = load();
		const first = openScratch();
		scratchBytes(16 * 1024 * 1024);
		closeScratch(first);
		openScratch();
		expect(scratchBytes(8).buffer.byteLength).toBe(2 * 1024 * 1024);
		expect(scratchBytes(16 * 1024 * 1024).buffer.byteLength).toBe(
			16 * 1024 * 1024
		);
	});

	it("closes with the run that opened it", () => {
		const { closeScratch, openScratch, scratchBytes } = load();
		const outer = openScratch();
		scratchBytes(100);
		closeScratch(outer);
		const again = openScratch();
		const { buffer } = scratchBytes(8);
		closeScratch(openScratch());
		expect(scratchBytes(8).buffer).toBe(buffer);
		closeScratch(again);
		expect(scratchBytes(8).buffer).not.toBe(buffer);
	});
});
