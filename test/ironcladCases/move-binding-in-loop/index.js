"use strict";

// Rust's "value moved here, in previous iteration of loop": the same value is
// moved out of `shared` on every pass.
module.exports.run = () => {
	const shared = { built: 0 };
	for (let i = 0; i < 3; i++) {
		const local = shared;
		void local.built;
	}
};
