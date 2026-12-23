function later() { return typeof value === "undefined"; }
let value = {};
console.log("later", later());
const Deferred = class { field = typeof initialized === "undefined"; };
let initialized = {};
console.log("field", new Deferred().field);
let existing;
console.log("initialized", typeof existing === "undefined");
function deferred() { return () => typeof closed === "undefined"; }
const callback = deferred();
let closed = {};
console.log("callback", callback());
try { console.log(typeof first !== "undefined"); let first; }
catch (error) { console.log("let", error.name); }
try { console.log(typeof second === "undefined"); const second = 1; }
catch (error) { console.log("const", error.name); }
