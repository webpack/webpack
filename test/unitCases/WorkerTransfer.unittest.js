"use strict";

const path = require("path");
const vm = require("vm");
const {
	worker: { transfer }
} = require("webpack");
const Worker = require("../../lib/worker/Worker");
const WorkerPool = require("../../lib/worker/WorkerPool");
const DeferredTransferResult = require("../../lib/worker/DeferredTransferResult");
const {
	readTransferResult,
	snapshotTransferList
} = require("../../lib/worker/transfer");

const TARGET = path.resolve(__dirname, "../fixtures/worker-pool/transfer.js");
const ORDINARY = path.resolve(__dirname, "../fixtures/worker-pool/worker.js");
const describeThreads = WorkerPool.isThreadingAvailable()
	? describe
	: describe.skip;

describe("worker transfer protocol", () => {
	it("snapshots intent without detaching or freezing the payload", () => {
		const buffer = new ArrayBuffer(4);
		const payload = { buffer };
		const list = [buffer];
		const result = transfer(payload, list);
		list.length = 0;
		expect(buffer.byteLength).toBe(4);
		expect(Object.isFrozen(payload)).toBe(false);
		const prepared = readTransferResult(result);
		if (prepared === undefined) throw new Error("missing transfer request");
		expect(prepared.value).toBe(payload);
		expect(prepared.transferList).toEqual([buffer]);
		expect(Object.isFrozen(prepared.transferList)).toBe(true);
	});

	it("accepts zero-length and cross-realm ArrayBuffers", () => {
		const buffer = vm.runInNewContext("new ArrayBuffer(4)");
		expect(snapshotTransferList([buffer, new ArrayBuffer(0)])).toHaveLength(2);
	});

	it("rejects unsupported entries, duplicates, and non-arrays", () => {
		const buffer = new ArrayBuffer(4);
		for (const invalid of [
			null,
			{},
			[new Uint8Array(4)],
			[Buffer.alloc(4)],
			[buffer, buffer]
		]) {
			// @ts-expect-error a caller from JavaScript can hand anything
			expect(() => snapshotTransferList(invalid)).toThrow(TypeError);
		}
		if (typeof SharedArrayBuffer === "function") {
			expect(() =>
				// @ts-expect-error a shared buffer cannot be transferred
				snapshotTransferList([new SharedArrayBuffer(4)])
			).toThrow(TypeError);
		}
	});

	it("validates the full snapshot when an accessor changes an earlier entry", () => {
		const buffer = new ArrayBuffer(4);
		const list = [buffer, buffer];
		Object.defineProperty(list, 1, {
			get() {
				list[0] = new ArrayBuffer(8);
				return buffer;
			}
		});
		expect(() => snapshotTransferList(list)).toThrow(/duplicate/);
	});

	it("rejects malformed public envelopes without invoking their getters", () => {
		const marker = "webpack.worker.transfer";
		let getterCalls = 0;
		/** @returns {number} an invalid accessor value */
		const getter = () => {
			getterCalls++;
			return 1;
		};
		for (const result of [
			{ [marker]: 2, value: 1, transferList: [] },
			{ [marker]: 1 },
			Object.defineProperty({ value: 1, transferList: [] }, marker, {
				get: getter
			}),
			Object.defineProperty({ [marker]: 1, transferList: [] }, "value", {
				get: getter
			}),
			Object.defineProperty({ [marker]: 1, value: 1 }, "transferList", {
				get: getter
			})
		])
			expect(() => readTransferResult(result)).toThrow(/protocol/);
		expect(getterCalls).toBe(0);
		for (const value of [null, undefined, 1, {}, () => {}]) {
			expect(readTransferResult(value)).toBeUndefined();
		}
	});

	it("does not inspect ordinary proxies", async () => {
		const pool = new WorkerPool({ max: 0 });
		try {
			const result = /** @type {{ answer: number }} */ (
				await pool.run(TARGET, "plainProxy")
			);
			expect(result.answer).toBe(42);
		} finally {
			await pool.end();
		}
	});

	it("does not preserve nested transfer intent when cloning", async () => {
		const pool = new WorkerPool({ max: 0, strictClone: true });
		try {
			const output =
				/** @type {{ value: number, transferList: ArrayBuffer[] }} */ (
					await pool.run(TARGET, "nested")
				);
			expect(readTransferResult(output)).toBeUndefined();
			expect(Object.keys(output)).toEqual(["value", "transferList"]);
		} finally {
			await pool.end();
		}
	});

	it("keeps deferred preparation separate from the public protocol", () => {
		let preparations = 0;
		/**
		 * @param {import("../../lib/worker/protocol").CloneableValue} value the payload
		 * @returns {import("../../lib/worker/transfer").PreparedTransfer<import("../../lib/worker/protocol").CloneableValue>} prepared output
		 */
		const prepare = (value) => {
			preparations++;
			return { value, transferList: [] };
		};
		const result = new DeferredTransferResult(42, prepare);
		expect(readTransferResult(result)).toBeUndefined();
		expect(preparations).toBe(0);
	});
});

