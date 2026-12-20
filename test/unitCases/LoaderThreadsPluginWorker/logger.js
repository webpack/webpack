"use strict";

/** @type {import("../../../").LoaderDefinition} */
module.exports = function (source) {
	const logger = this.getLogger("loader-thread-test");
	logger.info("worker info");
	logger.getChildLogger("child").warn("worker child");
	// same name: the cached logger
	this.getLogger("loader-thread-test").log("cached");
	// measured on the thread, sent as one entry
	logger.time("timer");
	logger.timeEnd("timer");
	// a function cannot cross threads, so the entry is dropped
	logger.info(() => "not sent");
	// the entry keeps the value as logged
	const value = { logged: true };
	logger.debug(value);
	/** @type {{ logged: boolean, later?: () => void }} */ (value).later = () => {};
	// default name and a function child name
	this.getLogger().info("default logger");
	this.getLogger()
		.getChildLogger(() => "function-child")
		.warn("worker fn child");
	return source;
};
