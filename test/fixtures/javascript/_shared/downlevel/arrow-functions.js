class Counter { constructor() { this.n = 1; } read() { return [1, 2].map((x) => x + this.n); } later() { return () => () => this.n++; } }
function args() { return ((...own) => arguments.length + own.length)(1, 2, 3); }
const counter = new Counter(); const later = counter.later();
later()(); console.log(counter.read(), args("a"), later()(), counter.n);
const make = (a, b = a) => ({ a, b }); console.log(JSON.stringify(make(1)), ((x) => { if (x) return "t"; })(0));
function outer() { return (() => { "nested"; return (() => this)(); })(); } console.log(outer.call("s") == "s");
