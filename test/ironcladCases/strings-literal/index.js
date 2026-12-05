"use strict";

// Literals live in the source already: storing them makes no new string.
/** @mut */
const status = new Map();
/** @mut */
const steps = [];

module.exports.run = () => {
	status.set("phase", "done");
	steps.push("emit");
};
