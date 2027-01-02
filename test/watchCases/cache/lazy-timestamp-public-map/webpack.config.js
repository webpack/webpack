"use strict";

const path = require("path");
const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "production",
	cache: { type: "memory" },
	plugins: [
		(compiler) => {
			compiler.hooks.done.tap("PublicTimestampMap", () => {
				if (!compiler.watchMode || currentWatchStep.step === "0") return;
				const file = path.join(compiler.context, "stable.js");
				const timestamps = compiler.fileTimestamps;
				if (!timestamps) throw new Error("Missing file timestamps");

				// Do not read the ordinary size or iterator first: both would fill
				// an exposed lazy view and hide this compatibility regression.
				expect(Map.prototype.has.call(timestamps, file)).toBe(true);
				const get = /** @type {typeof timestamps.get} */ (Map.prototype.get);
				expect(get.call(timestamps, file)).toBe(timestamps.get(file));
				if (typeof structuredClone === "function") {
					const clone = structuredClone(timestamps);
					expect(clone.get(file)).toEqual(timestamps.get(file));
					expect(clone.size).toBe(timestamps.size);
				}
			});
		}
	]
};
