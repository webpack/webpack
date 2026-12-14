var value = 1000;
var missing;
console.log("defined", false === (typeof value > "u"));
console.log("undefined", true === (typeof missing > "u"));
console.log("reversed", false === ("u" < typeof value));
console.log("before", true === (typeof value < "u"));
console.log("negated", !((value ?? 16) === (typeof value > "u")));
console.log("outer", 1 + (typeof value > "u"));
console.log("undeclared", true === (typeof absent > "u"));
