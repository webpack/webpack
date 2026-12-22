var events = [];
function mark(label, value) { events.push(label); return value; }
function check(label, run) {
  try { run(); events.push(label + ":done"); }
  catch (error) { events.push(label + ":" + error.name); }
}
check("of", function () {
  var a;
  for (let a of (a = mark("of-value", 1), mark("of-tail", []))) mark("of-body", 0);
});
check("in", function () {
  for (const a in (a = mark("in-value", 2), mark("in-tail", {}))) mark("in-body", 0);
});
check("value-throws", function () {
  function fail() { events.push("value-throws"); throw { name: "value-error" }; }
  for (let a of (a = fail(), [])) mark("throw-body", 0);
});
check("var", function () {
  for (var a of (a = mark("var-value", 3), [4])) mark("var-body:" + a, 0);
  events.push("var-after:" + a);
});
check("different", function () {
  var a;
  for (let b of (a = mark("different-value", 5), [6])) mark("different-body:" + b, 0);
  events.push("different-after:" + a);
});
check("prefix", function () {
  for (let a of (mark("prefix", 0), a = 1, mark("prefix-tail", []))) mark("prefix-body", 0);
});
check("compound", function () {
  for (let a of (a += mark("compound-value", 1), [])) mark("compound-body", 0);
});
check("pattern", function () {
  for (let [a] of (a = mark("pattern-value", 1), [[2]])) mark("pattern-body", 0);
});
check("block", function () {
  try { for (let a of (a = mark("block-value", 1), [])) { var retained; } }
  catch (error) { events.push("block-inner:" + error.name); }
  events.push("retained:" + retained);
});
function keptComment() {
  for (let a of (a = 1, [])) /*! keep this loop body */ missing();
}
async function keptAwait() {
  for await (let a of (a = 1, [])) missing();
}
console.log(events.join(","));
