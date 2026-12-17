"use strict";

// Literals live in the source already: storing them makes no new string.
/** @type {InteriorMutable<Map<string, string>>} */
const status = new Map();
/** @type {InteriorMutable<string[]>} */
const steps = [];

module.exports.run = () => {
	status.set("phase", "done");
	steps.push("emit");
};
