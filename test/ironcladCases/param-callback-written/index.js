"use strict";

// A callback's parameter is one too: `iter_mut` hands out `&mut`, so the
// callback says `@bm`, or it may not write.
module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		const items = /** @mut */ [{ seen: false }, { seen: false }];
		items.forEach((item) => {
			item.seen = true;
		});
		items.forEach(/** @bm item */ (item) => {
			item.seen = false;
		});
	}
};
