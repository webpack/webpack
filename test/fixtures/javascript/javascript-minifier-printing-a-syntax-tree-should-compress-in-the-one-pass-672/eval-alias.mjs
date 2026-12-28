var stringAlias = String;
eval("stringAlias.prototype.concat = function(value) { return 'eval:' + value; }");
console.log("a".concat("b"));
