var callbacks = [], first;
function inspect(fn) {
  if (!first) first = fn;
  console.log("identity", first === fn, fn.length);
  return fn(2);
}
function store(reader) { callbacks.push(reader); console.log("during", reader()); }
function build(register, handoff) {
  let amount = 10;
  const load = value => amount + value;
  const box = { slot: load };
  const reader = () => handoff(box.slot);
  register(reader);
  amount = 11;
  return reader;
}
var read = build(store, inspect);
console.log("after", read(), callbacks[0]());
function shadow(register, handoff) {
  const load = value => value + 1;
  const box = { slot: load };
  const reader = load => handoff(box.slot);
  register(reader);
  return reader;
}
var shadowRead = shadow(function(reader){ callbacks.push(reader); }, function(fn){ return fn(3); });
console.log("shadow", shadowRead(function(){ return 99; }), callbacks[1](null));
function early(register, handoff) {
  const load = value => value + 1;
  const reader = () => handoff(box.slot);
  register(reader);
  const box = { slot: load };
  return reader;
}
try { early(function(reader){ reader(); }, inspect); }
catch (error) { console.log("early", error.name); }
function keyword(register, handoff) {
  const yield = value => value + 100;
  const box = { slot: yield };
  const reader = () => { "use strict"; return handoff(box.slot); };
  register(reader);
  return reader;
}
var keywordRead = keyword(function(reader){ callbacks.push(reader); }, function(fn){ return fn(4); });
console.log("keyword", keywordRead(), callbacks[2]());
function getter(register, handoff) {
  const load = value => value + 1;
  const box = { get slot(){ console.log("getter"); return load; } };
  const reader = () => handoff(box.slot);
  register(reader);
  return reader;
}
var getterRead = getter(function(reader){ callbacks.push(reader); }, function(fn){ return fn(5); });
console.log("get", getterRead(), callbacks[3]());
function unused() {
  const load = value => value + 1;
  const box = { slot: load };
  const reader = () => inspect(box.slot);
  return 42;
}
console.log("unused", unused());
