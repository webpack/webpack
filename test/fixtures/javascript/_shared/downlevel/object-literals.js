const log = []; const key = (x) => { log.push(x); return x; }; const a = 1;
const base = { hi() { return "base" + this.v; } };
const object = { a, [key("k")]: key("v"), get [key("g")]() { return this.a; }, set g(v) { this.a = v; }, method() { return this.a; }, "quoted-name": 2, async: 3, v: 7 };
const child = { __proto__: base, v: 1, hi() { return "own" + this.v; } };
object.g = 5; console.log(JSON.stringify(object), object.method(), child.hi(), Object.keys(child).join(), log.join());
