"use strict";

// Literals live in the source already: storing them makes no new string.
/** @cell */
const status = new Map();
/** @cell */
const steps = [];

module.exports.run = () => {
	status.set("phase", "done");
	steps.push("emit");
};
