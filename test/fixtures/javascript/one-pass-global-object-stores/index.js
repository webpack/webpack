var x = {};
x.foo = 1;
x.a = 2 * x.foo;
console.log(x.foo, x.a);
var o = { foo: 1 };
o.bar = 2;
o.baz = 3;
console.log(o.foo, o.bar + o.bar, o.foo * o.bar * o.baz);
function local(value) {
	var object = {};
	object.foo = 1;
	object.bar = 2;
	console.log(object.foo, object.bar, value);
}
local(3);
