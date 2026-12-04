"use strict";

const { EventEmitter } = require("events");

// A callback lent for the call ends up subscribed for good.
const bus = new EventEmitter();

/**
 * @borrow listener
 * @param {() => void} listener lent for the call
 */
const notifyOnce = (listener) => {
	bus.on("tick", listener);
	bus.emit("tick");
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		notifyOnce(() => {});
	}
};

module.exports.dispose = () => {
	bus.removeAllListeners();
};
