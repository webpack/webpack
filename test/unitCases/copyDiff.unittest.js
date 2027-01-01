"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");
/** @type {{ sync: (directory: string) => void }} */
const rimraf = require("rimraf");
const copyDiff = require("../helpers/copyDiff");

// Writes one step and posts the name its file was staged under.
const STAGE_A_FILE = `
const { parentPort, workerData } = require("worker_threads");
const fs = require(workerData.fs);
const rename = fs.renameSync;
fs.renameSync = (from, to) => {
	parentPort.postMessage(from);
	return rename(from, to);
};
require(workerData.copyDiff)(workerData.source, workerData.target, false);
`;

/** @type {typeof import("worker_threads").Worker | undefined} */
let Worker;
try {
	({ Worker } = require("worker_threads"));
} catch (_err) {
	// Node.js 10 has no threads without a flag
}

describe("copyDiff", () => {
	it("dates initial files to yesterday, including nested files", () => {
		const directory = fs.mkdtempSync(path.join(os.tmpdir(), "copy-diff-"));
		const source = path.join(directory, "source");
		const destination = path.join(directory, "destination");
		const files = ["entry.js", "nested/entry.js"];
		try {
			fs.mkdirSync(path.join(source, "nested"), { recursive: true });
			for (const file of files) {
				fs.writeFileSync(path.join(source, file), file);
			}
			const before = Date.now() - 24 * 60 * 60 * 1000;
			copyDiff(source, destination, true);
			const after = Date.now() - 24 * 60 * 60 * 1000;
			for (const file of files) {
				const copied = path.join(destination, file);
				const { atimeMs, mtimeMs } = fs.statSync(copied);
				for (const timestamp of [atimeMs, mtimeMs]) {
					// File systems may round timestamps to whole seconds.
					expect(timestamp).toBeGreaterThanOrEqual(before - 1000);
					expect(timestamp).toBeLessThanOrEqual(after + 1000);
				}
				expect(fs.readFileSync(copied, "utf8")).toBe(file);
			}
		} finally {
			rimraf.sync(directory);
		}
	});

	/**
	 * @param {typeof import("worker_threads").Worker} Worker the thread class
	 * @param {string} directory where the step goes
	 * @param {string} name the step's name, also its file's content
	 * @returns {Promise<string>} where a thread of its own staged the step's file
	 */
	const stagedBy = (Worker, directory, name) => {
		const source = path.join(directory, name);
		fs.mkdirSync(source);
		fs.writeFileSync(path.join(source, "file.js"), name);
		return new Promise((resolve, reject) => {
			/** @type {string} */
			let staged;
			const worker = new Worker(STAGE_A_FILE, {
				eval: true,
				workerData: {
					fs: require.resolve("graceful-fs"),
					copyDiff: require.resolve("../helpers/copyDiff"),
					source,
					target: path.join(directory, `${name}-out`)
				}
			});
			worker.on("message", (file) => {
				staged = file;
			});
			worker.on("error", reject);
			worker.on("exit", () => resolve(staged));
		});
	};

	if (Worker !== undefined) {
		const Thread = Worker;

		it("stages the files of two threads of one process apart", async () => {
			const directory = fs.mkdtempSync(path.join(os.tmpdir(), "copy-diff-"));
			try {
				const [first, second] = await Promise.all([
					stagedBy(Thread, directory, "first"),
					stagedBy(Thread, directory, "second")
				]);
				expect(typeof first).toBe("string");
				expect(second).not.toBe(first);
				for (const name of ["first", "second"]) {
					expect(
						fs.readFileSync(
							path.join(directory, `${name}-out`, "file.js"),
							"utf8"
						)
					).toBe(name);
				}
			} finally {
				rimraf.sync(directory);
			}
		});
	}
});
