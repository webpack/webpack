// Each export is called compiled in dynamic mode and on Node.js, and must do the same.

exports.case1 = () => {
return 1 + 2 + "a" + 3 + null + undefined + true;
};

exports.case2 = () => {
let s = ""; for (let i = 0; i < 50; i++) s += i; return s;
};

exports.case3 = () => {
return [typeof 1, typeof "a", typeof undefined, typeof null, typeof {}, typeof (() => 1), typeof zzz, typeof true];
};

exports.case4 = () => {
const o = { a: 1, b: { c: [1, 2, 3] }, "x y": 2, 5: "five" }; o.d = o.a + 1; delete o.a; o.b.c[5] = 9; return o;
};

exports.case5 = () => {
const fs = []; for (let i = 0; i < 3; i++) fs.push(() => i); return [fs[0](), fs[1](), fs[2]()];
};

exports.case6 = () => {
var out = []; for (var i = 0; i < 3; i++) out.push(() => i); return [out[0](), out[2]()];
};

exports.case7 = () => {
class A { constructor(x) { this.x = x; } get y() { return this.x * 2; } static make(x) { return new this(x); } m() { return "A" + this.x; } }
class B extends A { constructor(x) { super(x + 1); this.z = 3; } m() { return "B" + super.m(); } }
const b = B.make(4); return [b.x, b.y, b.m(), b instanceof A, b instanceof B, b.z, A.name, B.name];
};

