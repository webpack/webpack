"use strict";

// A WeakMap value lives exactly as long as its key — even when it points back
// at the key, which a strong Map would turn into a leak.
/** @cell */
const metadata = new WeakMap();

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		const key = { id: i };
		metadata.set(key, { owner: key });
	}
};
