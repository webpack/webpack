"use strict";

require("../helpers/warmup-webpack");

const path = require("path");
const { Volume, createFsFromVolume } = require("memfs");

/** @import { IFs } from "memfs" */
/** @import { OutputFileSystem } from "../../" */

// Browser code bundles the logger: webpack-dev-middleware's hot client logs
// through these two, and `lib/logging/runtime.js` wraps them.
const LOGGER = path.resolve(__dirname, "../../lib/logging/Logger.js");
const CONSOLE_LOGGER = path.resolve(
	__dirname,
	"../../lib/logging/createConsoleLogger.js"
);

describe("the logger in a bundle for a page", () => {
	it("should need no Node.js built-in module and no other webpack module", (done) => {
		const webpack = require("../..");

		const compiler = webpack({
			mode: "development",
			devtool: false,
			target: "web",
			context: __dirname,
			entry: [LOGGER, CONSOLE_LOGGER],
			output: { path: "/" }
		});
		compiler.outputFileSystem = /** @type {OutputFileSystem & IFs} */ (
			createFsFromVolume(new Volume())
		);
		compiler.run((err, stats) => {
			if (err) return done(err);
			const { errors, modules } = /** @type {import("../../").Stats} */ (
				stats
			).toJson({
				all: false,
				errors: true,
				modules: true
			});
			compiler.close((closeErr) => {
				if (closeErr) return done(closeErr);
				try {
					expect(
						/** @type {import("../../").StatsError[]} */ (errors).map(
							(error) => error.message
						)
					).toEqual([]);
					// Clients copy just these two files, so they require only each other.
					expect(
						/** @type {import("../../").StatsModule[]} */ (modules)
							.map((module) => module.identifier)
							.sort()
					).toEqual([LOGGER, CONSOLE_LOGGER].sort());
					done();
				} catch (assertion) {
					done(assertion);
				}
			});
		});
	});
});
