"use strict";
function setup(value) {
	const choose = (flag) => flag ? value : 0;
	return [choose(value), choose(!value), choose];
}
globalThis.setup = setup;
console.log(setup(42)[0], setup(0)[1]);
