globalThis.unknown = 3;
globalThis.observe = function(value) { console.log("observe", typeof value, Object.is(value, -0) ? "-0" : String(value)); };
if ((function() { return this; })() === void 0 && (function(a) { a = 2; return arguments[0]; })(1) !== 1) throw "Module arguments are mapped";
