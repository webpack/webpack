"use strict";

const currentWatchStep = require("../../../helpers/currentWatchStep");

module.exports = {
	/**
	 * The build the removal ran into still holds the file, which a fresh one does
	 * not: only the build the removal starts can match, so none is requested here.
	 * @returns {void}
	 */
	watchError() {
		expect(currentWatchStep.step).toBe("1");
	}
};
