function called(Symbol) { return Symbol("shadowed"); }
console.log(called(value => value));
const value = { toString() { console.log("convert"); return "name"; } };
console.log(typeof Symbol(value));
try { new Symbol("constructor"); } catch (error) { console.log(error.name); }
console.log(typeof Symbol("first", console.log("extra")));
