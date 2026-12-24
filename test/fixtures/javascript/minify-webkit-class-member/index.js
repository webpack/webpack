console.log((class { static f(a = 1 / 2) { return a; } }).b = 2);
var name = (class A {}).name;
var called = (class { static f() { return 3; } }).f();
var made = new (class { constructor() { this.a = 4; } })().a;
var plain = class {};
console.log(typeof name, called, made, typeof plain, (function () {}).length);
