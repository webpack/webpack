"use strict";

// Rust's E0382 "use of partially moved value": `let b = a.f;` moves `f` out of
// `a`, so `a.f` and `a` itself are unusable afterwards, but `a.g` is fine.
module.exports.run = () => {
	const options = { resolve: { alias: {} }, mode: "production" };
	const resolve = options.resolve;
	void resolve.alias;
	void options.mode;
	void options.resolve.alias;
	void { options };
};
