"use strict";

// Literals live in the source already: storing them makes no new string.
const status = /** @mut */ new Map();
const steps = /** @mut */ [];

module.exports.run = () => {
	status.set("phase", "done");
	steps.push("emit");
};
