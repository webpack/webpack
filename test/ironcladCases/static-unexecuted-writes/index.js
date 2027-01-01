"use strict";

// rustc checks every path: writing through an immutable binding is
// an error even where no run ever reaches it. A `let` may be given another value.
module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		const config = { mode: "development" };
		let retries = 3;
		if (i > 10) {
			config.mode = "production";
			retries = 0;
		}
		void (config.mode + retries);
	}
};
