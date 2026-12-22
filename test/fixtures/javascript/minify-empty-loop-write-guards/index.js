const observations = [];
function check(label, run) {
  try { run(); } catch (error) { observations.push(label + ":" + error.name); }
}
function sentinel(value) {
  observations.push("before:" + String(value));
  throw new Error("stop");
}
Object.defineProperty(Function("return this")(), "writeGuard", {
  configurable: true,
  set(value) { observations.push("set:" + value); throw new Error("stop"); }
});
check("global", function () { while (writeGuard = 2); observations.push("unreached"); });
check("tdz", function () { while (lexical = 2); let lexical; });
check("const", function () { const fixed = 0; while (fixed = 2); });
check("before", function () { var value; sentinel(value); while (value = 2); observations.push(value); });
(function () { var value; while (value = 2) { break; } observations.push("body:" + value); })();
(function () { var value; while (value = 0); observations.push("false:" + value); })();
console.log(observations.join(","));
