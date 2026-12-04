"use strict";

const { EventEmitter } = require("events");

const bus = new EventEmitter();

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		const onTick = () => i;
		bus.on("tick", onTick);
		bus.off("tick", onTick);
	}
};
