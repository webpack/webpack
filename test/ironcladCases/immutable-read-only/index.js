"use strict";

// Reading an immutable value every way there is, and copying it into a
// mutable one, writes nothing to it.
module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		const config = { mode: "development", entries: ["a", "b"] };
		/** @type {Mutable<{ entries: string[]; mode: string; }>} */
		const copy = { ...config, entries: [...config.entries] };
		copy.mode = "production";
		copy.entries.push("c");
		const text = JSON.stringify(config) + Object.keys(config).join();
		const [first] = config.entries;
		void (text + first + config.entries.map((entry) => entry.length).join());
	}
};
