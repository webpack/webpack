"use strict";

module.exports.calls = [
	`function target() { "use strict"; return this === undefined; }
	console.log((0, target)());
	with ({ target }) { console.log((0, target)()); }`,
	`function target() { "use strict"; return this === undefined; }
	console.log((0, target)());`,
	`const held = { add(a, b) { return a + b; } };
	console.log(held.add(1, 2), { add(a, b) { return a + b; } }.add(3, 4));
	console.log({ pair() { return { left: 1, right: 2 }; } }.pair().left);`
];
