"use strict";

// From lib/ExportsInfo.js: a `Map` built with `set`, and the lists in it grown
// with `push` — Rust needs `let mut map` and `get_mut` for both.
module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		const usedInRuntime = new Map([
			["main", 1],
			["worker", 1],
			["legacy", 2]
		]);
		const map = new Map();
		for (const [runtime, used] of usedInRuntime) {
			const list = map.get(used);
			if (list !== undefined) list.push(runtime);
			else map.set(used, [runtime]);
		}
	}
};
