"use strict";
globalThis.events = [];
Object.defineProperty(Object.prototype, "observed", {
	configurable: true,
	get() {
		globalThis.events.push(this !== Object.prototype);
		return 7;
	}
});
const holder = {};
holder.observed;
delete Object.prototype.observed;
console.log(globalThis.events.join("|"));
export {};
