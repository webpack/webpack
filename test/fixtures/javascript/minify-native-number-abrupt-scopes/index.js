var local = "outer";
function hoisting() {
 console.log("hoist", local, typeof declared);
 (1.23).toFixed(-1);
 var local = "inner";
 function declared() { return "kept by hoisting"; }
 console.log("unreached-hoist");
}
try { hoisting(); } catch (error) { console.log("hoist-error", error.name); }
var lexical = "outer";
function tdz() {
 console.log("must-not-read-outer", lexical);
 (1.23).toFixed(-1);
 let lexical = "inner";
}
try { tdz(); } catch (error) { console.log("tdz", error.name); }
var trace = [];
function before() { trace.push("before"); return 1; }
function after() { trace.push("after"); return 2; }
try {
 console.log(before(), (1.23).toFixed(-1), after());
 trace.push("unreached-arguments");
} catch (error) { trace.push(error.name); }
console.log(trace.join(","));
try {
 try {
  (1.23).toPrecision(-1);
  console.log("unreached-finally");
 } finally { console.log("finally"); }
} catch (error) { console.log("finally-error", error.name); }
console.log("after-finally");
