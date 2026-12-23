var calls = [];
var a = "outer";
var object = {
    set a(unused) { calls.push(a); },
    set b(value) { calls.push(value); },
    set c(unused = calls.push("default")) { calls.push("body"); },
    set d(unused) { eval("calls.push(unused)"); },
    set e(unused) { var local = "local"; calls.push(local); },
    set f(unused) { function nested() { return a; } calls.push(nested()); },
    set g(unused) { calls.push("unused"); }
};
object.a = 1;
object.b = 2;
object.c = undefined;
object.d = 4;
object.e = 5;
object.f = 6;
object.g = 7;
var descriptor = Object.getOwnPropertyDescriptor(object, "g");
calls.push(descriptor.set.name, descriptor.set.length);
console.log(calls.join("|"));
