// A module parse refuses this HTML comment, so the file stays a script.
<!--
var leaked = 1;
function read(object) { return object.leaked; }
function glob() { return this; }
function box() { return { g: this }; }
function outer() { function inner() { return this; } return inner; }
var list = [this];
var other = list;
var object = { read: function (value) { return value.leaked; } };
console.log(read(this), glob().leaked, box().g.leaked, other[0].leaked);
console.log(read.bind(null, this)(), read.apply(null, [this]), object.read(this));
console.log(outer()().leaked, (true ? this : {}).leaked, (this || {}).leaked);
console.log(JSON.stringify(read(this) === 1 && this).indexOf("leaked") !== -1);
for (var key in this) {}
