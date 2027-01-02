"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");
const vm = require("vm");
/** @type {{ sync: (directory: string) => void }} */
const rimraf = require("rimraf");
const webpack = require("webpack");
const recordWatchBuilds = require("../../helpers/recordWatchBuilds");

/** @import { Compiler, Stats } from "webpack" */

/**
 * @param {Compiler} compiler compiler to run once
 * @returns {Promise<void>} resolved once the build and its `done` hook finished
 */
const run = (compiler) =>
	new Promise((resolve, reject) => {
		compiler.run((error, stats) => {
			if (error) return reject(error);
			expect(/** @type {Stats} */ (stats).hasErrors()).toBe(false);
			compiler.close((closeError) =>
				closeError ? reject(closeError) : resolve()
			);
		});
	});

describe("recordWatchBuilds", () => {
	/** @type {string} */
	let directory;
	/** @type {Compiler} */
	let compiler;

	beforeEach(() => {
		directory = fs.mkdtempSync(path.join(os.tmpdir(), "record-watch-builds-"));
		fs.writeFileSync(
			path.join(directory, "entry.js"),
			'import { value } from "./value.js";\nexport default value();\n'
		);
		fs.writeFileSync(
			path.join(directory, "value.js"),
			"export function value() {\n\treturn Math.random();\n}\n"
		);
		compiler = webpack({
			context: directory,
			entry: "./entry.js",
			// Concatenation replaces the entry with a module that has no source.
			mode: "production",
			optimization: { minimize: false },
			devtool: false,
			output: { path: path.join(directory, "dist") }
		});
	});

	afterEach(() => {
		rimraf.sync(directory);
	});

	it("names what each build was told and whether what it read is stale", async () => {
		const builds = recordWatchBuilds([compiler]);
		expect(builds.describe()).toBe(
			"No build started since the step was written."
		);

		const entry = path.join(directory, "entry.js");
		compiler.modifiedFiles = new Set([entry]);
		compiler.removedFiles = new Set([path.join(directory, "gone.js")]);
		await compiler.hooks.watchRun.promise(compiler);
		await run(compiler);
		expect(builds.describe()).toMatch(
			/^Builds since the step was written \(a loader's output never matches disk\):\n {2}compiler 0, started \d+ ms after the write: modified \["entry\.js"\], removed \["gone\.js"\]\n {4}read entry\.js [\da-f]{8}\n {4}read value\.js [\da-f]{8}$/
		);

		const value = path.join(directory, "value.js");
		fs.writeFileSync(value, "export function value() {}\n");
		expect(builds.describe()).toMatch(
			/\n {4}read value\.js ([\da-f]{8}), disk now has (?!\1)[\da-f]{8}$/
		);
		fs.unlinkSync(value);
		expect(builds.describe()).toMatch(/, disk now has deleted$/);

		builds.reset();
		await compiler.hooks.watchRun.promise(compiler);
		expect(builds.describe()).toMatch(/\n {4}did not finish$/);
	});

	it("adds the builds to an error's message and stack, and leaves other values alone", () => {
		const builds = recordWatchBuilds([compiler]);
		const error = new Error("expected 1");
		builds.annotate(error);
		const text = "\n\nNo build started since the step was written.";
		expect(error.message).toBe(`expected 1${text}`);
		expect(error.stack).toMatch(
			/^Error: expected 1\n\nNo build started since the step was written\.\n\s+at /
		);

		/** @type {Error} */
		const bundleError = vm.runInNewContext('new Error("from a bundle")');
		builds.annotate(bundleError);
		expect(bundleError.message).toBe(`from a bundle${text}`);

		// A `DOMException`, as `structuredClone` throws, has a getter alone.
		class ReadOnlyMessageError extends Error {
			get message() {
				return "cannot be cloned";
			}
		}
		const readOnlyError = new ReadOnlyMessageError();
		builds.annotate(readOnlyError);
		expect(readOnlyError.message).toBe(`cannot be cloned${text}`);
		expect(readOnlyError.stack).toContain(`cannot be cloned${text}`);

		const thrown = "not an error";
		builds.annotate(thrown);
		expect(thrown).toBe("not an error");
	});
});
