const events = [];
const symbol = Symbol("entry");
const target = {
	first: 1,
	get second() { events.push("getter"); delete this.third; return 2; },
	third: 3,
	[symbol]: 4
};
const object = new Proxy(target, {
	ownKeys(value) { events.push("keys"); return Reflect.ownKeys(value); },
	getOwnPropertyDescriptor(value, key) { events.push("descriptor:" + String(key)); return Reflect.getOwnPropertyDescriptor(value, key); },
	get(value, key, receiver) { events.push("get:" + String(key)); return Reflect.get(value, key, receiver); }
});
const { first, ...rest } = object;
console.log(first, Object.keys(rest).join("|"), rest[symbol], events.join("|"));
events.length = 0;
target.third = 3;
const copy = { ...object };
console.log(Object.keys(copy).join("|"), copy[symbol], events.join("|"));
