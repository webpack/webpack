var calls = 0;
function step() { calls++; return true; }
function run(flag) { if (flag) return; else { var left = 2; while (step() && --left > 0) calls += 10; } }
run(true);
observe(calls);
var live = 1;
live = 5;
observe(live);
var repeated = 0;
function discardedRepeated() { repeated++; }
var repeated = 2;
observe(repeated);
var captured = 0;
function discardedCapture() { captured++; }
globalThis.readCaptured = function() { return captured; };
observe(captured);
console.log(globalThis.readCaptured());
observe(early);
var early = 1;
function discardedEarly() { early++; }
globalThis.mapped = function(a) { a = 3; return arguments[0]; };
console.log(globalThis.mapped(2));
var enumerated = 1;
for (var enumerated in { x: 0 }) {}
observe(enumerated);
console.log("after");
