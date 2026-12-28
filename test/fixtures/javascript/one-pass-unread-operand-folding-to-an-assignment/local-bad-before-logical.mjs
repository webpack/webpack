var bad = globalThis.bad;
var b = 0;
function f() { return false; }
bad();
f() || (3 && (b = 1) && 0);
console.log(b);
