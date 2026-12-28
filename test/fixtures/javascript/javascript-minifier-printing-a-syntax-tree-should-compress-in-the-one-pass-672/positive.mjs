var input = {};
Object.assign(Math, input);
function unused(value = Number) {}
var stringAlias = String;
var values = [Math.abs(-1), Number.isNaN(1), "a".concat("b")];
console.log(values.join("|"));
