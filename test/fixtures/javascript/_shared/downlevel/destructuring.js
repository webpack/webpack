const log = [];
const source = { get a() { log.push("a"); return undefined; }, b: { c: [1, null, 3] }, ["k" + 1]: 5, z: 0 };
const { a = log.push("default"), b: { c: [first, second = 9, ...others] }, ["k" + 1]: computed, ...remaining } = source;
console.log(a, first, second, others, computed, JSON.stringify(remaining));
let x = 1, y = 2; [x, y] = [y, x]; ({ x, q: y = 7 } = { x: x + 1 }); const target = {}; [target.p, target["r"]] = "uv";
console.log(x, y, JSON.stringify(target));
const closes = { [Symbol.iterator]: () => ({ next: () => ({ done: false, value: 4 }), return() { log.push("closed"); return {}; } }) };
const [one] = closes; for (const [key, { v = "none" } = {}] of [["m", { v: 1 }], ["n"]]) console.log(one, key, v);
try { const { missing } = null; console.log(missing); } catch (error) { console.log(error instanceof TypeError); }
console.log(log.join());
