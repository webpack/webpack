"use strict";

// A callback's parameter is one too: `iter_mut` hands out `&mut`, so the
// callback types it `MutablyBorrowed<T>`, or it may not write.
module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		/** @type {Mutable<{ seen: boolean; }[]>} */
		const items = [{ seen: false }, { seen: false }];
		items.forEach((item) => {
			item.seen = true;
		});
		items.forEach(/** @param {MutablyBorrowed<{ seen: boolean }>} item */ (item) => {
			item.seen = false;
		});
	}
};
