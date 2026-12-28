// an anonymous function a call is passed has no name, which declaring the parameter would give it
var made = function (value) { return console.log("function"), value; }(function () {});
console.log(made.name);
var picked = function (value) { return console.log("class"), [value, value]; }(globalThis.missing || class {});
console.log(picked[0].name);
