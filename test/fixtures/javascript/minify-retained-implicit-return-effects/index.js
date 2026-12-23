var events = [], a, b = 10, c, d = 20, fail = false;
Function("return this")().e = function () {
  events.push("tail");
  if (fail) throw Error("tail-error");
  return { get then(){ throw Error("then-read"); }, toString(){ events.push("coercion"); return "wrong"; } };
};
function f(undefined) { if (a) return b; if (c) return d; }
function g(undefined) { if (a) return b; if (c) return d; e(); }
function sequence(undefined) {
  if (events.push("test-a"), a) return events.push("value-b"), b;
  if (events.push("test-c"), c) return events.push("value-d"), d;
  e();
}
function three(undefined) { if (a) return b; if (c) return d; if (fail) return 30; }
function withElse(undefined) { if (a) return b; else events.push("else"); if (c) return d; }
function observe(label, run) {
  try { events.push(label + ":" + String(run())); }
  catch (error) { events.push(label + ":" + error.message); }
}
a = true; c = true;
observe("first-f", function(){ return f(99); });
observe("first-g", function(){ return g(99); });
observe("first-sequence", function(){ return sequence(99); });
a = false; c = true;
observe("second-f", function(){ return f(99); });
observe("second-g", function(){ return g(99); });
observe("second-sequence", function(){ return sequence(99); });
a = false; c = false;
observe("none-f", function(){ return f(99); });
observe("none-g", function(){ return g(99); });
observe("none-sequence", function(){ return sequence(99); });
observe("constructor", function(){ return typeof new g(99); });
fail = true;
observe("throw-g", function(){ return g(99); });
observe("throw-sequence", function(){ return sequence(99); });
observe("three", function(){ return three(99); });
observe("else", function(){ return withElse(99); });
console.log(events.join(","));