exports.case8 = () => {
class C { #p = 1; static #c = 0; f = this.#p + 1; static s = 5; #m() { return this.#p; } inc() { this.#p++; C.#c++; return [this.#m(), C.#c, this.f, C.s, #p in this]; } }
const c = new C(); c.inc(); return c.inc();
};

exports.case9 = () => {
const { a, b: { c = 5, ...rest }, ...others } = { a: 1, b: { d: 2, e: 3 }, f: 4, g: 5 }; return [a, c, rest, others];
};

exports.case10 = () => {
const [a, , b = 3, ...r] = [1, 2, undefined, 4, 5]; return [a, b, r];
};

exports.case11 = () => {
let a = 1, b = 2; [a, b] = [b, a]; return [a, b];
};

exports.case12 = () => {
const f = (a, b = a + 1, ...c) => [a, b, c]; return [f(1), f(1, 2, 3, 4), f.length, f.name];
};

exports.case13 = () => {
try { null.x; } catch (e) { return [e.name, e.message, e instanceof TypeError]; }
};

exports.case14 = () => {
try { undefinedName; } catch (e) { return [e.name, e.message]; }
};

exports.case15 = () => {
try { x; let x = 1; } catch (e) { return [e.name, e.message]; }
};

exports.case16 = () => {
const f = () => { try { return 1; } finally { log.push("f"); } }; const log = []; return [f(), log];
};

exports.case17 = () => {
const log = []; const f = () => { for (let i = 0; i < 5; i++) { try { if (i === 1) continue; if (i === 3) break; log.push(i); } finally { log.push("f" + i); } } return "end"; }; return [f(), log];
};

exports.case18 = () => {
const f = () => { try { throw new Error("a"); } catch (e) { return e.message; } finally { return "z"; } }; return f();
};

exports.case19 = () => {
outer: for (let i = 0; i < 3; i++) { for (let j = 0; j < 3; j++) { if (j === 1) continue outer; if (i === 2) break outer; r.push([i, j]); } } var r = r || []; return r;
};

exports.case20 = () => {
var r = []; outer: for (let i = 0; i < 3; i++) { for (let j = 0; j < 3; j++) { if (j === 1) continue outer; if (i === 2) break outer; r.push([i, j]); } } return r;
};

exports.case21 = () => {
const f = (x) => { switch (x) { case 1: return "one"; case 2: x = 5; case 3: x++; break; default: x = "d"; } return x; }; return [f(1), f(2), f(3), f(4)];
};

exports.case22 = () => {
function* g() { const x = yield 1; try { yield x * 2; } finally { yield "f"; } return 9; } const it = g(); return [it.next(), it.next(5), it.return(7), it.next(), it.next()];
};

exports.case23 = () => {
function* g() { yield* [1, 2]; const r = yield* h(); yield r; } function* h() { yield "h"; return "r"; } return [...g()];
};

exports.case24 = () => {
function* fib() { let [a, b] = [0, 1]; for (;;) { yield a; [a, b] = [b, a + b]; } } const r = []; for (const x of fib()) { if (x > 50) break; r.push(x); } return r;
};

exports.case25 = () => {
const r = []; for (const k in { b: 1, a: 2, 3: 1, 1: 1 }) r.push(k); return r;
};

exports.case26 = () => {
const o = { __proto__: { inherited: 1 }, own: 2 }; const r = []; for (const k in o) r.push(k); return r;
};

exports.case27 = () => {
return `a${1 + 1}b${[1, 2]}c`;
};

exports.case28 = () => {
const tag = (s, ...v) => [s.raw.join("|"), s.join("|"), v]; return tag`x${1}\n${2}y`;
};

exports.case29 = () => {
const o = { a: null, f() { return this.v; }, v: 3 }; return [o?.a?.b, o.x?.y.z, o.f?.(), o.g?.(), (o?.f)(), delete o?.v, o.v];
};

exports.case30 = () => {
let a = null; a ??= 5; let b = 0; b ||= 6; let c = 1; c &&= 7; return [a, b, c, a ?? 1, 0 ?? 1];
};

exports.case31 = () => {
const o = { get x() { return this._x || "none"; }, set x(v) { this._x = v + 1; } }; const before = o.x; o.x = 5; return [before, o.x];
};

exports.case32 = () => {
function F(a) { this.a = a; } F.prototype.g = function () { return this.a; }; const f = new F(3); return [f.g(), f.constructor === F, f instanceof F];
};

exports.case33 = () => {
let i = 5; const a = i++ + ++i; const o = { n: 1 }; o.n += 5; o["n"]++; return [a, i, o.n--, o.n];
};

exports.case34 = () => {
return (function () { return arguments.length + arguments[1]; })(1, 2, 3);
};

exports.case35 = () => {
const f = function fact(n) { return n < 2 ? 1 : n * fact(n - 1); }; return f(10);
};

exports.case36 = () => {
let depth = 0; const f = () => { depth++; f(); }; try { f(); } catch (e) { return [e.name, e.message, depth > 100]; }
};

exports.case37 = () => {
const f = (...a) => a.length; return f(...[1, 2], 3, ...[4]);
};

exports.case38 = () => {
{ function inner() { return 1; } } return inner();
};

exports.case39 = () => {
return typeof later; { function later() {} }
};

exports.case40 = () => {
var x = 1; { let x = 2; { var y = x; } } return [x, y];
};

exports.case41 = () => {
const o = {}; o[1.5] = 1; o["01"] = 2; o[-1] = 3; o[2] = 4; o[1] = 5; return Object.keys(o);
};

exports.case42 = () => {
const x = 1; try { x = 2; } catch (e) { return e.message; }
};

exports.case43 = () => {
const a = [3, 1, 2]; a.length = 1; a[3] = 1; return [a.length, 2 in a, 3 in a];
};

exports.case44 = () => {
const r = []; const it = { [Symbol2()]() {} }; function Symbol2() { return "k"; } return Object.keys(it);
};

exports.case45 = () => {
do { var n = (n || 0) + 1; } while (n < 5); return n;
};

exports.case46 = () => {
const o = { toString() { return "s"; }, valueOf() { return 4; } }; return [o + 1, `${o}`, o * 2, o > 3];
};

exports.case47 = () => {
return ((a, b) => a + b).call(null, 1, 2) + Math_(3); function Math_(x) { return x; }
};

exports.case48 = () => {
const b = function (a, b) { return [this.v, a, b, new.target === undefined]; }.bind({ v: 1 }, 2); return b(3);
};

exports.case49 = () => {
throw new RangeError("out");
};

exports.case50 = () => {
throw { a: 1 };
};

exports.case51 = () => {
const o = {}; for (let i = 0; i < 1000; i++) o["k" + i] = i; let s = 0; for (const k in o) s += o[k]; for (let i = 0; i < 990; i++) delete o["k" + i]; return [s, Object.keys(o)];
};

exports.case52 = () => {
label: { if (true) break label; return "no"; } return "yes";
};

exports.case53 = () => {
const o = { f: () => 1, g: function () {}, h: class {}, ["i" + 1]: () => 2 }; return [o.f.name, o.g.name, o.h.name, o.i1.name];
};

exports.case54 = () => {
return [void 0, !0, !"", +"12", -"3", +true, +"x", +[], +{}];
};

exports.case55 = () => {
undefinedFn();
};

exports.case56 = () => {
const o = { a: {} }; o.a.b();
};

exports.case57 = () => {
const [x] = null;
};

exports.case58 = () => {
class A { constructor() { this.t = new.target.name; } } class B extends A {} return [new A().t, new B().t];
};

exports.case59 = () => {
class A { static { this.x = 1; } static y = this.x + 1; } return [A.x, A.y];
};

exports.case60 = () => {
class A {} A();
};

