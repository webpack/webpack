"use strict";

// Rust's E0382 "use of moved value": `let b = a;` moves `a`'s value, so reading
// `a` afterwards — directly, in `{ a }`, or in a later move — is an error.
module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		const options = { mode: "production" };
		const normalized = options;
		void normalized.mode;
		void options.mode;
		void { options };
	}
};
