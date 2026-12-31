const o = { f() { return this === undefined; } };
function f(a, b) { var t; return [(t = a.f)?.(), (t = b.f)?.()]; }
console.log(f(o, o), f(o, o));