describe.each([true, false])(
	"inline transfer, strictClone=%s",
	(strictClone) => {
		it("unwraps results without physical detachment", async () => {
			const pool = new WorkerPool({ max: 0, strictClone });
			try {
				const input = new Uint8Array([7, 8]);
				const result = await pool.runJob(TARGET, "roundTrip", [input], {
					transferList: [input.buffer]
				});
				expect(result).toEqual(new Uint8Array([8, 8]));
				expect(input.byteLength).toBe(2);
				expect(input[0]).toBe(strictClone ? 7 : 8);
				expect(await pool.run(TARGET, "lastLength")).toBe(2);
			} finally {
				await pool.end();
			}
		});

		it("rejects invalid options before the key function or inline execution", async () => {
			const pool = new WorkerPool({ max: 0, strictClone });
			const key = jest.fn();
			const worker = new Worker(pool, TARGET, { computeWorkerKey: key });
			try {
				const input = new ArrayBuffer(4);
				await expect(
					worker.run(
						{ method: "lastLength", args: [] },
						{ transferList: [input, input] }
					)
				).rejects.toThrow(/duplicate/);
				await expect(
					worker.run(
						{ method: "lastLength", args: [] },
						{
							/** @returns {never} fails while reading options */
							get transferList() {
								throw new Error("getter");
							}
						}
					)
				).rejects.toThrow("getter");
				await expect(
					pool.runJob(TARGET, "lastLength", [], {
						/** @returns {never} fails while reading options */
						get transferList() {
							throw new Error("getter");
						}
					})
				).rejects.toThrow("getter");
				expect(key).not.toHaveBeenCalled();
				await expect(pool.run(TARGET, "invalid")).rejects.toThrow(/duplicate/);
			} finally {
				await pool.end();
			}
		});
	}
);

describeThreads("threaded transfer", () => {
	/** @type {WorkerPool} */
	let pool;
	beforeEach(() => {
		pool = new WorkerPool({ max: 1, idleTimeout: 1000 });
	});
	afterEach(async () => {
		await pool.end();
	});

	it("transfers both directions and detaches every sender alias", async () => {
		const worker = new Worker(pool, TARGET);
		const input = new Uint8Array([7, 8]);
		const alias = new Uint8Array(input.buffer);
		const result = await worker.run(
			{ method: "roundTrip", args: [input] },
			{ transferList: [input.buffer] }
		);
		expect(result).toEqual(new Uint8Array([8, 8]));
		expect(input.byteLength).toBe(0);
		expect(alias.byteLength).toBe(0);
		expect(await worker.run("lastLength")).toBe(0);
	});

	it("snapshots a queued list before key evaluation without detaching early", async () => {
		await pool.run(ORDINARY, "info");
		const busy = pool.run(ORDINARY, "busyInfo", [50]);
		const input = new Uint8Array([7]);
		const list = [input.buffer];
		const worker = new Worker(pool, TARGET, {
			computeWorkerKey() {
				list.length = 0;
				return null;
			}
		});
		const result = worker.run(
			{ method: "roundTrip", args: [input] },
			{ transferList: list }
		);
		expect(input.byteLength).toBe(1);
		await busy;
		expect(await result).toEqual(new Uint8Array([8]));
		expect(input.byteLength).toBe(0);
	});

	it("recognizes results made by another webpack copy", async () => {
		expect(await pool.run(TARGET, "foreign", [new Uint8Array([3])])).toEqual(
			new Uint8Array([3])
		);
	});

	it("keeps output transfer failures job-local and accepts ordinary calls afterwards", async () => {
		for (const method of ["invalid", "invalidPayload"]) {
			await expect(pool.run(TARGET, method)).rejects.toThrow();
			expect(await pool.run(ORDINARY, "add", [2, 3])).toBe(5);
		}
	});

	it("does not retry or fall back after dispatching transferred input", async () => {
		const fallback = jest.fn();
		const input = new ArrayBuffer(4);
		await expect(
			pool.runJob(TARGET, "crash", [input], {
				transferList: [input],
				maxRetries: 3,
				onFallback: fallback
			})
		).rejects.toThrow(/exit/i);
		expect(input.byteLength).toBe(0);
		expect(fallback).not.toHaveBeenCalled();
		expect(await pool.run(ORDINARY, "add", [1, 2])).toBe(3);
	});

	it("still dispatches queued transfer calls after another call crashes", async () => {
		await pool.run(ORDINARY, "info");
		const input = new Uint8Array([3]);
		const crashing = pool
			.runJob(TARGET, "crash", [new ArrayBuffer(1)], {
				transferList: [new ArrayBuffer(1)]
			})
			.catch(/** @param {Error} error the worker exit */ (error) => error);
		const pending = pool.runJob(TARGET, "roundTrip", [input], {
			transferList: [input.buffer]
		});
		expect(input.byteLength).toBe(1);
		expect(await crashing).toBeInstanceOf(Error);
		expect(await pending).toEqual(new Uint8Array([4]));
		expect(input.byteLength).toBe(0);
	});

	it("rejects proxy results through native cloning without inspecting them", async () => {
		await expect(pool.run(TARGET, "plainProxy")).rejects.not.toThrow(
			/prototype trap|descriptor trap/
		);
		expect(await pool.run(ORDINARY, "add", [1, 2])).toBe(3);
	});

	it("clones ordinary results without inspecting their prototype chain", async () => {
		expect(await pool.run(TARGET, "proxyPrototype")).toEqual({ answer: 42 });
	});

	it("rejects detached input at dispatch without losing the worker", async () => {
		const input = new Uint8Array([3]);
		const buffer = input.buffer;
		await pool.runJob(TARGET, "roundTrip", [input], { transferList: [buffer] });
		expect(() => transfer(null, [buffer])).not.toThrow();
		await expect(
			pool.runJob(TARGET, "roundTrip", [input], { transferList: [buffer] })
		).rejects.toThrow();
		expect(await pool.run(ORDINARY, "add", [2, 3])).toBe(5);
	});
});
