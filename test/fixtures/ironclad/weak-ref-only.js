"use strict";

// A WeakRef does not keep its target alive.
const refs = [];

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		const target = { id: i }; // freed
		refs.push(new WeakRef(target)); // kept
	}
};
