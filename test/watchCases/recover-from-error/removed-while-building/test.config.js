"use strict";

const currentWatchStep = require("../../../helpers/currentWatchStep");

module.exports = {
	/**
	 * The build the removal ran into still holds the file, which a fresh one does
	 * not: only the build the removal starts can match, so none is requested here.
	 * @param {Error} error the comparison failure, or a failure of the case itself
	 * @returns {void}
	 */
	watchError(error) {
		if (/^(?:no paused watcher|removal not observed)$/.test(error.message)) {
			throw error;
		}
		expect(currentWatchStep.step).toBe("1");
	}
};
