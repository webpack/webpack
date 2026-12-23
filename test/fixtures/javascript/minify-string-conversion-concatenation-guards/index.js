function concatenate(arguments, second) { return (arguments + "") + (second + ""); }
function grouped(first, x, y) { return (first + "") + ((x + y) + ""); }
function numeric(first, second) { return (first + "") + ((+second) + ""); }
function updated(first, second) { return (first + "") + ((++second) + ""); }
function choose(first, second, third) { return (first + "") + ((second ? second : third) + ""); }
var value = { [Symbol.toPrimitive](hint) {
 console.log("hint", hint);
 return hint === "number" ? 4 : "text";
} };
console.log("read", concatenate(value, value));
console.log("group", grouped("prefix", 2, 3));
console.log("numeric", numeric("prefix", value));
console.log("update", updated("prefix", 2));
console.log("choose", choose("prefix", 0, value));
try { concatenate(Symbol("first"), value); }
catch (error) { console.log("first symbol", error.name); }
try { concatenate(value, Symbol("second")); }
catch (error) { console.log("second symbol", error.name); }
