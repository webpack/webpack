"use strict";
globalThis.events = [];
Object.defineProperty(Object.prototype, "observed", {
	configurable: true,
	set() {
		globalThis.events.push(this !== Object.prototype, arguments[0]);
	}
});
const holder = {};
holder.observed = 7;
delete Object.prototype.observed;
console.log(globalThis.events.join("|"));
export {};
