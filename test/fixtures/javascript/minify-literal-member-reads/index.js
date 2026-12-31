const log = console.log;
const made = (value) => (log("made"), value);
log({ __proto__: null, y: 1 }.y, { __proto__: made(null), y: 1 }.y, { "__proto__": { z: 2 }, y: 1 }.z);
log({ ["__proto__"]: 5, y: 1 }.y, { y: 1, __proto__() {} }.y, { get __proto__() { return 5; }, y: 1 }.y);
log({ get a() { return 1; }, set a(v) {}, a: 2 }.a, { a: 2, get a() { return 1; } }.a, { a: 2, set a(v) {} }.a);
log({ a: 2, get a() { return 1; }, a: 3 }.a, { get [made("k")]() { return 1; }, y: 1 }.y, { __proto__: null, y() { return this.q; } }.y());
