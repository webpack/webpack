"use strict";

const { reportedFor } = require("../../../helpers/minimizerCases");

/** @import { Configuration } from "../../../../" */

const tooDeep = /Not enough stack space to parse input \(1:\d+\)/;

/**
 * Whether this Node.js loads `worker_threads` without a flag, as 10.x does not.
 * @returns {boolean} true when it does
 */
const hasWorkerThreads = () => {
	try {
		require("worker_threads");
		return true;
	} catch (_err) {
		return false;
	}
};

// WORKAROUND(minimizer-webpack-plugin): without worker threads its child
// processes pass a returned Error on as JSON, which drops the message.
const minimizerReport = hasWorkerThreads()
	? [reportedFor("page.html"), tooDeep]
	: [reportedFor("page.html")];
const buildFailed =
	/Module parse failed: Not enough stack space to parse input \(1:\d+\)/;

/**
 * The two CSS modules' build failures, and, where the page is minified, the
 * minifier's own report for each body it left as written: the `<style>`, the
 * `style=""` and the SVG `<style>`, which no CSS module parses.
 * @param {Configuration} options the configuration
 * @returns {(RegExp | RegExp[])[]} the expected errors
 */
module.exports = (options) => {
	const built = [buildFailed, buildFailed];
	return options.optimization && options.optimization.minimize
		? [...built, minimizerReport, minimizerReport, minimizerReport]
		: built;
};
