"use strict";

const fs = require("fs");

const SETUP = "../../harness/runtimes/deno-worker-setup";

describe("deno-worker-setup", () => {
	const { versions } = process;
	const polling = process.env.WATCHPACK_POLLING;

	beforeEach(() => {
		Object.defineProperty(process, "versions", {
			configurable: true,
			value: { ...versions, deno: "2.0.0" }
		});
	});

	afterEach(() => {
		Object.defineProperty(process, "versions", {
			configurable: true,
			value: versions
		});
		if (polling === undefined) delete process.env.WATCHPACK_POLLING;
		else process.env.WATCHPACK_POLLING = polling;
		jest.unmock("worker_threads");
	});

	/**
	 * Starts a worker as a test file does, each of which loads the setup anew.
	 * @returns {{ file: string, exit: () => void }} the file it runs, and what ends it
	 */
	const startWorker = () => {
		/** @type {{ file: string, exit: () => void } | undefined} */
		let started;
		jest.isolateModules(() => {
			jest.doMock("worker_threads", () => ({
				Worker: class {
					/**
					 * @param {string} file the file the worker runs
					 */
					constructor(file) {
						started = { file, exit: () => {} };
					}

					/**
					 * @param {string} event the event
					 * @param {() => void} listener what it calls
					 */
					once(event, listener) {
						if (started && event === "exit") started.exit = listener;
					}
				}
			}));
			require(SETUP);
			const { Worker } = require("worker_threads");
			// eslint-disable-next-line no-new
			new Worker("1;", { eval: true });
		});
		if (started === undefined) throw new Error("No worker started");
		return started;
	};

	it("keeps a worker's file when one of an earlier test file exits", () => {
		const earlier = startWorker();
		const later = startWorker();
		earlier.exit();
		const isKept = fs.existsSync(later.file);
		later.exit();
		expect(isKept).toBe(true);
		expect(fs.existsSync(later.file)).toBe(false);
	});
});
