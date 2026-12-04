"use strict";

const { EventEmitter } = require("events");

// Subscribed to a long-lived emitter and never unsubscribed.
const bus = new EventEmitter();

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		bus.on("tick", () => i); // kept
	}
};
