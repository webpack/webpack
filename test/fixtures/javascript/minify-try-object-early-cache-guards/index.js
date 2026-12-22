globalThis.parent = "outer-parent";
globalThis.label = "outer-label";
let stored;
function setStored(value) { stored = value; }
function use(value) { const parent = "inner"; setStored(value); console.log(parent); }
const first = { m() { console.log(parent); } };
try { use(first); } catch(error) { console.log(error.name); }
stored.m();
function setLabeled(label) { stored = label; }
function forward(component) { setLabeled(component); }
const second = { m() { console.log(label); } };
try { forward(second); } catch(error) { console.log(error.name); }
stored.m();
const seen = [];
function collect(value) { seen.push(value); }
const repeated = { m() { return 1; } };
try { for (let i = 0; i < 2; i++) collect(repeated); } catch(error) { console.log(error.name); }
console.log(seen[0] === seen[1]);
function twice(value) { seen.push(value,value); }
const shared = { m() { return 2; } };
try { twice(shared); } catch(error) { console.log(error.name); }
console.log(seen[2] === seen[3]);
function mark() { console.log("initialize"); return 1; }
const effectful = { m() { return 3; }, value: mark() };
try { setStored(effectful); } catch(error) { console.log(error.name); }
console.log(stored.value);
function evaluate(value) { const hidden = "inner"; setStored(value); console.log(hidden); }
const evaluated = { m() { return eval("typeof hidden"); } };
try { evaluate(evaluated); } catch(error) { console.log(error.name); }
console.log(stored.m());
