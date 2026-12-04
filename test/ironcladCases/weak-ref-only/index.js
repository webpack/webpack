"use strict";

// A WeakRef does not keep its target alive.
const refs = /** @mut */ [];

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		const target = { id: i };
		refs.push(new WeakRef(target));
	}
};
