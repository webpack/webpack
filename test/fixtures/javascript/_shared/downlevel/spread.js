const log = [];
const iterable = { *[Symbol.iterator]() { log.push("start"); yield 1; yield 2; log.push("end"); } };
const holder = { base: 10, add(...values) { return values.reduce((a, b) => a + b, this.base); } };
class Point { constructor(...at) { this.at = at; } }
const list = [3, , 4];
console.log([0, ...iterable, ...list].length, JSON.stringify([...list, ..."ab", ...new Set([1, 1])]), Math.max(...iterable, 0), holder.add(...iterable, 5), new Point(...list, 1).at.length);
const getter = { get g() { log.push("g"); return 1; }, __proto__: { hidden: 1 } };
console.log(JSON.stringify({ a: 0, ...getter, ...null, ...(list.length > 5 && { never: 1 }), a: 2, ..."hi" }), log.join());
