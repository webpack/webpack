const events = [];
let truthy = true;
let reads = 0;
Object.defineProperty(globalThis, "a", {
	configurable: true,
	get() { events.push("read a"); return truthy ? ++reads : 0; },
	set(value) { events.push("set a " + value); }
});
Object.defineProperty(globalThis, "b", {
	configurable: true,
	get() { events.push("read b"); return 3; }
});
Object.defineProperty(globalThis, "c", {
	configurable: true,
	get() { events.push("read c"); return 7; },
	set(value) { events.push("set c " + value); }
});
function read() {
	a = b;
	if (a) return a;
	if (b) c = b;
	return c;
}
console.log(read(), events.join(","));
truthy = false;
events.length = 0;
console.log(read(), events.join(","));
