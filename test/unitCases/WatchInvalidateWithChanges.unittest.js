"use strict";

require("../helpers/warmup-webpack");

const fs = require("fs");
const path = require("path");
const { Volume, createFsFromVolume } = require("memfs");
const webpack = require("../..");
const expectNoDeprecations = require("../helpers/expectNoDeprecations");

const testDirectory = path.resolve(__dirname, "..");

expectNoDeprecations();

describe("Watching.invalidateWithChangesAndRemovals()", () => {
	/**
	 * @param {string} name case directory under test/js/WatchInvalidateWithChanges
	 * @param {Record<string, string>} files files of the first build
	 * @param {(context: string) => [Set<string>, Set<string>]} change writes to disk and returns the changed and removed files
	 * @param {(stats: import("../../").Stats, main: string) => void} check asserts on the build invalidate() started and its main.js
	 * @param {(err?: Error | null) => void} done jest callback
	 */
	const runInvalidate = (name, files, change, check, done) => {
		const context = path.join(
			testDirectory,
			"js",
			"WatchInvalidateWithChanges",
			name
		);
		fs.rmSync(context, { recursive: true, force: true });
		fs.mkdirSync(context, { recursive: true });
		// old enough that the starting watcher does not report them as changed
		const past = new Date(Date.now() - 60000);
		for (const file of Object.keys(files)) {
			fs.writeFileSync(path.join(context, file), files[file]);
			fs.utimesSync(path.join(context, file), past, past);
		}
		const compiler = webpack({
			mode: "development",
			context,
			entry: "./index.js",
			output: { path: path.join(context, "dist") }
		});
		const outputFileSystem = createFsFromVolume(new Volume());
		compiler.outputFileSystem =
			/** @type {import("../../").OutputFileSystem} */ (outputFileSystem);
		let scheduled = false;
		let invalidated = false;
		let checked = false;
		compiler.watch({ aggregateTimeout: 50 }, (err, stats) => {
			if (err) return done(err);
			if (!scheduled) {
				scheduled = true;
				// the watcher has started; the change and the call share one tick
				setTimeout(() => {
					invalidated = true;
					const [changed, removed] = change(context);
					/** @type {import("../../").Watching} */ (
						compiler.watching
					).invalidateWithChangesAndRemovals(changed, removed);
				}, 300);
				return;
			}
			if (!invalidated || checked) return;
			checked = true;
			try {
				check(
					/** @type {import("../../").Stats} */ (stats),
					outputFileSystem
						.readFileSync(path.join(context, "dist/main.js"))
						.toString()
				);
			} catch (error) {
				return compiler.close(() => done(/** @type {Error} */ (error)));
			}
			compiler.close(done);
		});
	};

	it("should read a file created right before the call", (done) => {
		runInvalidate(
			"invalidate-created-file",
			{ "index.js": 'module.exports = require("./gen.json");' },
			(context) => {
				const file = path.join(context, "gen.json");
				fs.writeFileSync(file, '{"created":"value-created"}');
				return [new Set([file]), new Set()];
			},
			(stats, main) => {
				expect(stats.compilation.errors).toHaveLength(0);
				expect(main).toContain("value-created");
			},
			done
		);
	}, 10000);

	it("should read a file changed right before the call", (done) => {
		runInvalidate(
			"invalidate-changed-file",
			{
				"index.js": 'module.exports = require("./a");',
				"a.js": 'module.exports = "value-before";'
			},
			(context) => {
				const file = path.join(context, "a.js");
				fs.writeFileSync(file, 'module.exports = "value-after";');
				return [new Set([file]), new Set()];
			},
			(stats, main) => {
				expect(main).toContain("value-after");
			},
			done
		);
	}, 10000);

	it("should miss a file removed right before the call", (done) => {
		runInvalidate(
			"invalidate-removed-file",
			{
				"index.js": 'module.exports = require("./a");',
				"a.js": "module.exports = 1;"
			},
			(context) => {
				const file = path.join(context, "a.js");
				fs.unlinkSync(file);
				return [new Set(), new Set([file])];
			},
			(stats) => {
				expect(stats.compilation.errors).toHaveLength(1);
				expect(stats.compilation.errors[0].message).toContain(
					"Can't resolve './a'"
				);
			},
			done
		);
	}, 10000);
});
