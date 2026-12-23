var realm = Function("return this")();
var trace = [];
var first = true;
var second = true;
var fail = false;
Object.defineProperty(realm, "x", { configurable: true, get: function () { trace.push("x"); return first; } });
Object.defineProperty(realm, "y", {
    configurable: true,
    get: function () { trace.push("y"); return second; },
    set: function (value) { trace.push("set:" + value); if (fail) throw new Error("set"); }
});
function f() { if (x) y = 0; if (y) y = 0; }
f();
first = false;
f();
second = false;
f();
first = true;
fail = true;
try { f(); } catch (error) { trace.push(error.message); }
console.log(trace.join(","));
delete realm.x;
delete realm.y;
