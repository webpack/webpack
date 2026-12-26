exports.a = "a";
exports.b = "b";
exports.c = "c";

let a;
let b;
let rest;
({ a, ...rest } = { b } = exports);

exports.read = [a, b, rest.c];
