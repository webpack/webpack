"use strict";

const currentWatchStep = require("../../../helpers/currentWatchStep");

/**
 * @returns {string} a module importing another module in each step
 */
module.exports = function loader() {
	return currentWatchStep.step === "0"
		? 'export { default } from "./a.js";'
		: 'export { default } from "./b.js";';
};
