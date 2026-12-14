function id(value) { return value; }
var fixed = 2;
var calls = 0;
function effect() { calls++; return calls; }
console.log("known", id(fixed), id(fixed, 1));
console.log("extra", id(fixed, effect()), calls);
console.log("literal extra", id(2, effect()), calls);
console.log("unknown", id(effect()), calls);
console.log("none", id());
console.log("nested", id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(id(fixed)))))))))))))))))))))))))))))));
